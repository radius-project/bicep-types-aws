# AWS.RedshiftServerless @ default

## Resource AWS.RedshiftServerless/CustomDomainAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/CustomDomainAssociationProperties](#awsredshiftserverlesscustomdomainassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.RedshiftServerless/EndpointAccess@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/EndpointAccessProperties](#awsredshiftserverlessendpointaccessproperties) (Required, Identifier): properties of the resource

## Resource AWS.RedshiftServerless/ExpressConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/ExpressConfigurationProperties](#awsredshiftserverlessexpressconfigurationproperties) (Identifier): properties of the resource

## Resource AWS.RedshiftServerless/Namespace@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/NamespaceProperties](#awsredshiftserverlessnamespaceproperties) (Required, Identifier): properties of the resource

## Resource AWS.RedshiftServerless/RecoveryPoint@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/RecoveryPointProperties](#awsredshiftserverlessrecoverypointproperties) (Identifier): properties of the resource

## Resource AWS.RedshiftServerless/ScheduledAction@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/ScheduledActionProperties](#awsredshiftserverlessscheduledactionproperties) (Required, Identifier): properties of the resource

## Resource AWS.RedshiftServerless/Snapshot@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/SnapshotProperties](#awsredshiftserverlesssnapshotproperties) (Required, Identifier): properties of the resource

## Resource AWS.RedshiftServerless/UsageLimit@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/UsageLimitProperties](#awsredshiftserverlessusagelimitproperties) (Required, Identifier): properties of the resource

## Resource AWS.RedshiftServerless/Workgroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RedshiftServerless/WorkgroupProperties](#awsredshiftserverlessworkgroupproperties) (Required, Identifier): properties of the resource

## AWS.RedshiftServerless/CustomDomainAssociationProperties
### Properties
* **CustomDomainCertificateArn**: string (Required): The ARN of an ACM certificate that Amazon issued for the domain.
* **CustomDomainCertificateExpiryTime**: string (ReadOnly): When the certificate expires.
* **CustomDomainName**: string (Required, Identifier): The domain name, in lowercase. A CNAME record for it must point to the workgroup's endpoint.
* **WorkgroupName**: string (Required, Identifier): The workgroup the domain names.

## AWS.RedshiftServerless/EndpointAccessProperties
### Properties
* **Address**: string (ReadOnly): The DNS address of the endpoint.
* **EndpointArn**: string (ReadOnly): The ARN of the endpoint.
* **EndpointName**: string (Identifier): The name of the endpoint: lowercase letters, digits, and hyphens, starting with a letter, without two hyphens in a row or a hyphen at the end. Radius generates one when the template leaves it out.
* **EndpointStatus**: string (ReadOnly): The status of the endpoint, such as CREATING, ACTIVE, MODIFYING, or DELETING.
* **OwnerAccount**: string (WriteOnly): The account that owns the workgroup, for an endpoint of a workgroup in another account. AWS doesn't return it.
* **Port**: int (ReadOnly): The port the endpoint listens on.
* **SubnetIds**: string[] (Required): The subnets Redshift Serverless chooses one from to put the endpoint in.
* **VpcEndpoint**: [VpcEndpoint](#vpcendpoint) (ReadOnly): The VPC endpoint AWS made, with its network interfaces.
* **VpcSecurityGroupIds**: string[] (Required): The security groups of the endpoint, which say which traffic can reach it. AWS can't remove the last one, so the template always sets at least one.
* **WorkgroupName**: string (Required): The workgroup the endpoint reaches.

## AWS.RedshiftServerless/ExpressConfigurationProperties
### Properties
* **ConfigParameters**: [ConfigParameter](#configparameter)[]: An array of parameters to set for advanced control over a database. The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.
* **DbName**: string (ReadOnly): The name of the database. The value is always dev.
* **Endpoint**: [ExpressConfiguration_Endpoint](#expressconfigurationendpoint) (ReadOnly): The endpoint used to connect to Amazon Redshift Serverless with express configuration. The port is always 5439. Not returned in AWS Regions where the endpoint is not yet available.
* **LoggingConfiguration**: [ExpressConfiguration_LoggingConfiguration](#expressconfigurationloggingconfiguration): The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.
* **MaxCapacity**: int: The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.
* **WorkgroupArn**: string (ReadOnly): The Amazon Resource Name (ARN) of Amazon Redshift Serverless with express configuration.
* **WorkgroupName**: string (ReadOnly, Identifier): The name of Amazon Redshift Serverless with express configuration. The value is always express-default.

## AWS.RedshiftServerless/NamespaceProperties
### Properties
* **AdminPasswordSecretKmsKeyId**: string: The ID of the AWS Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret. You can only use this parameter if manageAdminPassword is true.
* **AdminUsername**: string: The user name associated with the admin user for the namespace that is being created. Only alphanumeric characters and underscores are allowed. It should start with an alphabet.
* **AdminUserPassword**: string (WriteOnly): The password associated with the admin user for the namespace that is being created. Password must be at least 8 characters in length, should be any printable ASCII character. Must contain at least one lowercase letter, one uppercase letter and one decimal digit. You can't use adminUserPassword if manageAdminPassword is true.
* **DbName**: string: The database name associated for the namespace that is being created. Only alphanumeric characters and underscores are allowed. It should start with an alphabet.
* **DefaultIamRoleArn**: string: The default IAM role ARN for the namespace that is being created.
* **FinalSnapshotName**: string (WriteOnly): The name of the namespace the source snapshot was created from. Please specify the name if needed before deleting namespace
* **FinalSnapshotRetentionPeriod**: int (WriteOnly): The number of days to retain automated snapshot in the destination region after they are copied from the source region. If the value is -1, the manual snapshot is retained indefinitely. The value must be either -1 or an integer between 1 and 3,653.
* **IamRoles**: string[]: A list of AWS Identity and Access Management (IAM) roles that can be used by the namespace to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. The Default role limit for each request is 10.
* **KmsKeyId**: string: The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the namespace.
* **LogExports**: string[]: The collection of log types to be exported provided by the customer. Should only be one of the three supported log types: userlog, useractivitylog and connectionlog
* **ManageAdminPassword**: bool (WriteOnly): If true, Amazon Redshift uses AWS Secrets Manager to manage the namespace's admin credentials. You can't use adminUserPassword if manageAdminPassword is true. If manageAdminPassword is false or not set, Amazon Redshift uses adminUserPassword for the admin user account's password.
* **Namespace**: [Namespace](#namespace) (ReadOnly): Definition of Namespace resource.
* **NamespaceName**: string (Required, Identifier): A unique identifier for the namespace. You use this identifier to refer to the namespace for any subsequent namespace operations such as deleting or modifying. All alphabetical characters must be lower case. Namespace name should be unique for all namespaces within an AWS account.
* **NamespaceResourcePolicy**: [Namespace_NamespaceResourcePolicy](#namespacenamespaceresourcepolicy): The resource policy document that will be attached to the namespace.
* **RedshiftIdcApplicationArn**: string (WriteOnly): The ARN for the Redshift application that integrates with IAM Identity Center.
* **SnapshotCopyConfigurations**: [SnapshotCopyConfiguration](#snapshotcopyconfiguration)[]: The snapshot copy configurations for the namespace.
* **SystemTableIntegration**: [SystemTableIntegration](#systemtableintegration)
* **Tags**: [Tag](#tag)[]: The list of tags for the namespace.

## AWS.RedshiftServerless/RecoveryPointProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the recovery point.
* **NamespaceArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the namespace the recovery point is associated with.
* **NamespaceName**: string: The name of the namespace the recovery point is associated with.
* **RecoveryPointCreateTime**: string (ReadOnly): The time the recovery point was created, in ISO 8601 format.
* **RecoveryPointId**: string (ReadOnly): The unique identifier of the recovery point.
* **Tags**: [Tag](#tag)[] (ReadOnly): The list of tags associated with the recovery point.
* **TotalSizeInMegaBytes**: int (ReadOnly): The total size of the data in the recovery point in megabytes.

## AWS.RedshiftServerless/ScheduledActionProperties
### Properties
* **Enabled**: bool: Whether the action runs. AWS uses false when it is left out.
* **EndTime**: string: The time in UTC after which the action doesn't run. AWS has no call that removes it.
* **NamespaceName**: string (Required): The namespace the scheduled action belongs to.
* **NextInvocations**: string[] (ReadOnly): When the action runs next, in UTC.
* **RoleArn**: string (Required): The ARN of the IAM role the Amazon Redshift scheduler (scheduler.redshift.amazonaws.com) assumes to run the action.
* **Schedule**: [Schedule](#schedule) (Required)
* **ScheduledActionDescription**: string: The description of the scheduled action.
* **ScheduledActionName**: string (Identifier): The name of the scheduled action, unique in the account and region.
* **ScheduledActionUuid**: string (ReadOnly): The UUID AWS gives the scheduled action.
* **StartTime**: string: The time in UTC before which the action doesn't run. AWS has no call that removes it.
* **State**: string (ReadOnly): ACTIVE or DISABLED.
* **TargetAction**: [TargetAction](#targetaction) (Required)

## AWS.RedshiftServerless/SnapshotProperties
### Properties
* **NamespaceName**: string: The namespace the snapshot is associated with.
* **OwnerAccount**: string (ReadOnly): The owner account of the snapshot.
* **RetentionPeriod**: int: The retention period of the snapshot.
* **Snapshot**: [Snapshot](#snapshot) (ReadOnly): Definition for snapshot resource
* **SnapshotName**: string (Required, Identifier): The name of the snapshot.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.RedshiftServerless/UsageLimitProperties
### Properties
* **Amount**: int (Required): The limit: RPU hours for serverless-compute, or terabytes for cross-region-datasharing.
* **BreachAction**: string: What Redshift Serverless does when the workgroup reaches the limit. AWS uses log when the template leaves it out.
* **Period**: string: The period the amount applies to. AWS uses monthly when the template leaves it out. A weekly period begins on Sunday.
* **ResourceArn**: string (Required): The ARN of the workgroup the limit is for.
* **UsageLimitArn**: string (ReadOnly): The ARN of the usage limit.
* **UsageLimitId**: string (ReadOnly, Identifier): The ID AWS gives the usage limit.
* **UsageType**: string (Required): What the limit counts: serverless-compute, in RPU hours, or cross-region-datasharing, in terabytes.

## AWS.RedshiftServerless/WorkgroupProperties
### Properties
* **BaseCapacity**: int: The base compute capacity of the workgroup in Redshift Processing Units (RPUs).
* **ConfigParameters**: [ConfigParameter](#configparameter)[] (WriteOnly): A list of parameters to set for finer control over a database. Available options are datestyle, enable_user_activity_logging, query_group, search_path, max_query_execution_time, and require_ssl.
* **EnhancedVpcRouting**: bool: The value that specifies whether to enable enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.
* **MaxCapacity**: int: The max compute capacity of the workgroup in Redshift Processing Units (RPUs).
* **NamespaceName**: string: The namespace the workgroup is associated with.
* **Port**: int: The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.
* **PricePerformanceTarget**: [Workgroup_PerformanceTarget](#workgroupperformancetarget): A property that represents the price performance target settings for the workgroup.
* **PubliclyAccessible**: bool: A value that specifies whether the workgroup can be accessible from a public network.
* **RecoveryPointId**: string (WriteOnly): The identifier of the recovery point to restore the namespace from. When this resource is first created, the namespace is restored from this recovery point. On subsequent updates, a restore occurs only when RecoveryPointId changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.
* **SecurityGroupIds**: string[] (WriteOnly): A list of security group IDs to associate with the workgroup.
* **SnapshotArn**: string (WriteOnly): The Amazon Resource Name (ARN) of the snapshot to restore the namespace from. Specify either SnapshotArn or SnapshotName, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotArn changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.
* **SnapshotName**: string (WriteOnly): The name of the snapshot to restore the namespace from. Because snapshot names are unique only within an account, also specify SnapshotOwnerAccount when restoring from a snapshot owned by a different account. Specify either SnapshotName or SnapshotArn, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotName or SnapshotOwnerAccount changes from its previous value. If both values are unchanged or SnapshotName is removed, no restore takes place and existing data is preserved.
* **SnapshotOwnerAccount**: string (WriteOnly): The AWS account ID that owns the snapshot. Required when restoring from a snapshot shared by another account. Used in combination with SnapshotName. On updates, changing this value while SnapshotName is set triggers a restore from the newly referenced snapshot. If the value is unchanged, no restore takes place and existing data is preserved.
* **SubnetIds**: string[] (WriteOnly): A list of subnet IDs the workgroup is associated with.
* **Tags**: [Tag](#tag)[]: The map of the key-value pairs used to tag the workgroup.
* **TrackName**: string
* **Workgroup**: [Workgroup](#workgroup): Definition for workgroup resource
* **WorkgroupName**: string (Required, Identifier): The name of the workgroup.

## ConfigParameter
### Properties
* **ParameterKey**: string
* **ParameterValue**: string

## ConfigParameter
### Properties
* **ParameterKey**: string
* **ParameterValue**: string

## CreateSnapshot
### Properties
* **NamespaceName**: string (Required): The namespace to take a snapshot of.
* **RetentionPeriod**: int: How many days AWS keeps each snapshot.
* **SnapshotNamePrefix**: string (Required, WriteOnly): The start of each snapshot's name. AWS adds the date and time the snapshot was taken. AWS doesn't return it.
* **Tags**: [Tag](#tag)[]: Tags for each snapshot.

## Endpoint
### Properties
* **Address**: string (ReadOnly)
* **Port**: int (ReadOnly)
* **VpcEndpoints**: [VpcEndpoint](#vpcendpoint)[]

## ExpressConfiguration_Endpoint
### Properties
* **Address**: string: The DNS address of the endpoint.
* **Port**: int: The port that Amazon Redshift Serverless listens on. The value is always 5439.

## ExpressConfiguration_LoggingConfiguration
### Properties
* **LogDestinationType**: string (WriteOnly): The destination type for log publishing.
* **LogExports**: string[]: The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.
* **S3TableAction**: string (WriteOnly): Whether to enable or disable S3 Tables log publishing.
* **S3TableGranularity**: string (WriteOnly): The scope for S3 Tables publishing.
* **S3TableKmsKeyId**: string (WriteOnly): The KMS key used to encrypt the published S3 Tables.
* **S3TableNames**: string[] (WriteOnly): The system tables (or "all") to publish to S3 Tables.
* **S3TablePublishStatus**: [ExpressConfiguration_LoggingConfiguration_S3TablePublishStatus](#expressconfigurationloggingconfigurations3tablepublishstatus) (ReadOnly): The current state of S3 Tables log publishing.

## ExpressConfiguration_LoggingConfiguration_S3TablePublishStatus
### Properties
* **EnabledAll**: bool: True when enrolled in every current and future system table rather than an explicit list.
* **LastIngestionTimes**: [ExpressConfiguration_LoggingConfiguration_S3TablePublishStatus_LastIngestionTimes](#expressconfigurationloggingconfigurations3tablepublishstatuslastingestiontimes): Map of system table name to the last ingestion time (ISO-8601).
* **S3TableNamespace**: string: The identifier of the namespace in the S3 table bucket that holds the published tables.
* **S3Tables**: string[]: The system tables currently being published.

## ExpressConfiguration_LoggingConfiguration_S3TablePublishStatus_LastIngestionTimes
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Namespace
### Properties
* **AdminPasswordSecretArn**: string
* **AdminPasswordSecretKmsKeyId**: string
* **AdminUsername**: string (ReadOnly)
* **CreationDate**: string (ReadOnly)
* **DbName**: string (ReadOnly)
* **DefaultIamRoleArn**: string (ReadOnly)
* **IamRoles**: string[] (ReadOnly)
* **KmsKeyId**: string (ReadOnly)
* **LogExports**: string[] (ReadOnly)
* **NamespaceArn**: string (ReadOnly)
* **NamespaceId**: string (ReadOnly)
* **NamespaceName**: string (ReadOnly, Identifier)
* **Status**: string (ReadOnly)

## Namespace_NamespaceResourcePolicy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## NetworkInterface
### Properties
* **AvailabilityZone**: string
* **Ipv6Address**: string
* **NetworkInterfaceId**: string
* **PrivateIpAddress**: string
* **SubnetId**: string

## NetworkInterface
### Properties
* **AvailabilityZone**: string (ReadOnly)
* **NetworkInterfaceId**: string (ReadOnly)
* **PrivateIpAddress**: string (ReadOnly)
* **SubnetId**: string (ReadOnly)

## PerformanceTarget
### Properties
* **Level**: int
* **Status**: string

## Schedule
### Properties
* **At**: string: The time in UTC to run the action once, such as 2027-03-04T17:27:00Z.
* **Cron**: string: The cron expression of a recurring action, in UTC, such as 0 10 ? * MON *, the form AWS returns. The handler also takes it in parentheses or in cron(). Runs must be at least an hour apart.

## Snapshot
### Properties
* **AdminUsername**: string (ReadOnly)
* **KmsKeyId**: string (ReadOnly)
* **NamespaceArn**: string (ReadOnly)
* **NamespaceName**: string (ReadOnly)
* **OwnerAccount**: string (ReadOnly)
* **RetentionPeriod**: int (ReadOnly)
* **SnapshotArn**: string (ReadOnly)
* **SnapshotCreateTime**: string (ReadOnly)
* **SnapshotName**: string (ReadOnly, Identifier)
* **Status**: string (ReadOnly)

## SnapshotCopyConfiguration
### Properties
* **DestinationKmsKeyId**: string
* **DestinationRegion**: string (Required)
* **SnapshotRetentionPeriod**: int

## SystemTableIntegration
### Properties
* **Granularity**: string: Where published rows are stored. namespace (default) gives this namespace its own tables. account shares tables with other data warehouses in the same account and Region.
* **KmsKeyId**: string (WriteOnly): The AWS KMS key ARN or ID used to encrypt the published tables. Defaults to Amazon S3 managed keys (SSE-S3). This can't be changed after the tables exist. A key ID and the ARN of the same key count as the same value; an alias does not. The key policy must allow the Redshift system tables service (systemtables.redshift.amazonaws.com) and S3 Tables maintenance (maintenance.s3tables.amazonaws.com) to use the key.
* **S3TableNamespace**: string (ReadOnly): The S3 Tables namespace that holds the published tables.
* **SystemTables**: string[] (Required): The SYS_* system tables to publish, for example sys_query_history. Use ["all"] on its own to publish every supported system table, including ones added later. This list is the full set: on each stack update, tables turned on outside the template are turned off, and listed tables turned off outside the template are turned back on.

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TargetAction
### Properties
* **CreateSnapshot**: [CreateSnapshot](#createsnapshot) (Required)

## VpcEndpoint
### Properties
* **NetworkInterfaces**: [NetworkInterface](#networkinterface)[]
* **VpcEndpointId**: string
* **VpcId**: string

## VpcEndpoint
### Properties
* **NetworkInterfaces**: [NetworkInterface](#networkinterface)[]
* **VpcEndpointId**: string (ReadOnly)
* **VpcId**: string (ReadOnly)

## Workgroup
### Properties
* **BaseCapacity**: int (ReadOnly)
* **ConfigParameters**: [ConfigParameter](#configparameter)[] (ReadOnly)
* **CreationDate**: string (ReadOnly)
* **Endpoint**: [Endpoint](#endpoint)
* **EnhancedVpcRouting**: bool (ReadOnly)
* **MaxCapacity**: int (ReadOnly)
* **NamespaceName**: string (ReadOnly)
* **PricePerformanceTarget**: [PerformanceTarget](#performancetarget)
* **PubliclyAccessible**: bool (ReadOnly)
* **SecurityGroupIds**: string[] (ReadOnly)
* **Status**: string (ReadOnly)
* **SubnetIds**: string[] (ReadOnly)
* **TrackName**: string (ReadOnly)
* **WorkgroupArn**: string (ReadOnly)
* **WorkgroupId**: string (ReadOnly)
* **WorkgroupName**: string (ReadOnly, Identifier)

## Workgroup_PerformanceTarget
### Properties
* **Level**: int
* **Status**: string

