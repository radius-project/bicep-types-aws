# AWS.AmplifyGen3 @ default

## Resource AWS.AmplifyGen3/Alias@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/AliasProperties](#awsamplifygen3aliasproperties) (Identifier): properties of the resource

## Resource AWS.AmplifyGen3/App@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/AppProperties](#awsamplifygen3appproperties) (Required, Identifier): properties of the resource

## Resource AWS.AmplifyGen3/Branch@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/BranchProperties](#awsamplifygen3branchproperties) (Identifier): properties of the resource

## Resource AWS.AmplifyGen3/Deployment@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/DeploymentProperties](#awsamplifygen3deploymentproperties) (Identifier): properties of the resource

## Resource AWS.AmplifyGen3/DomainAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/DomainAssociationProperties](#awsamplifygen3domainassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.AmplifyGen3/Environment@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/EnvironmentProperties](#awsamplifygen3environmentproperties) (Required, Identifier): properties of the resource

## Resource AWS.AmplifyGen3/IntegrationConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/IntegrationConfigurationProperties](#awsamplifygen3integrationconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.AmplifyGen3/IntegrationConnection@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/IntegrationConnectionProperties](#awsamplifygen3integrationconnectionproperties) (Required, Identifier): properties of the resource

## Resource AWS.AmplifyGen3/NetworkConnector@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AmplifyGen3/NetworkConnectorProperties](#awsamplifygen3networkconnectorproperties) (Required, Identifier): properties of the resource

## AccessLogCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## AccessLogCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## AccessLogCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## AccessLogConfig
### Properties
* **CloudWatchLogsConfig**: [AccessLogCloudWatchLogsConfig](#accesslogcloudwatchlogsconfig): Delivery of access logs to CloudWatch Logs.
* **S3Config**: [AccessLogS3Config](#accesslogs3config): Delivery of access logs to Amazon S3.

## AccessLogConfig
### Properties
* **CloudWatchLogsConfig**: [AccessLogCloudWatchLogsConfig](#accesslogcloudwatchlogsconfig): Delivery of access logs to CloudWatch Logs.
* **S3Config**: [AccessLogS3Config](#accesslogs3config): Delivery of access logs to Amazon S3.

## AccessLogConfig
### Properties
* **CloudWatchLogsConfig**: [AccessLogCloudWatchLogsConfig](#accesslogcloudwatchlogsconfig): Delivery of access logs to CloudWatch Logs.
* **S3Config**: [AccessLogS3Config](#accesslogs3config): Delivery of access logs to Amazon S3.

## AccessLogS3Config
### Properties
* **BucketArn**: string: The ARN of the bucket that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## AccessLogS3Config
### Properties
* **BucketArn**: string: The ARN of the bucket that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## AliasRouting
### Properties
* **AliasArn**: string (Required): The ARN of the alias.

## App_Auth
### Properties
### Additional Properties
* **Additional Properties Type**: any

## AppBackend
### Properties
* **MigrationsDirectory**: string: Where the migration files are, as a path from the root of the source.

## AppSourceConfig
### Properties
* **GitHubSource**: [GitHubSource](#githubsource): A GitHub repository source.
* **GitLabSource**: [GitLabSource](#gitlabsource): A GitLab repository source.

## AppWeb
### Properties
* **BuildConfig**: [BuildConfig](#buildconfig): How the app's frontend is built.

## AWS.AmplifyGen3/AliasProperties
### Properties
* **AliasArn**: string (Identifier): The Amazon Resource Name (ARN) of the alias.
* **AliasName**: string (ReadOnly): The name of the alias.
* **AppName**: string (ReadOnly): The name of the app the alias belongs to.
* **CreatedAt**: string (ReadOnly): When the alias was created.
* **EnvironmentName**: string (ReadOnly): The name of the environment the alias belongs to.
* **GradualRolloutConfig**: [GradualRolloutConfig](#gradualrolloutconfig) (ReadOnly): The gradual rollout settings of the alias.
* **RoutingConfig**: [RoutingConfigEntry](#routingconfigentry)[] (ReadOnly): The deployments the alias routes traffic to.
* **Tags**: [Tag](#tag)[] (ReadOnly): The tags of the resource.
* **Type**: string (ReadOnly): What the alias tracks.
* **Url**: string (ReadOnly): The URL of the alias.

## AWS.AmplifyGen3/AppProperties
### Properties
* **AppArn**: string (ReadOnly, Identifier): The ARN of the app.
* **AppName**: string (Required): The name of the app.
* **Backend**: [AppBackend](#appbackend): The app's backend. An empty object adds a backend with default settings. Removing it deletes the backend and its data.
* **CreatedAt**: string (ReadOnly): When the app was created.
* **PreviewEnvironment**: [PrescribedEnvironment](#prescribedenvironment) (Required): Configuration of the app's preview environment.
* **ProductionEnvironment**: [PrescribedEnvironment](#prescribedenvironment) (Required): Configuration of the app's production environment.
* **SourceConfig**: [AppSourceConfig](#appsourceconfig): The Git repository the app builds from. Specify exactly one source.
* **Tags**: [Tag](#tag)[]: Tags to apply to the resource.
* **Web**: [AppWeb](#appweb): Web hosting settings for the app.

## AWS.AmplifyGen3/BranchProperties
### Properties
* **AppName**: string (ReadOnly): The name of the app the branch belongs to.
* **BranchArn**: string (Identifier): The Amazon Resource Name (ARN) of the branch.
* **BranchName**: string (ReadOnly): The name of the branch.
* **CreatedAt**: string (ReadOnly): When the branch was created.
* **EnvironmentName**: string (ReadOnly): The name of the environment the branch belongs to.
* **GitBranchName**: string (ReadOnly): The name of the Git branch the branch was made for.
* **SourceBranch**: [RestoreSourceBranch](#restoresourcebranch) (ReadOnly): The branch and point in time this branch was restored from, for a branch made by a point-in-time restore.
* **Tags**: [Tag](#tag)[] (ReadOnly): The tags of the resource.

## AWS.AmplifyGen3/DeploymentProperties
### Properties
* **AppName**: string (ReadOnly): The name of the app the deployment belongs to.
* **Backend**: [DeploymentBackend](#deploymentbackend) (ReadOnly): The backend settings the deployment was made with.
* **CreatedAt**: string (ReadOnly): When the deployment was created.
* **DeploymentArn**: string (Identifier): The Amazon Resource Name (ARN) of the deployment.
* **DeploymentId**: string (ReadOnly): The ID of the deployment.
* **Description**: string (ReadOnly): The description of the deployment.
* **DomainName**: string (ReadOnly): The URL of this deployment.
* **EndedAt**: string (ReadOnly): When the deployment ended.
* **EnvironmentName**: string (ReadOnly): The name of the environment the deployment was made to.
* **SessionPolicy**: [Deployment_SessionPolicy](#deploymentsessionpolicy) (ReadOnly): The IAM session policy that the app's runtime was scoped to for this deployment.
* **SourceConfig**: [DeploymentSourceConfig](#deploymentsourceconfig) (ReadOnly): The source the deployment was built from.
* **StartedAt**: string (ReadOnly): When the deployment started.
* **Tags**: [Tag](#tag)[] (ReadOnly): The tags of the resource.

## AWS.AmplifyGen3/DomainAssociationProperties
### Properties
* **AppName**: string (Required): The name of the app.
* **CreatedAt**: string (ReadOnly): When the domain association was created.
* **DnsManagementType**: string (Required): Who manages the domain's DNS records. ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.
* **DomainAssociationArn**: string (ReadOnly, Identifier): The ARN of the domain association.
* **DomainName**: string (Required): The custom domain name.
* **Routing**: [Routing](#routing) (Required): Where requests for the domain go. Specify exactly one of Alias and Redirect.
* **Tags**: [Tag](#tag)[]: Tags to apply to the resource.

## AWS.AmplifyGen3/EnvironmentProperties
### Properties
* **AppName**: string (Required): The name of the app the environment belongs to.
* **Backend**: [EnvironmentBackend](#environmentbackend): Backend settings for the environment.
* **CreatedAt**: string (ReadOnly): When the environment was created.
* **EnvironmentArn**: string (ReadOnly, Identifier): The ARN of the environment.
* **EnvironmentName**: string (Required): The name of the environment.
* **EnvironmentRoleArn**: string (Required): The ARN of the IAM role that the environment's compute assumes.
* **EnvironmentRolePermissionMode**: string: SCOPED limits the role with session policies; FULL assumes it with its full permissions.
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]: Environment variables for the environment. Changes take effect on the next deployment.
* **GradualRolloutConfig**: [GradualRolloutConfig](#gradualrolloutconfig): How deployments roll out to the environment.
* **NetworkConfig**: [NetworkConfig](#networkconfig): The network connectors that the environment's build and runtime compute use.
* **SourceConfig**: [EnvironmentSourceConfig](#environmentsourceconfig): The source configuration of the environment.
* **Tags**: [Tag](#tag)[]: Tags to apply to the resource.
* **Type**: string (ReadOnly): The type of the environment. Always CUSTOM for this resource.
* **WafLogConfigs**: [WafLogConfig](#waflogconfig)[]: WAF log delivery settings.
* **Web**: [EnvironmentWeb](#environmentweb): Web hosting settings for the environment.

## AWS.AmplifyGen3/IntegrationConfigurationProperties
### Properties
* **CreatedAt**: string (ReadOnly): The time the integration configuration was created.
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]: The environment variables the integration provides to connected apps.
* **IntegrationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the integration configuration.
* **IntegrationName**: string (Required): The name of the integration configuration. The name must be unique within the account and Region.
* **IntegrationTypeId**: string (Required): The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.
* **ResourceConfiguration**: [ResourceConfiguration](#resourceconfiguration): The resource the integration targets. The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.
* **Tags**: [Tag](#tag)[]: The tags to apply to the integration configuration.

## AWS.AmplifyGen3/IntegrationConnectionProperties
### Properties
* **ConnectionId**: string (ReadOnly, Identifier): The ID of the integration connection.
* **CreatedAt**: string (ReadOnly): The time the integration connection was created.
* **EnvironmentArn**: string (Required): The ARN of the environment to connect the integration configuration to.
* **IntegrationArn**: string (Required): The ARN of the integration configuration to connect.
* **IntegrationName**: string (ReadOnly): The name of the connected integration configuration.

## AWS.AmplifyGen3/NetworkConnectorProperties
### Properties
* **CreatedAt**: string (ReadOnly): The time the network connector was created.
* **NetworkConnectorArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the network connector.
* **NetworkConnectorName**: string (Required): The name of the network connector. The name must be unique within the account and Region.
* **NetworkConnectorRoleArn**: string (Required): The ARN of the IAM role in your account that grants the service access to your VPC.
* **SecurityGroupIds**: string[] (Required): The IDs of the security groups attached to the connector's network interfaces. They must belong to the connector's VPC.
* **SubnetIds**: string[] (Required): The IDs of the subnets to place the connector in. The connector uses the VPC that the subnets belong to. Subnets given in an update must belong to that same VPC; to move the connector to another VPC, replace it.
* **Tags**: [Tag](#tag)[]: The tags to apply to the network connector.

## BedrockConfiguration
### Properties
* **ModelId**: string: The ID of the foundation model or system-defined inference profile.
* **RegionName**: string (Required): The Region that apps invoke Amazon Bedrock in.

## BuildConfig
### Properties
* **BuildCommand**: string (Required): The command that builds the app.
* **InstallCommand**: string (Required): The command that installs dependencies.
* **OutputDirectory**: string (Required): The directory that the build writes its output to.
* **RootDirectory**: string: The directory, relative to the repository root, that the build runs in.

## CustomConfiguration
### Properties
* **ResourceArn**: string: The ARN of the custom resource, when the target is ARN-addressable.

## DatabaseCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## DatabaseCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## DatabaseCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## DatabaseConfig
### Properties
* **BackupRetentionDays**: int: The number of days to keep database backups.
* **MaxBackendCapacityUnits**: int: The maximum backend capacity units.

## DatabaseConfig
### Properties
* **BackupRetentionDays**: int: The number of days backups are kept.
* **MaxBackendCapacityUnits**: int: The maximum backend capacity units.

## DatabaseConfig
### Properties
* **BackupRetentionDays**: int: The number of days to keep database backups.
* **MaxBackendCapacityUnits**: int: The maximum backend capacity units.

## DatabaseLogConfig
### Properties
* **CloudWatchLogsConfig**: [DatabaseCloudWatchLogsConfig](#databasecloudwatchlogsconfig): Delivery of database logs to CloudWatch Logs.
* **S3Config**: [DatabaseS3Config](#databases3config): Delivery of database logs to Amazon S3.

## DatabaseLogConfig
### Properties
* **CloudWatchLogsConfig**: [DatabaseCloudWatchLogsConfig](#databasecloudwatchlogsconfig): Delivery of database logs to CloudWatch Logs.
* **S3Config**: [DatabaseS3Config](#databases3config): Delivery of database logs to Amazon S3.

## DatabaseLogConfig
### Properties
* **CloudWatchLogsConfig**: [DatabaseCloudWatchLogsConfig](#databasecloudwatchlogsconfig): Delivery of database logs to CloudWatch Logs.
* **S3Config**: [DatabaseS3Config](#databases3config): Delivery of database logs to Amazon S3.

## DatabaseS3Config
### Properties
* **BucketArn**: string: The ARN of the bucket that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## DatabaseS3Config
### Properties
* **BucketArn**: string: The ARN of the bucket that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Status**: string (Required): Whether delivery is enabled.

## Deployment_Auth
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Deployment_SessionPolicy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## DeploymentBackend
### Properties
* **Auth**: [Deployment_Auth](#deploymentauth): The authentication configuration document.
* **Database**: [DatabaseConfig](#databaseconfig): The database settings.
* **MigrationsDirectory**: string: The directory of the database migrations.

## DeploymentGitSource
### Properties
* **Author**: string: The author of the commit.
* **CommitId**: string: The ID of the commit.
* **CommitMessage**: string: The message of the commit.
* **GitRef**: string (Required): The Git reference that was deployed.
* **RepositoryUrl**: string (Required): The URL of the repository.

## DeploymentManualUploadSource
### Properties
* **SourceType**: string (Required): Whether the upload is source code or a prebuilt artifact.
* **SourceUploadId**: string (Required): The ID of the source upload.

## DeploymentSourceConfig
### Properties
* **GitSource**: [DeploymentGitSource](#deploymentgitsource): The Git commit the deployment was built from.
* **ManualUploadSource**: [DeploymentManualUploadSource](#deploymentmanualuploadsource): The source upload the deployment was built from.

## DsqlConfiguration
### Properties
* **ClusterArn**: string (Required): The ARN of the Aurora DSQL cluster.
* **DatabaseUser**: string (Required): The database user that apps connect as.

## Environment_Auth
### Properties
### Additional Properties
* **Additional Properties Type**: any

## EnvironmentAliasConfig
### Properties
* **RoutingMode**: string: The routing mode.

## EnvironmentAliasConfig
### Properties
* **RoutingMode**: string: The routing mode.

## EnvironmentBackend
### Properties
* **Auth**: [App_Auth](#appauth): The authentication configuration document.
* **Database**: [DatabaseConfig](#databaseconfig): Database settings for the environment's backend.
* **DatabaseLogConfig**: [DatabaseLogConfig](#databaselogconfig): Database log delivery settings.

## EnvironmentBackend
### Properties
* **Auth**: [App_Auth](#appauth): The authentication configuration document.
* **Database**: [DatabaseConfig](#databaseconfig): Database settings for the environment's backend.
* **DatabaseLogConfig**: [DatabaseLogConfig](#databaselogconfig): Database log delivery settings.

## EnvironmentBackend
### Properties
* **Auth**: [Environment_Auth](#environmentauth): The authentication configuration document.
* **Database**: [DatabaseConfig](#databaseconfig): Database settings for the environment's backend.
* **DatabaseLogConfig**: [DatabaseLogConfig](#databaselogconfig): Database log delivery settings.

## EnvironmentSourceConfig
### Properties
* **GitSource**: [GitSource](#gitsource) (Required): The Git branches the environment deploys from.

## EnvironmentSourceConfig
### Properties
* **GitSource**: [GitSource](#gitsource) (Required): The Git branches the environment deploys from.

## EnvironmentVariable
### Properties
* **Comment**: string: A comment about the environment variable.
* **Key**: string (Required): The name of the environment variable.
* **Scope**: string: Where the environment variable is available.
* **Type**: string (Required): Whether the value is plaintext or sensitive.
* **Value**: string (WriteOnly): The write-only value of the environment variable.

## EnvironmentVariable
### Properties
* **Comment**: string: A comment about the environment variable.
* **Key**: string (Required): The name of the environment variable.
* **Scope**: string: Where the environment variable is available.
* **Type**: string (Required): Whether the value is plaintext or sensitive.
* **Value**: string (WriteOnly): The write-only value of the environment variable.

## EnvironmentVariable
### Properties
* **Comment**: string: A comment about the environment variable.
* **Key**: string (Required): The name of the environment variable.
* **Scope**: string: Where the environment variable is available.
* **Type**: string (Required): Whether the value is plaintext or sensitive.
* **Value**: string (WriteOnly): The write-only value of the environment variable.

## EnvironmentVariable
### Properties
* **Key**: string (Required): The name of a variable the integration type provides.
* **KeyOverride**: string: The name that connected apps see the variable as, in place of Key. Must differ from Key. Required for integration types other than custom.
* **Type**: string: Whether a custom integration's variable value is plaintext or sensitive. Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.
* **Value**: string (WriteOnly): The value of a custom integration's variable. Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.

## EnvironmentWeb
### Properties
* **AccessLogConfig**: [AccessLogConfig](#accesslogconfig): Access log delivery settings.
* **EnvironmentAliasConfig**: [EnvironmentAliasConfig](#environmentaliasconfig): How the environment alias routes traffic.
* **SkewProtectionConfig**: [SkewProtectionConfig](#skewprotectionconfig): Skew protection settings.

## EnvironmentWeb
### Properties
* **AccessLogConfig**: [AccessLogConfig](#accesslogconfig): Access log delivery settings.
* **EnvironmentAliasConfig**: [EnvironmentAliasConfig](#environmentaliasconfig): How the environment alias routes traffic.
* **SkewProtectionConfig**: [SkewProtectionConfig](#skewprotectionconfig): Skew protection settings.

## EnvironmentWeb
### Properties
* **AccessLogConfig**: [AccessLogConfig](#accesslogconfig): Access log delivery settings.
* **EnvironmentAliasConfig**: [EnvironmentAliasConfig](#environmentaliasconfig): How the environment alias routes traffic.
* **SkewProtectionConfig**: [SkewProtectionConfig](#skewprotectionconfig): Skew protection settings.

## GitHubSource
### Properties
* **ProductionBranch**: string (Required, WriteOnly): The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.
* **RepositoryUrl**: string (Required): The URL of the repository.

## GitLabSource
### Properties
* **Owner**: string (Required): The owner of the repository.
* **ProductionBranch**: string (Required, WriteOnly): The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.
* **RepositoryUrl**: string (Required): The URL of the repository.

## GitSource
### Properties
* **BranchMatchPatterns**: string[] (Required): Patterns of the branches that the environment deploys.
* **DeploymentTriggerEvents**: string[]: The Git events that start a deployment.

## GitSource
### Properties
* **BranchMatchPatterns**: string[] (Required): Patterns of the branches that the environment deploys.
* **DeploymentTriggerEvents**: string[]: The Git events that start a deployment.

## GradualRolloutConfig
### Properties
* **PresetConfig**: [PresetConfig](#presetconfig) (Required): A preset rollout schedule.

## GradualRolloutConfig
### Properties
* **PresetConfig**: [PresetConfig](#presetconfig) (Required): A preset gradual rollout strategy.

## GradualRolloutConfig
### Properties
* **PresetConfig**: [PresetConfig](#presetconfig) (Required): A preset gradual rollout strategy.

## NetworkConfig
### Properties
* **BuildNetworkConnectorArn**: string: The ARN of the network connector that builds use.
* **ComputeNetworkConnectorArn**: string: The ARN of the network connector that runtime compute uses.

## NetworkConfig
### Properties
* **BuildNetworkConnectorArn**: string: The ARN of the network connector that builds use.
* **ComputeNetworkConnectorArn**: string: The ARN of the network connector that runtime compute uses.

## PrescribedEnvironment
### Properties
* **Backend**: [EnvironmentBackend](#environmentbackend): Backend settings for the environment.
* **CreatedAt**: string (ReadOnly): When the environment was created.
* **EnvironmentArn**: string (ReadOnly): The ARN of the environment.
* **EnvironmentName**: string (ReadOnly): The name of the environment.
* **EnvironmentRoleArn**: string (Required): The ARN of the IAM role that the environment's compute assumes.
* **EnvironmentRolePermissionMode**: string: SCOPED limits the role with session policies; FULL assumes it with its full permissions.
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]: Environment variables for the environment. Changes take effect on the next deployment.
* **GradualRolloutConfig**: [GradualRolloutConfig](#gradualrolloutconfig): How deployments roll out to the environment.
* **NetworkConfig**: [NetworkConfig](#networkconfig): The network connectors that the environment's build and runtime compute use.
* **SourceConfig**: [EnvironmentSourceConfig](#environmentsourceconfig): The source configuration of the environment.
* **WafLogConfigs**: [WafLogConfig](#waflogconfig)[]: WAF log delivery settings.
* **Web**: [EnvironmentWeb](#environmentweb): Web hosting settings for the environment.

## PrescribedEnvironment
### Properties
* **Backend**: [EnvironmentBackend](#environmentbackend): Backend settings for the environment.
* **CreatedAt**: string (ReadOnly): When the environment was created.
* **EnvironmentArn**: string (ReadOnly): The ARN of the environment.
* **EnvironmentName**: string (ReadOnly): The name of the environment.
* **EnvironmentRoleArn**: string (Required): The ARN of the IAM role that the environment's compute assumes.
* **EnvironmentRolePermissionMode**: string: SCOPED limits the role with session policies; FULL assumes it with its full permissions.
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]: Environment variables for the environment. Changes take effect on the next deployment.
* **GradualRolloutConfig**: [GradualRolloutConfig](#gradualrolloutconfig): How deployments roll out to the environment.
* **NetworkConfig**: [NetworkConfig](#networkconfig): The network connectors that the environment's build and runtime compute use.
* **SourceConfig**: [EnvironmentSourceConfig](#environmentsourceconfig): The source configuration of the environment.
* **WafLogConfigs**: [WafLogConfig](#waflogconfig)[]: WAF log delivery settings.
* **Web**: [EnvironmentWeb](#environmentweb): Web hosting settings for the environment.

## PresetConfig
### Properties
* **Preset**: string (Required): The rollout schedule.

## PresetConfig
### Properties
* **Preset**: string (Required): The rollout preset.

## PresetConfig
### Properties
* **Preset**: string (Required): The rollout preset.

## RedirectRouting
### Properties
* **StatusCode**: string (Required): The HTTP status code of the redirect.
* **TargetUrl**: string (Required): The URL to redirect to.

## ResourceConfiguration
### Properties
* **Bedrock**: [BedrockConfiguration](#bedrockconfiguration): An Amazon Bedrock model. Use with integration type aws:bedrock:model.
* **Custom**: [CustomConfiguration](#customconfiguration): A custom resource. Use with integration type custom.
* **Dsql**: [DsqlConfiguration](#dsqlconfiguration): An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.
* **S3**: [S3Configuration](#s3configuration): An Amazon S3 bucket. Use with integration type aws:s3:bucket.

## RestoreSourceBranch
### Properties
* **RestoreToTime**: string (Required): The point in time the branch was restored to.
* **SourceBranchArn**: string (Required): The ARN of the branch that was restored.
* **SourceBranchName**: string (Required): The name of the branch that was restored.

## Routing
### Properties
* **Alias**: [AliasRouting](#aliasrouting): Routes the domain to an alias of an environment.
* **Redirect**: [RedirectRouting](#redirectrouting): Redirects requests for the domain to a URL.

## RoutingConfigEntry
### Properties
* **DeploymentId**: string (Required): The ID of the deployment.
* **Weight**: int (Required): The percentage of traffic routed to the deployment.

## S3Configuration
### Properties
* **BucketArn**: string (Required): The ARN of the Amazon S3 bucket.

## SkewProtectionConfig
### Properties
* **CookieMaxAgeSeconds**: int: The maximum age of the skew protection cookie, in seconds.
* **Status**: string: Whether skew protection is enabled.

## SkewProtectionConfig
### Properties
* **CookieMaxAgeSeconds**: int: The maximum age of the skew protection cookie, in seconds.
* **Status**: string: Whether skew protection is enabled.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## WafCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Scope**: string: Which requests to log.
* **Status**: string (Required): Whether delivery is enabled.

## WafCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Scope**: string: Which requests to log.
* **Status**: string (Required): Whether delivery is enabled.

## WafCloudWatchLogsConfig
### Properties
* **LogGroupArn**: string (ReadOnly): The ARN of the log group that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Scope**: string: Which requests to log.
* **Status**: string (Required): Whether delivery is enabled.

## WafLogConfig
### Properties
* **CloudWatchLogsConfig**: [WafCloudWatchLogsConfig](#wafcloudwatchlogsconfig): Delivery of WAF logs to CloudWatch Logs.
* **S3Config**: [WafS3Config](#wafs3config): Delivery of WAF logs to Amazon S3.

## WafLogConfig
### Properties
* **CloudWatchLogsConfig**: [WafCloudWatchLogsConfig](#wafcloudwatchlogsconfig): Delivery of WAF logs to CloudWatch Logs.
* **S3Config**: [WafS3Config](#wafs3config): Delivery of WAF logs to Amazon S3.

## WafLogConfig
### Properties
* **CloudWatchLogsConfig**: [WafCloudWatchLogsConfig](#wafcloudwatchlogsconfig): Delivery of WAF logs to CloudWatch Logs.
* **S3Config**: [WafS3Config](#wafs3config): Delivery of WAF logs to Amazon S3.

## WafS3Config
### Properties
* **BucketArn**: string: The ARN of the bucket that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Scope**: string: Which requests to log.
* **Status**: string (Required): Whether delivery is enabled.

## WafS3Config
### Properties
* **BucketArn**: string: The ARN of the bucket that receives the logs.
* **SamplingRate**: int: The percentage of requests to log, from 0 to 100.
* **Scope**: string: Which requests to log.
* **Status**: string (Required): Whether delivery is enabled.

