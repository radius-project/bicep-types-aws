# AWS.CDK @ default

## Resource AWS.CDK/Metadata@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.CDK/MetadataProperties](#awscdkmetadataproperties) (Identifier): properties of the resource

## AWS.CDK/MetadataProperties
### Properties
* **Analytics**: string (WriteOnly): CDK v2 analytics payload. Contains compressed construct FQNs and versions in the format v2:deflate64:<base64-data>.
* **Id**: string (ReadOnly, Identifier): The physical resource identifier, derived from the CloudFormation stack ID.
* **IsCanary**: bool (WriteOnly): Flag used by the CDK analytics canary infrastructure to identify canary deployments.
* **Modules**: string (WriteOnly): CDK v1 legacy module list. Comma-separated name=version pairs of CDK constructs used in the stack.

