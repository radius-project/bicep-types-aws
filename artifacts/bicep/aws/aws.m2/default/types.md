# AWS.M2 @ default

## Resource AWS.M2/Application@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.M2/ApplicationProperties](#awsm2applicationproperties) (Required, Identifier): properties of the resource

## Resource AWS.M2/Deployment@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.M2/DeploymentProperties](#awsm2deploymentproperties) (Required, Identifier): properties of the resource

## Resource AWS.M2/Environment@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.M2/EnvironmentProperties](#awsm2environmentproperties) (Required, Identifier): properties of the resource

## AWS.M2/ApplicationProperties
### Properties
* **ApplicationArn**: string (ReadOnly, Identifier)
* **ApplicationId**: string (ReadOnly)
* **Definition**: [Definition](#definition) (WriteOnly)
* **Description**: string
* **EngineType**: string (Required)
* **KmsKeyId**: string: The ID or the Amazon Resource Name (ARN) of the customer managed KMS Key used for encrypting application-related resources.
* **Name**: string (Required)
* **RoleArn**: string
* **Tags**: [TagMap](#tagmap)

## AWS.M2/DeploymentProperties
### Properties
* **ApplicationId**: string (Required, Identifier): The application ID.
* **ApplicationVersion**: int (Required): The version number of the application to deploy
* **DeploymentId**: string (ReadOnly): The deployment ID.
* **EnvironmentId**: string (Required): The environment ID.
* **Status**: string (ReadOnly): The status of the deployment.

## AWS.M2/EnvironmentProperties
### Properties
* **Description**: string: The description of the environment.
* **EngineType**: string (Required)
* **EngineVersion**: string: The version of the runtime engine for the environment.
* **EnvironmentArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the runtime environment.
* **EnvironmentId**: string (ReadOnly): The unique identifier of the environment.
* **HighAvailabilityConfig**: [HighAvailabilityConfig](#highavailabilityconfig)
* **InstanceType**: string (Required): The type of instance underlying the environment.
* **KmsKeyId**: string: The ID or the Amazon Resource Name (ARN) of the customer managed KMS Key used for encrypting environment-related resources.
* **Name**: string (Required): The name of the environment.
* **NetworkType**: string
* **PreferredMaintenanceWindow**: string: Configures a desired maintenance window for the environment. If you do not provide a value, a random system-generated value will be assigned.
* **PubliclyAccessible**: bool: Specifies whether the environment is publicly accessible.
* **SecurityGroupIds**: string[]: The list of security groups for the VPC associated with this environment.
* **StorageConfigurations**: [StorageConfiguration](#storageconfiguration)[]: The storage configurations defined for the runtime environment.
* **SubnetIds**: string[]: The unique identifiers of the subnets assigned to this runtime environment.
* **Tags**: [TagMap](#tagmap): Tags associated to this environment.

## Definition
### Properties

## HighAvailabilityConfig
### Properties
* **DesiredCapacity**: int (Required)

## StorageConfiguration
### Properties

## TagMap
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TagMap
### Properties
### Additional Properties
* **Additional Properties Type**: string

