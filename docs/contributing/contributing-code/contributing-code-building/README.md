# Building the repository

## Prerequisites

Please make sure to have the below prerequisites installed for building this repository

- Go matching `src/aws-type-downloader/go.mod`
- Node.js 20.19+ (or another version supported by the locked dependencies) and npm

## Instructions

Once you have the prerequisites installed, you can build the repository with below instructions:

1. Clone this repository with its submodules: `git clone --recurse-submodules https://github.com/radius-project/bicep-types-aws`, or run `git submodule update --init --recursive` in an existing clone
2. [Configure the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html)
3. Run `go run main.go --output ../../artifacts/types --clean` in the `src/aws-type-downloader` folder
4. Build `bicep-types` with `npm ci && npm run build` in the `bicep-types/src/bicep-types` folder
5. Run `npm run --prefix ./src/aws-type-generator start -- --input ../../artifacts/types --output ../../artifacts/bicep` in the root folder. The generator also reads the schemas Radius owns from the `radius` submodule

Note: `npm run --prefix` does not preserve the current working directory, so the extra `../..` is needed.

## Schema filename migration

AWS schema records use portable filenames such as `AWS-S3-Bucket.json`, replacing `::` with `-`. The record's `type`, ARN and schema are unchanged. Generated Bicep resource names and types are unchanged. The generator and reports identify records by their contents and accept either filename format.

The downloader migrates existing legacy `AWS::S3::Bucket.json` files in its output directory before contacting AWS, preserving their contents and timestamps. If both names exist, it stops rather than overwrite either file; reconcile the two records and remove one before retrying. Existing clones with legacy names must be updated on a filesystem that supports colons, or freshly cloned at a migrated revision on Windows. Older commits, tags and previously published schema snapshots still contain legacy filenames and cannot be checked out or extracted directly on Windows.

Schema snapshots published after this migration use the new names. Consumers that construct or hard-code schema paths must switch to the new names or discover JSON records by their `type` field; consumers of the generated Bicep extension do not need to change. Readers processing snapshots from both before and after the migration should use the `type` field instead of relying on the filename.

## Offline generation and publishing fixtures

Initialize and build the pinned type library before building the generator:

```bash
git submodule update --init --recursive
npm --prefix bicep-types/src/bicep-types ci
npm --prefix bicep-types/src/bicep-types run build
npm --prefix src/aws-type-generator ci
npm --prefix src/aws-type-generator run build
npm --prefix src/aws-type-generator test -- --runInBand
```

To generate from checked-in schemas without AWS access, run the generator with
`--input` pointing to `artifacts/types` and `--output` pointing to a temporary
directory. `--releaseVersion` controls extension index metadata, not resource
API versions (`@default`) or the OCI publication tag.
When invoking `dist/src/main.js` directly from the repository root, also pass
`--radius "$PWD/radius"` so the generator uses this repository's pinned Radius
schemas rather than resolving its package-relative default from the wrong directory.

The publishing helper tests require Node, without installing npm dependencies:

```bash
node --test .github/scripts/publish-bicep.test.mjs
```

With the generator built as above, Bicep on `PATH` and `jq` installed, run the
same no-cloud pin test as **Build and test** from the repository root:

```bash
AWS_BICEP_TEST_GENERATOR=true node --test --test-name-pattern='generator CLI' .github/scripts/publish-bicep.test.mjs
```

It generates an extension from the checked-in AWS MSK schema and the actual
`radius` gitlink, then compiles a template that reads the Radius-only serverless
broker address. Generating the same package without the overlay must fail the
smoke test. The test never deploys the cluster.

For native fixtures, install checksum-pinned tools into a user-owned directory,
add it to `PATH`, and run with Docker available:

```bash
bash .github/scripts/install-bicep-tools.sh /absolute/path/to/tools
PATH="/absolute/path/to/tools:$PATH" bash .github/scripts/test-publish-bicep.sh
```

These fixtures use checked-in generated types and raw schemas; they test native
packaging, full-version publishing/retry/conflict, a representative AWS compile,
and GHCR-only main publication using a local registry. They interrupt
main after its first write, recover from the original snapshot, and reject an
older retry after a newer capture at the same source SHA. Helper tests cover
Public visibility, anonymous digest verification, authentication failures and
partial receipts without claiming ACR publication. After building both npm
projects, set `AWS_BICEP_TEST_GENERATOR=true` when running the fixture to exercise
the generator CLI and package regenerated stable/RC types instead of checked-in
output.
They do not call AWS, GHCR or ACR, and do not establish live credential readiness.
The local HTTP registry is disposable and removed when the fixture exits.
OCI-enabled publication to literal TLS `localhost` can select HTTP; use a trusted
non-loopback registry alias when testing TLS. This does not imply that all Bicep
restore operations require that workaround.
