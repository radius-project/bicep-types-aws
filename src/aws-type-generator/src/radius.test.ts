import fs from "fs";
import os from "os";
import path from "path";
import { afterAll, describe, expect, test } from "vitest";
import { BicepType, ObjectType, ObjectTypePropertyFlags, TypeBaseKind } from "bicep-types";
import { convertSchemaRecordToTypes } from "./convert";
import { applyRadius, checkEffectiveOutputs, defaultRadiusPaths, loadPreviousRadius, loadRadius, newClashes, RadiusInputs, readExtraProperties, readSchemas, renderClashReport, writeRecords } from "./radius";
import { Schema, SchemaRecord } from "./schemarecord";

const fixtureRoot = path.resolve('./testdata/radius')
const fixturePaths = { root: fixtureRoot, ...defaultRadiusPaths }

function awsRecord(type: string, properties: Schema['properties'] = { Id: { type: 'string' } as any }): SchemaRecord {
    return {
        arn: `arn:aws:cloudformation:us-west-2::type/resource/${type.replace(/::/g, '-')}`,
        type: type,
        time: '2026-10-01T00:00:00Z',
        schema: {
            typeName: type,
            properties: properties,
            primaryIdentifier: ['/properties/Id'],
            readOnlyProperties: ['/properties/Id'],
            additionalProperties: false,
        },
    }
}

const tempDirs: string[] = []

function tempDir(): string {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'radius-schemas-'))
    tempDirs.push(dir)
    return dir
}

afterAll(() => tempDirs.forEach(dir => fs.rmSync(dir, { recursive: true, force: true })))

function writeJson(file: string, value: unknown) {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value))
}

function emptyInputs(): RadiusInputs {
    return { native: new Map(), handwritten: new Map(), extraProperties: {} }
}

describe('readSchemas', () => {
    test('reads schemas recursively, keyed by typeName, and skips metadata files', () => {
        const schemas = readSchemas(fixtureRoot, defaultRadiusPaths.handwrittenSchemas)

        expect([...schemas.keys()].sort()).toEqual(['AWS::IAM::AccountPasswordPolicy', 'AWS::S3::Object'])
        expect(schemas.get('AWS::IAM::AccountPasswordPolicy')!.file).toBe(path.join('pkg/aws/schemas/handwritten/iam/aws-s3-bucket.json'))
        expect(schemas.get('AWS::S3::Object')!.file).toBe(path.join('pkg/aws/schemas/handwritten/s3/aws-s3-object.json'))
        expect(schemas.get('AWS::S3::Object')!.schema.properties).toHaveProperty('Body')
    })

    test('a directory that does not exist has no schemas', () => {
        expect(readSchemas(fixtureRoot, 'pkg/aws/schemas/missing').size).toBe(0)
    })

    test('fails when two files have the same typeName', () => {
        const root = tempDir()
        writeJson(path.join(root, 'schemas/a/aws-s3-object.json'), { typeName: 'AWS::S3::Object' })
        writeJson(path.join(root, 'schemas/b/other.json'), { typeName: 'AWS::S3::Object' })

        expect(() => readSchemas(root, 'schemas')).toThrow(
            `type AWS::S3::Object has a schema in both ${path.join('schemas/a/aws-s3-object.json')} and ${path.join('schemas/b/other.json')}`)
    })

    test('fails on invalid JSON', () => {
        const root = tempDir()
        writeJson(path.join(root, 'schemas/aws-s3-object.json'), '{ "typeName": ')

        expect(() => readSchemas(root, 'schemas')).toThrow(`${path.join('schemas/aws-s3-object.json')} is not valid JSON`)
    })

    test.each([
        ['no typeName', { properties: {} }],
        ['a typeName with a path', { typeName: 'AWS::S3::../../Object' }],
        ['a typeName with two parts', { typeName: 'AWS::Object' }],
    ])('fails on a schema with %s', (_, schema) => {
        const root = tempDir()
        writeJson(path.join(root, 'schemas/aws-s3-object.json'), schema)

        expect(() => readSchemas(root, 'schemas')).toThrow(`${path.join('schemas/aws-s3-object.json')} has no valid typeName`)
    })

    test('fails on a file that is not a JSON object', () => {
        const root = tempDir()
        writeJson(path.join(root, 'schemas/aws-s3-object.json'), [])

        expect(() => readSchemas(root, 'schemas')).toThrow('is not a JSON object')
    })
})

describe('readExtraProperties', () => {
    test('reads the MSK broker addresses', () => {
        const extra = readExtraProperties(path.resolve(fixtureRoot, defaultRadiusPaths.extraProperties))

        expect(Object.keys(extra).sort()).toEqual(['AWS::MSK::Cluster', 'AWS::MSK::ServerlessCluster'])
        expect(Object.keys(extra['AWS::MSK::Cluster'])).toHaveLength(14)
        expect(Object.keys(extra['AWS::MSK::ServerlessCluster']).sort()).toEqual(['BootstrapBrokerStringSaslIam', 'BootstrapBrokerStringSaslIamIpv6'])
        expect(extra['AWS::MSK::ServerlessCluster']['BootstrapBrokerStringSaslIam']).toEqual({ type: 'string', description: 'The SASL/IAM broker addresses.' })
    })

    test.each([
        ['not an object', [], 'must map each type name to its extra properties'],
        ['an invalid type name', { 'AWS::MSK': {} }, 'invalid type name "AWS::MSK"'],
        ['a type with no property map', { 'AWS::MSK::Cluster': 'x' }, 'must map AWS::MSK::Cluster to its properties'],
        ['an invalid property name', { 'AWS::MSK::Cluster': { 'Broker/String': { type: 'string' } } }, 'invalid property name "Broker/String" for AWS::MSK::Cluster'],
        ['a property with no schema', { 'AWS::MSK::Cluster': { BrokerString: 'string' } }, 'must give property BrokerString of AWS::MSK::Cluster a schema'],
        ['invalid JSON', '{', 'is not valid JSON'],
    ])('fails on %s', (_, content, message) => {
        const file = path.join(tempDir(), 'extra_properties.json')
        writeJson(file, content)

        expect(() => readExtraProperties(file)).toThrow(message)
    })
})

describe('loadRadius', () => {
    test('reads both schema directories and the extra properties', () => {
        const radius = loadRadius(fixturePaths)

        expect([...radius.native.keys()].sort()).toEqual(['AWS::CodeBuild::Project', 'AWS::DocDB::DBCluster', 'AWS::LakeFormation::DataLakeSettings'])
        expect([...radius.handwritten.keys()].sort()).toEqual(['AWS::IAM::AccountPasswordPolicy', 'AWS::S3::Object'])
        expect(Object.keys(radius.extraProperties).sort()).toEqual(['AWS::MSK::Cluster', 'AWS::MSK::ServerlessCluster'])
    })

    test('fails when the Radius checkout is missing', () => {
        const root = path.join(tempDir(), 'radius')

        expect(() => loadRadius({ ...fixturePaths, root })).toThrow('git submodule update --init radius')
    })

    test('fails when a type is in both schema directories', () => {
        const root = tempDir()
        writeJson(path.join(root, defaultRadiusPaths.extraProperties), {})
        writeJson(path.join(root, defaultRadiusPaths.nativeSchemas, 'aws-s3-object.json'), { typeName: 'AWS::S3::Object' })
        writeJson(path.join(root, defaultRadiusPaths.handwrittenSchemas, 'aws-s3-object.json'), { typeName: 'AWS::S3::Object' })

        expect(() => loadRadius({ ...fixturePaths, root })).toThrow('type AWS::S3::Object has a schema in both')
    })

    test('reads paths given in place of the defaults', () => {
        const root = tempDir()
        writeJson(path.join(root, 'native/aws-docdb-dbcluster.json'), { typeName: 'AWS::DocDB::DBCluster' })
        writeJson(path.join(root, 'extra.json'), { 'AWS::MSK::Cluster': { BrokerString: { type: 'string' } } })

        const radius = loadRadius({ root, nativeSchemas: 'native', handwrittenSchemas: 'handwritten', extraProperties: 'extra.json' })

        expect([...radius.native.keys()]).toEqual(['AWS::DocDB::DBCluster'])
        expect(radius.handwritten.size).toBe(0)
        expect(Object.keys(radius.extraProperties)).toEqual(['AWS::MSK::Cluster'])
    })
})

describe('applyRadius', () => {
    const downloaded = () => [
        awsRecord('AWS::CodeBuild::Project', { Name: { type: 'string' } as any, Source: { type: 'object' } as any }),
        awsRecord('AWS::EC2::VPC'),
        awsRecord('AWS::MSK::Cluster'),
        awsRecord('AWS::MSK::ServerlessCluster', {
            Id: { type: 'string' } as any,
            BootstrapBrokerStringSaslIam: { type: 'integer', description: "AWS's own property" } as any,
        }),
    ]

    test('a native schema replaces the downloaded one, or adds the type', () => {
        const records = downloaded()
        const result = applyRadius(records, { ...loadRadius(fixturePaths), handwritten: new Map(), extraProperties: {} })

        expect(result.records.map(r => r.type)).toEqual([
            'AWS::CodeBuild::Project', 'AWS::EC2::VPC', 'AWS::MSK::Cluster', 'AWS::MSK::ServerlessCluster', 'AWS::DocDB::DBCluster', 'AWS::LakeFormation::DataLakeSettings'])
        const project = result.records[0]
        expect(project.schema.description).toBe("Radius's schema for a CodeBuild project.")
        expect(Object.keys(project.schema.properties!)).toEqual(['Name', 'Arn', 'ServiceRole'])
        expect(result.records[4].schema.writeOnlyProperties).toEqual(['/properties/MasterUserPassword'])
        expect(result.clashes).toEqual([])
        expect(records).toEqual(downloaded())
    })

    test('a hand-written schema adds the type', () => {
        const result = applyRadius(downloaded(), { ...emptyInputs(), handwritten: loadRadius(fixturePaths).handwritten })

        expect(result.records.map(r => r.type).slice(4)).toEqual(['AWS::IAM::AccountPasswordPolicy', 'AWS::S3::Object'])
        expect(result.records[5]).toEqual({ arn: '', type: 'AWS::S3::Object', time: '', schema: loadRadius(fixturePaths).handwritten.get('AWS::S3::Object')!.schema })
        expect(result.clashes).toEqual([])
    })

    test('when AWS publishes a hand-written type, the Radius schema is kept and the type is a clash', () => {
        const records = [...downloaded(), awsRecord('AWS::S3::Object')]
        const result = applyRadius(records, { ...emptyInputs(), handwritten: loadRadius(fixturePaths).handwritten })

        const object = result.records.filter(r => r.type === 'AWS::S3::Object')
        expect(object).toHaveLength(1)
        expect(object[0].schema.properties).toHaveProperty('Body')
        expect(object[0].arn).toBe('')
        expect(result.clashes).toEqual([{ type: 'AWS::S3::Object', file: path.join('pkg/aws/schemas/handwritten/s3/aws-s3-object.json') }])
    })

    test('adds the MSK extra properties as read-only', () => {
        const result = applyRadius(downloaded(), { ...emptyInputs(), extraProperties: loadRadius(fixturePaths).extraProperties })

        const cluster = result.records.find(r => r.type === 'AWS::MSK::Cluster')!
        expect(Object.keys(cluster.schema.properties!)).toHaveLength(15)
        expect(cluster.schema.properties!['BootstrapBrokerStringSaslIam']).toEqual({ type: 'string', description: 'The SASL/IAM broker addresses.' })
        expect(cluster.schema.readOnlyProperties).toEqual(['/properties/Id', ...Object.keys(loadRadius(fixturePaths).extraProperties['AWS::MSK::Cluster']).map(p => `/properties/${p}`)])
        expect(result.missingTypes).toEqual([])
    })

    test('skips an extra property when the type already has one with the same name', () => {
        const records = downloaded()
        const result = applyRadius(records, { ...emptyInputs(), extraProperties: loadRadius(fixturePaths).extraProperties })

        const serverless = result.records.find(r => r.type === 'AWS::MSK::ServerlessCluster')!
        expect(serverless.schema.properties!['BootstrapBrokerStringSaslIam']).toEqual({ type: 'integer', description: "AWS's own property" })
        expect(serverless.schema.properties!['BootstrapBrokerStringSaslIamIpv6']).toEqual({ type: 'string', description: 'The SASL/IAM broker addresses for IPv6 connectivity.' })
        expect(serverless.schema.readOnlyProperties).toEqual(['/properties/Id', '/properties/BootstrapBrokerStringSaslIamIpv6'])
        expect(result.clashes).toEqual([{ type: 'AWS::MSK::ServerlessCluster', property: 'BootstrapBrokerStringSaslIam' }])
        expect(records).toEqual(downloaded())
    })

    test('adds extra properties to a Radius schema', () => {
        const radius = loadRadius(fixturePaths)
        const result = applyRadius([], { ...radius, extraProperties: { 'AWS::DocDB::DBCluster': { Port: { type: 'string' } as any } } })

        const cluster = result.records.find(r => r.type === 'AWS::DocDB::DBCluster')!
        expect(cluster.schema.readOnlyProperties).toEqual(['/properties/Endpoint', '/properties/Port'])
        expect(radius.native.get('AWS::DocDB::DBCluster')!.schema.readOnlyProperties).toEqual(['/properties/Endpoint'])
    })

    test('adds extra properties to a schema with no properties', () => {
        const record = awsRecord('AWS::MSK::Cluster')
        delete record.schema.properties
        delete record.schema.readOnlyProperties

        const result = applyRadius([record], { ...emptyInputs(), extraProperties: { 'AWS::MSK::Cluster': { BrokerString: { type: 'string' } as any } } })

        expect(result.records[0].schema.properties).toEqual({ BrokerString: { type: 'string' } })
        expect(result.records[0].schema.readOnlyProperties).toEqual(['/properties/BrokerString'])
    })

    test('reports extra properties for a type that is not in the extension', () => {
        const result = applyRadius([awsRecord('AWS::MSK::Cluster')], { ...emptyInputs(), extraProperties: loadRadius(fixturePaths).extraProperties })

        expect(result.missingTypes).toEqual(['AWS::MSK::ServerlessCluster'])
        expect(result.clashes).toEqual([])
    })

    test('the Bicep type marks extra properties read-only', () => {
        const result = applyRadius(downloaded(), { ...emptyInputs(), extraProperties: loadRadius(fixturePaths).extraProperties })
        const types = convertSchemaRecordToTypes(result.records.filter(r => r.type === 'AWS::MSK::Cluster'))

        const properties = types.find(t => t.type === TypeBaseKind.ObjectType && (t as ObjectType).name === 'AWS.MSK/ClusterProperties') as ObjectType
        expect(properties.properties['BootstrapBrokerStringSaslIam'].flags).toBe(ObjectTypePropertyFlags.ReadOnly)
        expect(properties.properties['BootstrapBrokerStringSaslIam'].description).toBe('The SASL/IAM broker addresses.')
    })
})

describe('loadPreviousRadius', () => {
    test('reads the same inputs as loadRadius', () => {
        expect(loadPreviousRadius(fixturePaths)).toEqual(loadRadius(fixturePaths))
    })

    test('a commit with no extra properties file has none', () => {
        const root = tempDir()
        writeJson(path.join(root, defaultRadiusPaths.handwrittenSchemas, 'aws-s3-object.json'), { typeName: 'AWS::S3::Object' })

        const radius = loadPreviousRadius({ ...fixturePaths, root })

        expect([...radius.handwritten.keys()]).toEqual(['AWS::S3::Object'])
        expect(radius.native.size).toBe(0)
        expect(radius.extraProperties).toEqual({})
    })

    test.each([
        ['an empty directory', () => tempDir()],
        ['a directory that does not exist', () => path.join(tempDir(), 'missing')],
    ])('rejects %s, which would hide every Radius change', (_, root) => {
        expect(() => loadPreviousRadius({ ...fixturePaths, root: root() })).toThrow('is not the previous Radius checkout')
    })
})

describe('newClashes', () => {
    const typeClash = { type: 'AWS::S3::Object', file: 'pkg/aws/schemas/handwritten/aws-s3-object.json' }
    const propertyClash = { type: 'AWS::MSK::Cluster', property: 'BootstrapBrokerString' }
    const clashes = [typeClash, propertyClash]

    // AWS types that already had both clashing names.
    const awsHadBoth = () => [
        awsRecord('AWS::S3::Object'),
        awsRecord('AWS::MSK::Cluster', { Id: { type: 'string' } as any, BootstrapBrokerString: { type: 'string' } as any }),
    ]

    // Radius inputs that already had both clashing names.
    const radiusHadBoth = (): RadiusInputs => ({
        native: new Map(),
        handwritten: loadRadius(fixturePaths).handwritten,
        extraProperties: { 'AWS::MSK::Cluster': { BootstrapBrokerString: { type: 'string' } as any } },
    })

    test('leaves out a clash both sides already had', () => {
        expect(newClashes(clashes, { aws: awsHadBoth(), radius: radiusHadBoth() })).toEqual([])
    })

    test('reports a type or property AWS newly publishes', () => {
        expect(newClashes(clashes, { aws: [], radius: radiusHadBoth() })).toEqual(clashes)
        expect(newClashes(clashes, { aws: [awsRecord('AWS::MSK::Cluster')], radius: radiusHadBoth() })).toEqual(clashes)
        expect(newClashes(clashes, { aws: awsHadBoth().slice(0, 1), radius: radiusHadBoth() })).toEqual([propertyClash])
    })

    test('reports a hand-written schema Radius newly adds for a type AWS already publishes', () => {
        const radius = { ...radiusHadBoth(), handwritten: new Map() }

        expect(newClashes(clashes, { aws: awsHadBoth(), radius })).toEqual([typeClash])
    })

    test('reports a type that moved from the native to the hand-written schemas', () => {
        const radius = { ...radiusHadBoth(), native: radiusHadBoth().handwritten, handwritten: new Map() }

        expect(newClashes(clashes, { aws: awsHadBoth(), radius })).toEqual([typeClash])
    })

    test('reports an extra property Radius newly adds with a name AWS already uses', () => {
        expect(newClashes(clashes, { aws: awsHadBoth(), radius: { ...radiusHadBoth(), extraProperties: {} } })).toEqual([propertyClash])
        expect(newClashes(clashes, { aws: awsHadBoth(), radius: { ...radiusHadBoth(), extraProperties: { 'AWS::MSK::Cluster': {} } } })).toEqual([propertyClash])
    })

    test('reports a property a native schema newly adds when AWS and the extra properties already had it', () => {
        const extraProperties = { 'AWS::CodeBuild::Project': { Arn: { type: 'string' } as any } }
        const records = [awsRecord('AWS::CodeBuild::Project', { Id: { type: 'string' } as any, Arn: { type: 'string' } as any })]
        const native = (properties: string[]) => new Map([['AWS::CodeBuild::Project', {
            file: 'pkg/aws/schemas/native/aws-codebuild-project.json',
            schema: { ...awsRecord('AWS::CodeBuild::Project').schema, properties: Object.fromEntries(['Id', ...properties].map(p => [p, { type: 'string' } as any])) },
        }]])
        const before = { ...emptyInputs(), native: native([]), extraProperties }
        const after = { ...emptyInputs(), native: native(['Arn']), extraProperties }

        const clashes = applyRadius(records, after).clashes

        expect(applyRadius(records, before).clashes).toEqual([])
        expect(clashes).toEqual([{ type: 'AWS::CodeBuild::Project', property: 'Arn' }])
        expect(newClashes(clashes, { aws: records, radius: before })).toEqual(clashes)
        expect(newClashes(clashes, { aws: records, radius: after })).toEqual([])
    })

    test('leaves out an unchanged property clash on a type only Radius provides', () => {
        const radius = { ...emptyInputs(), handwritten: loadRadius(fixturePaths).handwritten, extraProperties: { 'AWS::S3::Object': { Key: { type: 'string' } as any } } }

        const clashes = applyRadius([], radius).clashes

        expect(clashes).toEqual([{ type: 'AWS::S3::Object', property: 'Key' }])
        expect(newClashes(clashes, { aws: [], radius })).toEqual([])
        expect(newClashes(clashes, { aws: [], radius: { ...radius, handwritten: new Map() } })).toEqual(clashes)
    })

    test('treats a previous AWS type with no properties as having none', () => {
        const previous = awsRecord('AWS::MSK::Cluster')
        delete previous.schema.properties

        expect(newClashes([propertyClash], { aws: [previous], radius: radiusHadBoth() })).toEqual([propertyClash])
    })

    test('reports a Radius schema newly added in the fixture checkout', () => {
        const before = tempDir()
        writeJson(path.join(before, defaultRadiusPaths.extraProperties), {})
        const records = [awsRecord('AWS::S3::Object')]

        const clashes = applyRadius(records, loadRadius(fixturePaths)).clashes

        expect(clashes).toEqual([{ type: 'AWS::S3::Object', file: path.join('pkg/aws/schemas/handwritten/s3/aws-s3-object.json') }])
        expect(newClashes(clashes, { aws: records, radius: loadPreviousRadius({ ...fixturePaths, root: before }) })).toEqual(clashes)
        expect(newClashes(clashes, { aws: records, radius: loadPreviousRadius(fixturePaths) })).toEqual([])
    })
})

describe('renderClashReport', () => {
    test('is empty when nothing clashes', () => {
        expect(renderClashReport([])).toBe('')
    })

    test('lists type and property clashes', () => {
        expect(renderClashReport([
            { type: 'AWS::S3::Object', file: 'pkg/aws/schemas/handwritten/aws-s3-object.json' },
            { type: 'AWS::MSK::Cluster', property: 'BootstrapBrokerString' },
        ])).toBe([
            '## Types',
            '',
            'AWS publishes these types, and Radius also provides them with a hand-written schema. The extension keeps the Radius schema. Compare the two schemas, and remove the Radius schema and handler only if Cloud Control can create the type in every region Radius supports and it behaves the same.',
            '',
            '| Type | Radius schema |',
            '| ---- | ------------- |',
            '| `AWS::S3::Object` | `pkg/aws/schemas/handwritten/aws-s3-object.json` |',
            '',
            '## Extra properties',
            '',
            "These types have a property with the same name as one of Radius's extra read-only properties. The extension keeps the type's own property and skips the extra one. Compare the two, then rename or remove the extra property in Radius.",
            '',
            '| Type | Property |',
            '| ---- | -------- |',
            '| `AWS::MSK::Cluster` | `BootstrapBrokerString` |',
            '',
        ].join('\n'))
    })

    test('leaves out a section with no clashes', () => {
        const report = renderClashReport([{ type: 'AWS::MSK::Cluster', property: 'BootstrapBrokerString' }])

        expect(report).not.toContain('## Types')
        expect(report.startsWith('## Extra properties')).toBe(true)
    })

    test('a second run gives the same report', () => {
        const radius = loadRadius(fixturePaths)
        const records = [awsRecord('AWS::S3::Object'), awsRecord('AWS::MSK::Cluster', { Id: { type: 'string' } as any, BootstrapBrokerString: { type: 'string' } as any })]

        expect(renderClashReport(applyRadius(records, radius).clashes)).toBe(renderClashReport(applyRadius(records, radius).clashes))
    })
})

describe('writeRecords', () => {
    const records = () => applyRadius([awsRecord('AWS::MSK::Cluster')], { ...emptyInputs(), extraProperties: { 'AWS::MSK::Cluster': { BrokerString: { type: 'string' } as any } } }).records

    test('writes each record with a portable filename into a new directory', () => {
        const dir = path.join(tempDir(), 'effective')
        writeRecords(dir, records())
        expect(fs.readdirSync(dir)).toEqual(['AWS-MSK-Cluster.json'])
        expect(JSON.parse(fs.readFileSync(path.join(dir, 'AWS-MSK-Cluster.json'), 'utf8'))).toEqual(records()[0])
    })

    test('rejects invalid resource types rather than writing outside the output', () => {
        const dir = path.join(tempDir(), 'effective')
        expect(() => writeRecords(dir, [awsRecord('AWS::Test::../escape')])).toThrow('invalid AWS resource type')
        expect(fs.readdirSync(dir)).toEqual([])
    })

    test('writes into a directory that holds no JSON files and keeps the other files', () => {
        const dir = path.join(tempDir(), 'effective')
        writeJson(path.join(dir, 'notes.txt'), 'keep')
        writeRecords(dir, records())
        expect(fs.readdirSync(dir).sort()).toEqual(['AWS-MSK-Cluster.json', 'notes.txt'])
    })

    test.each([
        ['a JSON file', (dir: string) => writeJson(path.join(dir, 'AWS-IoTEvents-Input.json'), {})],
        ['a dangling link named like a JSON file', (dir: string) => fs.symlinkSync(path.join(dir, 'missing'), path.join(dir, 'AWS-MSK-Cluster.json'))],
        ['a directory named like a JSON file', (dir: string) => fs.mkdirSync(path.join(dir, 'x.json'))],
    ])('refuses a directory that holds %s and changes nothing', (_, add) => {
        const dir = path.join(tempDir(), 'effective')
        fs.mkdirSync(dir)
        add(dir)
        const before = fs.readdirSync(dir).sort()
        expect(() => writeRecords(dir, records())).toThrow('already has JSON files')
        expect(fs.readdirSync(dir).sort()).toEqual(before)
    })

    test('refuses the second output when both names reach one directory only after the first write', () => {
        const root = tempDir()
        const dir = path.join(root, 'new')
        const alias = path.join(root, 'alias')
        fs.symlinkSync(dir, alias)
        expect(() => checkEffectiveOutputs([dir, alias], [], [])).not.toThrow()
        writeRecords(dir, records())
        expect(() => writeRecords(alias, records())).toThrow('already has JSON files')
        expect(JSON.parse(fs.readFileSync(path.join(dir, 'AWS-MSK-Cluster.json'), 'utf8'))).toEqual(records()[0])
    })
})

describe('checkEffectiveOutputs', () => {
    const radius = (root: string) => ({ root, ...defaultRadiusPaths })

    test('accepts separate outputs outside every input', () => {
        expect(() => checkEffectiveOutputs(['/work/new', '/work/old'], ['/in/aws', '/in/aws-old'], [radius('/in/radius'), radius('/in/radius-old')])).not.toThrow()
    })

    test('rejects the same directory for both outputs', () => {
        expect(() => checkEffectiveOutputs(['/work/out', '/work/../work/out/'], [], [])).toThrow('must be different directories')
    })

    test('rejects an AWS input directory', () => {
        expect(() => checkEffectiveOutputs(['/work/new', '/in/aws-old'], ['/in/aws', '/in/aws-old'], [])).toThrow('is an input directory')
    })

    test.each([
        ['current native schemas', '/in/radius/pkg/aws/schemas/native'],
        ['a directory under the current native schemas', '/in/radius/pkg/aws/schemas/native/docdb'],
        ['previous hand-written schemas', '/in/radius-old/pkg/aws/schemas/handwritten/x'],
    ])('rejects %s', (_, output) => {
        expect(() => checkEffectiveOutputs([output], [], [radius('/in/radius'), radius('/in/radius-old')])).toThrow('is inside the Radius schema directory')
    })

    test('rejects the directory holding an extra properties file', () => {
        expect(() => checkEffectiveOutputs(['/in/radius-old/pkg/aws/extraproperties'], [], [radius('/in/radius'), radius('/in/radius-old')])).toThrow('holds the Radius extra properties file')
    })

    test('accepts a sibling whose name starts with the schema directory name', () => {
        expect(() => checkEffectiveOutputs(['/in/radius/pkg/aws/schemas/native-records', '/in/radius/pkg/aws/schemas'], [], [radius('/in/radius')])).not.toThrow()
    })

    describe('follows symbolic links', () => {
        // Each case links an output to a directory the check must protect.
        function setup() {
            const root = tempDir()
            const aws = path.join(root, 'aws')
            const out = path.join(root, 'out')
            const radiusRoot = path.join(root, 'radius')
            fs.mkdirSync(aws)
            fs.mkdirSync(out)
            fs.mkdirSync(path.join(radiusRoot, defaultRadiusPaths.nativeSchemas), { recursive: true })
            const link = (name: string, target: string) => {
                fs.symlinkSync(target, path.join(root, name))
                return path.join(root, name)
            }
            return { root, aws, out, radiusRoot, link }
        }

        test('rejects a second name for the other output', () => {
            const { out, link } = setup()
            expect(() => checkEffectiveOutputs([out, link('alias', out)], [], [])).toThrow('must be different directories')
        })

        test('rejects a link to an AWS input directory', () => {
            const { aws, link } = setup()
            expect(() => checkEffectiveOutputs([link('alias', aws)], [aws], [])).toThrow('is an input directory')
        })

        test('rejects a path under a link into a Radius schema directory', () => {
            const { radiusRoot, link } = setup()
            const output = path.join(link('alias', path.join(radiusRoot, 'pkg/aws/schemas')), 'native', 'new')
            expect(() => checkEffectiveOutputs([output], [], [radius(radiusRoot)])).toThrow('is inside the Radius schema directory')
        })

        test('rejects an output that holds the target of a linked extra properties file, as it holds JSON files', () => {
            const { out, radiusRoot } = setup()
            const extra = path.join(radiusRoot, defaultRadiusPaths.extraProperties)
            fs.mkdirSync(path.dirname(extra), { recursive: true })
            fs.writeFileSync(path.join(out, 'extra.json'), '{}')
            fs.symlinkSync(path.join(out, 'extra.json'), extra)
            expect(() => checkEffectiveOutputs([out], [], [radius(radiusRoot)])).toThrow('already has JSON files, such as extra.json')
            expect(fs.readFileSync(path.join(out, 'extra.json'), 'utf8')).toBe('{}')
        })

        test('rejects an output that holds the target of a linked AWS input file', () => {
            const { aws, out } = setup()
            fs.writeFileSync(path.join(out, 'AWS-S3-Bucket.json'), '{}')
            fs.symlinkSync(path.join(out, 'AWS-S3-Bucket.json'), path.join(aws, 'AWS-S3-Bucket.json'))
            expect(() => checkEffectiveOutputs([out], [aws], [])).toThrow('already has JSON files, such as AWS-S3-Bucket.json')
            expect(fs.readFileSync(path.join(out, 'AWS-S3-Bucket.json'), 'utf8')).toBe('{}')
        })

        test('rejects an output that holds a link in the middle of a linked input chain', () => {
            const { root, aws, out } = setup()
            fs.mkdirSync(path.join(root, 'safe'))
            fs.writeFileSync(path.join(root, 'safe', 'source.json'), '{}')
            fs.symlinkSync('../safe/source.json', path.join(out, 'relay.json'))
            fs.symlinkSync('../out/relay.json', path.join(aws, 'AWS-S3-Bucket.json'))
            expect(() => checkEffectiveOutputs([out], [aws], [])).toThrow('already has JSON files, such as relay.json')
            expect(fs.readlinkSync(path.join(out, 'relay.json'))).toBe('../safe/source.json')
            expect(fs.readFileSync(path.join(aws, 'AWS-S3-Bucket.json'), 'utf8')).toBe('{}')
        })

        test('rejects an output that links into a directory under a Radius schema directory', () => {
            const { radiusRoot, link } = setup()
            const docdb = path.join(radiusRoot, defaultRadiusPaths.nativeSchemas, 'docdb')
            fs.mkdirSync(docdb)
            expect(() => checkEffectiveOutputs([link('out-link', docdb)], [], [radius(radiusRoot)])).toThrow('is inside the Radius schema directory')
        })

        test('rejects an output reached by a relative link chain through a linked directory', () => {
            const { root, aws } = setup()
            fs.mkdirSync(path.join(root, 'safe', 'inner'), { recursive: true })
            fs.mkdirSync(path.join(root, 'safe', 'out'))
            fs.writeFileSync(path.join(root, 'safe', 'out', 'source.json'), '{}')
            fs.symlinkSync('../out/source.json', path.join(root, 'safe', 'inner', 'relay.json'))
            fs.symlinkSync('safe/inner', path.join(root, 'alias'))
            fs.symlinkSync('../alias/relay.json', path.join(aws, 'AWS-S3-Bucket.json'))
            expect(fs.readFileSync(path.join(aws, 'AWS-S3-Bucket.json'), 'utf8')).toBe('{}')
            expect(() => checkEffectiveOutputs([path.join(root, 'safe', 'out')], [aws], [])).toThrow('already has JSON files, such as source.json')
        })

        const caseInsensitive = (() => {
            const dir = tempDir()
            return fs.existsSync(dir.toUpperCase()) && dir.toUpperCase() !== dir
        })()
        // Only runs on a case-insensitive filesystem, such as macOS's default.
        ;(caseInsensitive ? test : test.skip)('rejects an output that names a directory with different letter case', () => {
            const { aws, out } = setup()
            fs.writeFileSync(path.join(out, 'extra.json'), '{}')
            fs.symlinkSync(path.join(out, 'extra.json'), path.join(aws, 'AWS-S3-Bucket.json'))
            const upper = path.join(path.dirname(out), 'OUT')
            expect(() => checkEffectiveOutputs([upper], [aws], [])).toThrow('already has JSON files')
            expect(() => checkEffectiveOutputs([path.join(path.dirname(aws), 'AWS')], [aws], [])).toThrow('is an input directory')
            expect(fs.readFileSync(path.join(out, 'extra.json'), 'utf8')).toBe('{}')
        })

        test('accepts linked input files whose targets are outside the outputs', () => {
            const { root, aws, out, radiusRoot } = setup()
            const extra = path.join(radiusRoot, defaultRadiusPaths.extraProperties)
            fs.mkdirSync(path.dirname(extra), { recursive: true })
            fs.writeFileSync(path.join(root, 'extra.json'), '{}')
            fs.symlinkSync(path.join(root, 'extra.json'), extra)
            fs.writeFileSync(path.join(root, 'bucket.json'), '{}')
            fs.symlinkSync(path.join(root, 'bucket.json'), path.join(aws, 'AWS-S3-Bucket.json'))
            expect(() => checkEffectiveOutputs([out], [aws], [radius(radiusRoot)])).not.toThrow()
        })

        test('rejects an output when the Radius root is reached through a link', () => {
            const { radiusRoot, link } = setup()
            const output = path.join(radiusRoot, defaultRadiusPaths.nativeSchemas)
            expect(() => checkEffectiveOutputs([output], [], [radius(link('radius-link', radiusRoot))])).toThrow('is inside the Radius schema directory')
        })
    })
})
