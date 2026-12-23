# AWS.OSIS @ default

## Resource AWS.OSIS/Pipeline@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OSIS/PipelineProperties](#awsosispipelineproperties) (Required, Identifier): properties of the resource

## Resource AWS.OSIS/PipelineBlueprint@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OSIS/PipelineBlueprintProperties](#awsosispipelineblueprintproperties) (Identifier): properties of the resource

## Resource AWS.OSIS/PipelineEndpoint@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OSIS/PipelineEndpointProperties](#awsosispipelineendpointproperties) (Required, Identifier): properties of the resource

## AWS.OSIS/PipelineBlueprintProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the pipeline blueprint.
* **BlueprintName**: string: The name of the blueprint.
* **DisplayDescription**: string (ReadOnly): A description of the blueprint.
* **DisplayName**: string (ReadOnly): The display name of the blueprint.
* **PipelineConfigurationBody**: string (ReadOnly): The YAML configuration of the blueprint.
* **Service**: string (ReadOnly): The name of the service that the blueprint is associated with.
* **UseCase**: string (ReadOnly): The use case that the blueprint relates to.

## AWS.OSIS/PipelineEndpointProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the pipeline endpoint.
* **EndpointId**: string (ReadOnly): The unique identifier of the pipeline endpoint.
* **IngestEndpointUrl**: string (ReadOnly): The URL used to ingest data to the pipeline through the VPC endpoint.
* **PipelineArn**: string (Required): The Amazon Resource Name (ARN) of the pipeline to create the endpoint for.
* **Status**: string (ReadOnly): The current status of the pipeline endpoint.
* **VpcId**: string (ReadOnly): The ID of the VPC where the pipeline endpoint was created.
* **VpcOptions**: [VpcOptions](#vpcoptions) (Required)

## AWS.OSIS/PipelineProperties
### Properties
* **BufferOptions**: [BufferOptions](#bufferoptions)
* **EncryptionAtRestOptions**: [EncryptionAtRestOptions](#encryptionatrestoptions)
* **IngestEndpointUrls**: string[] (ReadOnly): A list of endpoints that can be used for ingesting data into a pipeline
* **LogPublishingOptions**: [LogPublishingOptions](#logpublishingoptions)
* **MaxUnits**: int (Required): The maximum pipeline capacity, in Ingestion OpenSearch Compute Units (OCUs).
* **MinUnits**: int (Required): The minimum pipeline capacity, in Ingestion OpenSearch Compute Units (OCUs).
* **PipelineArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the pipeline.
* **PipelineConfigurationBody**: string (Required): The Data Prepper pipeline configuration.
* **PipelineName**: string (Required): Name of the OpenSearch Ingestion Service pipeline to create. Pipeline names are unique across the pipelines owned by an account within an AWS Region.
* **PipelineRoleArn**: string: The Pipeline Role (ARN) for the pipeline.
* **ResourcePolicy**: [ResourcePolicy](#resourcepolicy)
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **VpcEndpoints**: [VpcEndpoint](#vpcendpoint)[] (ReadOnly): The VPC interface endpoints that have access to the pipeline.
* **VpcEndpointService**: string (ReadOnly): The VPC endpoint service name for the pipeline.
* **VpcOptions**: [VpcOptions](#vpcoptions) (WriteOnly)

## BufferOptions
### Properties
* **PersistentBufferEnabled**: bool (Required): Whether persistent buffering should be enabled.

## EncryptionAtRestOptions
### Properties
* **KmsKeyArn**: string (Required): The KMS key to use for encrypting data. By default an AWS owned key is used

## LogPublishingOptions
### Properties
* **CloudWatchLogDestination**: [Pipeline_CloudWatchLogDestination](#pipelinecloudwatchlogdestination): The destination for OpenSearch Ingestion Service logs sent to Amazon CloudWatch.
* **IsLoggingEnabled**: bool: Whether logs should be published.

## Pipeline_CloudWatchLogDestination
### Properties
* **LogGroup**: string (Required)

## Pipeline_Policy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Pipeline_VpcAttachmentOptions
### Properties
* **AttachToVpc**: bool (Required): Whether the pipeline should be attached to the provided VPC
* **CidrBlock**: string (Required): The CIDR block to be reserved for OpenSearch Ingestion to create elastic network interfaces (ENIs).

## ResourcePolicy
### Properties
* **Policy**: [Pipeline_Policy](#pipelinepolicy) (Required)

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## VpcEndpoint
### Properties
* **VpcEndpointId**: string: The unique identifier of the endpoint.
* **VpcId**: string: The ID for your VPC. AWS Privatelink generates this value when you create a VPC.
* **VpcOptions**: [VpcOptions](#vpcoptions)

## VpcOptions
### Properties
* **SecurityGroupIds**: string[]: A list of security groups associated with the VPC endpoint.
* **SubnetIds**: string[] (Required): A list of subnet IDs associated with the VPC endpoint.
* **VpcAttachmentOptions**: [Pipeline_VpcAttachmentOptions](#pipelinevpcattachmentoptions): Options for attaching a VPC to the pipeline.
* **VpcEndpointManagement**: string: Defines whether you or Amazon OpenSearch Ingestion service create and manage the VPC endpoint configured for the pipeline.

## VpcOptions
### Properties
* **SecurityGroupIds**: string[]: A list of security group IDs that control network access to the pipeline endpoint.
* **SubnetIds**: string[]: A list of subnet IDs where the pipeline endpoint network interfaces are created.

