# AWS.NeptuneGraph @ default

## Resource AWS.NeptuneGraph/ExportTask@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NeptuneGraph/ExportTaskProperties](#awsneptunegraphexporttaskproperties) (Required, Identifier): properties of the resource

## Resource AWS.NeptuneGraph/Graph@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NeptuneGraph/GraphProperties](#awsneptunegraphgraphproperties) (Required, Identifier): properties of the resource

## Resource AWS.NeptuneGraph/GraphSnapshot@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NeptuneGraph/GraphSnapshotProperties](#awsneptunegraphgraphsnapshotproperties) (Required, Identifier): properties of the resource

## Resource AWS.NeptuneGraph/ImportTask@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NeptuneGraph/ImportTaskProperties](#awsneptunegraphimporttaskproperties) (Required, Identifier): properties of the resource

## Resource AWS.NeptuneGraph/PrivateGraphEndpoint@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NeptuneGraph/PrivateGraphEndpointProperties](#awsneptunegraphprivategraphendpointproperties) (Required, Identifier): properties of the resource

## AWS.NeptuneGraph/ExportTaskProperties
### Properties
* **Arn**: string (Identifier): The ARN of the export task.
* **Destination**: string (Required): The Amazon S3 URI where data will be exported to.
* **ExportFilter**: [ExportFilter](#exportfilter): The export filter of the export task.
* **Format**: string (Required): The format of the export task.
* **GraphIdentifier**: string (Required): The source graph identifier of the export task.
* **KmsKeyIdentifier**: string (Required): The KMS key identifier of the export task.
* **ParquetType**: string: The parquet type of the export task.
* **RoleArn**: string (Required): The ARN of the IAM role that will allow data to be exported to the destination.
* **Status**: string (ReadOnly): The current status of the export task.
* **Tags**: [Tag](#tag)[]: Tags to be applied to the export task.
* **TaskId**: string (ReadOnly): The unique identifier of the export task.

## AWS.NeptuneGraph/GraphProperties
### Properties
* **CreateTime**: string (ReadOnly): The time at which the graph was created.
* **DeletionProtection**: bool: Value that indicates whether the Graph has deletion protection enabled. The graph can't be deleted when deletion protection is enabled.

_Default_: If not specified, the default value is true.
* **Endpoint**: string (ReadOnly): The connection endpoint for the graph. For example: `g-12a3bcdef4.us-east-1.neptune-graph.amazonaws.com`
* **GraphArn**: string (ReadOnly): Graph resource ARN
* **GraphId**: string (ReadOnly, Identifier): The auto-generated id assigned by the service.
* **GraphName**: string: Contains a user-supplied name for the Graph. 

If you don't specify a name, we generate a unique Graph Name using a combination of Stack Name and a UUID comprising of 4 characters.

_Important_: If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.
* **ImportTask**: [ImportTask](#importtask) (WriteOnly): The details of the import task to use to create the graph. When specified, the graph is created using CreateGraphUsingImportTask and data is imported from the supplied source.
* **KmsKeyIdentifier**: string: The ARN of the KMS key used to encrypt data in the Neptune Analytics graph. If not specified, the graph is encrypted with an AWS managed key.
* **ProvisionedMemory**: int (Required): Memory for the Graph.
* **PublicConnectivity**: bool: Specifies whether the Graph can be reached over the internet. Access to all graphs requires IAM authentication.

When the Graph is publicly reachable, its Domain Name System (DNS) endpoint resolves to the public IP address from the internet.

When the Graph isn't publicly reachable, you need to create a PrivateGraphEndpoint in a given VPC to ensure the DNS name resolves to a private IP address that is reachable from the VPC.

_Default_: If not specified, the default value is false.
* **ReplicaCount**: int: Specifies the number of replicas you want when finished. All replicas will be provisioned in different availability zones.

Replica Count should always be less than or equal to 2.

_Default_: If not specified, the default value is 1.
* **Status**: string (ReadOnly): The current status of the graph.
* **Tags**: [Tag](#tag)[]: The tags associated with this graph.
* **VectorSearchConfiguration**: [VectorSearchConfiguration](#vectorsearchconfiguration): Vector Search Configuration

## AWS.NeptuneGraph/GraphSnapshotProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The ARN of the graph snapshot.
* **GraphIdentifier**: string (Required): The unique identifier of the Neptune Analytics graph to create the snapshot from.
* **Id**: string (ReadOnly): The unique identifier of the graph snapshot.
* **KmsKeyIdentifier**: string (ReadOnly): The ID of the KMS key used to encrypt and decrypt the snapshot.
* **SnapshotCreateTime**: string (ReadOnly): The time when the snapshot was created.
* **SnapshotName**: string (Required): The snapshot name.
* **Status**: string (ReadOnly): The current status of the graph snapshot.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.NeptuneGraph/ImportTaskProperties
### Properties
* **Arn**: string (Identifier): The ARN of the import task.
* **Format**: string: Specifies the format of the Amazon S3 data to be imported.
* **GraphIdentifier**: string (Required): The unique identifier of the Neptune Analytics graph that the data is imported into.
* **ParquetType**: string: The parquet type of the import task.
* **RoleArn**: string (Required): The ARN of the IAM role that will allow access to the data that is to be imported.
* **Source**: string (Required): A URL identifying the location of the data to be imported. This can be an Amazon S3 path, or can point to a Neptune database endpoint or snapshot.
* **Status**: string (ReadOnly): The status of the import task.
* **TaskId**: string (ReadOnly): The unique identifier of the import task.

## AWS.NeptuneGraph/PrivateGraphEndpointProperties
### Properties
* **GraphIdentifier**: string (Required): The auto-generated Graph Id assigned by the service.
* **PrivateGraphEndpointIdentifier**: string (ReadOnly, Identifier): PrivateGraphEndpoint resource identifier generated by concatenating the associated GraphIdentifier and VpcId with an underscore separator.

 For example, if GraphIdentifier is `g-12a3bcdef4` and VpcId is `vpc-0a12bc34567de8f90`, the generated PrivateGraphEndpointIdentifier will be `g-12a3bcdef4_vpc-0a12bc34567de8f90`
* **SecurityGroupIds**: string[] (WriteOnly): The security group Ids associated with the VPC where you want the private graph endpoint to be created, ie, the graph will be reachable from within the VPC.
* **SubnetIds**: string[]: The subnet Ids associated with the VPC where you want the private graph endpoint to be created, ie, the graph will be reachable from within the VPC.
* **VpcEndpointId**: string (ReadOnly): VPC endpoint that provides a private connection between the Graph and specified VPC.
* **VpcId**: string (Required): The VPC where you want the private graph endpoint to be created, ie, the graph will be reachable from within the VPC.

## ExportFilter
### Properties
* **EdgeFilter**: [ExportTask_EdgeFilter](#exporttaskedgefilter): Used to specify filters on a per-label basis for edges.
* **VertexFilter**: [ExportTask_VertexFilter](#exporttaskvertexfilter): Used to specify filters on a per-label basis for vertices.

## ExportFilterElement
### Properties
* **Properties**: [ExportTask_Properties](#exporttaskproperties): Property definitions for the filter element.

## ExportFilterPropertyAttributes
### Properties
* **MultiValueHandling**: string: Specifies how to handle properties that have multiple values.
* **OutputType**: string: Specifies the data type to use for the property in the exported data.
* **SourcePropertyName**: string: The name of the property as it exists in the original graph data.

## ExportTask_EdgeFilter
### Properties
### Additional Properties
* **Additional Properties Type**: [ExportFilterElement](#exportfilterelement)

## ExportTask_Properties
### Properties
### Additional Properties
* **Additional Properties Type**: [ExportFilterPropertyAttributes](#exportfilterpropertyattributes)

## ExportTask_VertexFilter
### Properties
### Additional Properties
* **Additional Properties Type**: [ExportFilterElement](#exportfilterelement)

## ImportOptions
### Properties
* **Neptune**: [NeptuneImportOptions](#neptuneimportoptions): Options for importing data from a Neptune database.

## ImportTask
### Properties
* **BlankNodeHandling**: string: The method to handle blank nodes in the dataset. Currently, only convertToIri is supported, meaning blank nodes are converted to unique IRIs at load time. Must be provided when format is NTRIPLES
* **FailOnError**: bool: If set to true, the task halts when an import error is encountered. If set to false, the task skips the data that caused the error and continues if possible.
* **Format**: string: Specifies the format of S3 data to be imported. Valid values are CSV, which identifies the Gremlin CSV format, OPEN_CYPHER, which identifies the openCypher load format, or NTRIPLES, which identifies the RDF n-triples format.
* **ImportOptions**: [ImportOptions](#importoptions): Contains options for controlling the import process. For example, if the failOnError key is set to false, the import skips the data that caused the error and continues if possible (whereas if set to true, the default, or if omitted, the import operation halts immediately when an error is encountered).
* **MaxProvisionedMemory**: int: The maximum provisioned memory-optimized Neptune Capacity Units (m-NCUs) to use for the graph. Default: 1024, or the approved upper limit for your account. If both the minimum and maximum values are specified, the final provisioned-memory will be chosen per the actual size of your imported data. If neither value is specified, 128 m-NCUs are used.
* **MinProvisionedMemory**: int: The minimum provisioned memory-optimized Neptune Capacity Units (m-NCUs) to use for the graph. Default: 16
* **ParquetType**: string: The parquet type of the import task. Required when Format is PARQUET.
* **RoleArn**: string (Required): The ARN of the IAM role that will allow access to the data that is to be imported.
* **Source**: string (Required): A URL identifying to the location of the data to be imported. This can be an Amazon S3 path, or can point to a Neptune database endpoint or snapshot.

## NeptuneImportOptions
### Properties
* **PreserveDefaultVertexLabels**: bool: Neptune Analytics supports label-less vertices and no labels are assigned unless one is explicitly provided. Neptune assigns default labels when none is explicitly provided. When importing the data into Neptune Analytics, the default vertex labels can be omitted by setting preserveDefaultVertexLabels to false. Note that if the vertex only has default labels, and has no other properties or edges, then the vertex will effectively not get imported into Neptune Analytics when preserveDefaultVertexLabels is set to false.
* **PreserveEdgeIds**: bool: Neptune Analytics currently does not support user defined edge ids. The edge ids are not imported by default. They are imported if preserveEdgeIds is set to true, and ids are stored as properties on the relationships with the property name neptuneEdgeId.
* **S3ExportKmsKeyId**: string (Required): The KMS key to use to encrypt data in the S3 bucket where the graph data is exported.
* **S3ExportPath**: string (Required): The path to an S3 bucket from which to import data.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## VectorSearchConfiguration
### Properties
* **VectorSearchDimension**: int (Required): The vector search dimension

