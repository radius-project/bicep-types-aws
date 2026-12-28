# AWS.MWAA @ default

## Resource AWS.MWAA/Environment@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MWAA/EnvironmentProperties](#awsmwaaenvironmentproperties) (Required, Identifier): properties of the resource

## AWS.MWAA/EnvironmentProperties
### Properties
* **AirflowConfigurationOptions**: [Environment_AirflowConfigurationOptions](#environmentairflowconfigurationoptions): Key/value pairs representing Airflow configuration variables.
    Keys are prefixed by their section:

    [core]
    dags_folder={AIRFLOW_HOME}/dags

    Would be represented as

    "core.dags_folder": "{AIRFLOW_HOME}/dags"
* **AirflowVersion**: string
* **Arn**: string (ReadOnly)
* **CeleryExecutorQueue**: string (ReadOnly)
* **DagS3Path**: string (Required)
* **DatabaseVpcEndpointService**: string (ReadOnly)
* **EndpointManagement**: string
* **EnvironmentClass**: string
* **ExecutionRoleArn**: string (Required)
* **IdentityCenterConfiguration**: [IdentityCenterConfiguration](#identitycenterconfiguration)
* **KmsKey**: string
* **LoggingConfiguration**: [LoggingConfiguration](#loggingconfiguration)
* **MaxWebservers**: int
* **MaxWorkers**: int
* **MinWebservers**: int
* **MinWorkers**: int
* **Name**: string (Required, Identifier)
* **NetworkConfiguration**: [NetworkConfiguration](#networkconfiguration) (Required)
* **PluginsS3ObjectVersion**: string
* **PluginsS3Path**: string
* **RequirementsS3ObjectVersion**: string
* **RequirementsS3Path**: string
* **Schedulers**: int
* **SourceBucketArn**: string (Required)
* **StartupScriptS3ObjectVersion**: string
* **StartupScriptS3Path**: string
* **Tags**: [Environment_Tags](#environmenttags): A map of tags for the environment.
* **Teams**: [Environment_Teams](#environmentteams): A map of team names to their configuration, for multi-team environments (1 to 20 teams). Team names must be 3 to 50 characters, alphanumeric with hyphens and underscores.
* **WebserverAccessMode**: string
* **WebserverUrl**: string (ReadOnly)
* **WebserverVpcEndpointService**: string (ReadOnly)
* **WeeklyMaintenanceWindowStart**: string
* **WorkerReplacementStrategy**: string (WriteOnly)

## Environment_AirflowConfigurationOptions
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Environment_Tags
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Environment_Teams
### Properties
### Additional Properties
* **Additional Properties Type**: [TeamConfig](#teamconfig)

## IdentityCenterConfiguration
### Properties
* **IdentityStoreId**: string (Required)
* **StartUrl**: string (Required)

## LoggingConfiguration
### Properties
* **DagProcessingLogs**: [ModuleLoggingConfiguration](#moduleloggingconfiguration)
* **SchedulerLogs**: [ModuleLoggingConfiguration](#moduleloggingconfiguration)
* **TaskLogs**: [ModuleLoggingConfiguration](#moduleloggingconfiguration)
* **WebserverLogs**: [ModuleLoggingConfiguration](#moduleloggingconfiguration)
* **WorkerLogs**: [ModuleLoggingConfiguration](#moduleloggingconfiguration)

## ModuleLoggingConfiguration
### Properties
* **CloudWatchLogGroupArn**: string (ReadOnly)
* **Enabled**: bool (Required)
* **LogLevel**: string (Required)

## ModuleLoggingConfiguration
### Properties
* **CloudWatchLogGroupArn**: string (ReadOnly)
* **Enabled**: bool (Required)
* **LogLevel**: string (Required)

## ModuleLoggingConfiguration
### Properties
* **CloudWatchLogGroupArn**: string (ReadOnly)
* **Enabled**: bool (Required)
* **LogLevel**: string (Required)

## ModuleLoggingConfiguration
### Properties
* **CloudWatchLogGroupArn**: string (ReadOnly)
* **Enabled**: bool (Required)
* **LogLevel**: string (Required)

## ModuleLoggingConfiguration
### Properties
* **CloudWatchLogGroupArn**: string (ReadOnly)
* **Enabled**: bool (Required)
* **LogLevel**: string (Required)

## NetworkConfiguration
### Properties
* **SecurityGroupIds**: string[]: A list of security groups to use for the environment.
* **SubnetIds**: string[]: A list of subnets to use for the environment. These must be private subnets, in the same VPC, in two different availability zones.

## TeamConfig
### Properties
* **DagS3Path**: string (Required)
* **SourceBucketArn**: string (Required)

