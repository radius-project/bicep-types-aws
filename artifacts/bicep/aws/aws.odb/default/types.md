# AWS.ODB @ default

## Resource AWS.ODB/AutonomousDatabase@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/AutonomousDatabaseProperties](#awsodbautonomousdatabaseproperties) (Identifier): properties of the resource

## Resource AWS.ODB/AutonomousDatabaseBackup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/AutonomousDatabaseBackupProperties](#awsodbautonomousdatabasebackupproperties) (Required, Identifier): properties of the resource

## Resource AWS.ODB/CloudAutonomousVmCluster@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/CloudAutonomousVmClusterProperties](#awsodbcloudautonomousvmclusterproperties) (Identifier): properties of the resource

## Resource AWS.ODB/CloudExadataInfrastructure@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/CloudExadataInfrastructureProperties](#awsodbcloudexadatainfrastructureproperties) (Identifier): properties of the resource

## Resource AWS.ODB/CloudVmCluster@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/CloudVmClusterProperties](#awsodbcloudvmclusterproperties) (Identifier): properties of the resource

## Resource AWS.ODB/OdbNetwork@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/OdbNetworkProperties](#awsodbodbnetworkproperties) (Identifier): properties of the resource

## Resource AWS.ODB/OdbPeeringConnection@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ODB/OdbPeeringConnectionProperties](#awsodbodbpeeringconnectionproperties) (Identifier): properties of the resource

## AdminPasswordSourceConfiguration
### Properties
* **ExternalIdType**: string: The type of external ID used for the role assumption.
* **IamRoleArn**: string: The ARN of the IAM role that grants access to the secret.
* **SecretArn**: string (Required): The ARN of the AWS Secrets Manager secret that contains the ADMIN password.

## AutonomousDatabaseApex
### Properties
* **ApexVersion**: string: The Oracle APEX version.
* **OrdsVersion**: string: The Oracle REST Data Services (ORDS) version.

## AutonomousDatabaseConnectionStrings
### Properties
* **Dedicated**: string: The dedicated connection string.
* **High**: string: The high connection string.
* **Low**: string: The low connection string.
* **Medium**: string: The medium connection string.

## AutonomousDatabaseConnectionUrls
### Properties
* **ApexUrl**: string: The Oracle Application Express (APEX) URL.
* **GraphStudioUrl**: string: The Graph Studio URL.
* **MachineLearningNotebookUrl**: string: The Machine Learning Notebook URL.
* **MongoDbUrl**: string: The MongoDB API URL.
* **OrdsUrl**: string: The Oracle REST Data Services (ORDS) URL.
* **SqlDevWebUrl**: string: The SQL Developer Web URL.

## AWS.ODB/AutonomousDatabaseBackupProperties
### Properties
* **AutonomousDatabaseBackupArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Autonomous Database backup.
* **AutonomousDatabaseBackupId**: string (ReadOnly): The unique identifier of the Autonomous Database backup.
* **AutonomousDatabaseId**: string (Required): The unique identifier of the Autonomous Database that the backup was created from.
* **DbVersion**: string (ReadOnly): The Oracle Database software version of the Autonomous Database backup.
* **DisplayName**: string: The user-friendly name of the Autonomous Database backup.
* **IsAutomatic**: bool (ReadOnly): Indicates whether the backup was created automatically.
* **Ocid**: string (ReadOnly): The Oracle Cloud Identifier (OCID) of the Autonomous Database backup.
* **RetentionPeriodInDays**: int: The retention period, in days, for the Autonomous Database backup.
* **SizeInTBs**: int (ReadOnly): The size of the Autonomous Database backup, in terabytes (TB).
* **Status**: string (ReadOnly): The current status of the Autonomous Database backup.
* **Tags**: [Tag](#tag)[]: The list of resource tags applied to the Autonomous Database backup.
* **TimeAvailableTill**: string (ReadOnly): The date and time until which the Autonomous Database backup is available for restore.
* **TimeEnded**: string (ReadOnly): The date and time when the Autonomous Database backup ended.
* **TimeStarted**: string (ReadOnly): The date and time when the Autonomous Database backup started.
* **Type**: string (ReadOnly): The type of the Autonomous Database backup.

## AWS.ODB/AutonomousDatabaseProperties
### Properties
* **ActualUsedDataStorageSizeInTBs**: int (ReadOnly): The actual amount of storage used, in terabytes.
* **AdminPasswordSource**: string: The source of the ADMIN password. Only passwords stored in AWS Secrets Manager are supported through CloudFormation.
* **AdminPasswordSourceConfiguration**: [AdminPasswordSourceConfiguration](#adminpasswordsourceconfiguration) (WriteOnly): The AWS Secrets Manager configuration for the ADMIN password.
* **AllocatedStorageSizeInTBs**: int (ReadOnly): The amount of storage allocated, in terabytes.
* **AllowlistedIps**: string[]: The client IP access control list (ACL).
* **ApexDetails**: [AutonomousDatabaseApex](#autonomousdatabaseapex) (ReadOnly): Oracle APEX Application Development details.
* **AutonomousDatabaseArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Autonomous Database.
* **AutonomousDatabaseId**: string (ReadOnly): The unique identifier of the Autonomous Database.
* **AutonomousMaintenanceScheduleType**: string: The maintenance schedule type.
* **AvailabilityZone**: string (ReadOnly): The Availability Zone of the Autonomous Database.
* **AvailabilityZoneId**: string (ReadOnly): The Availability Zone ID of the Autonomous Database.
* **BackupRetentionPeriodInDays**: int: The retention period for automatic backups, in days.
* **ByolComputeCountLimit**: int: The maximum compute count that can be used with a bring-your-own-license model.
* **CharacterSet**: string: The character set for the Autonomous Database.
* **ComputeCount**: int: The compute amount (ECPUs) available to the database.
* **ComputeModel**: string (ReadOnly): The compute model of the Autonomous Database.
* **ConnectionStringDetails**: [AutonomousDatabaseConnectionStrings](#autonomousdatabaseconnectionstrings) (ReadOnly): The connection strings for the Autonomous Database.
* **ConnectionUrls**: [AutonomousDatabaseConnectionUrls](#autonomousdatabaseconnectionurls) (ReadOnly): The connection URLs for the Autonomous Database.
* **CpuCoreCount**: int: The number of CPU cores (OCPUs) available to the database.
* **CreatedAt**: string (ReadOnly): The date and time when the Autonomous Database was created.
* **CustomerContactsToSendToOCI**: [CustomerContact](#customercontact)[]: The contacts that receive maintenance notifications from Oracle.
* **DatabaseEdition**: string: The Oracle Database edition that applies to the Autonomous Database.
* **DatabaseManagementStatus**: string (ReadOnly): The status of Database Management.
* **DatabaseType**: string (ReadOnly): The type of the Autonomous Database.
* **DataSafeStatus**: string (ReadOnly): The status of the Data Safe registration.
* **DataStorageSizeInGBs**: int: The quantity of data in the database, in gigabytes.
* **DataStorageSizeInTBs**: int: The quantity of data in the database, in terabytes.
* **DbName**: string: The database name.
* **DbToolsDetails**: [DatabaseTool](#databasetool)[]: The database tools configuration.
* **DbVersion**: string: A valid Oracle Database version for Autonomous Database.
* **DbWorkload**: string: The Autonomous Database workload type.
* **DisplayName**: string: The user-friendly name for the Autonomous Database.
* **EncryptionKeyConfiguration**: [EncryptionKeyConfiguration](#encryptionkeyconfiguration) (WriteOnly): The customer-managed encryption key configuration. Required when EncryptionKeyProvider is AWS_KMS.
* **EncryptionKeyProvider**: string (WriteOnly): The provider of the encryption key for the Autonomous Database.
* **FailedDataRecoveryInSeconds**: int (ReadOnly): The amount of data loss, in seconds, during the last failover.
* **InMemoryAreaInGBs**: int (ReadOnly): The size of the in-memory area, in GB.
* **IsAutoScalingEnabled**: bool: Indicates whether compute auto scaling is enabled.
* **IsAutoScalingForStorageEnabled**: bool: Indicates whether storage auto scaling is enabled.
* **IsBackupRetentionLocked**: bool: Indicates whether the backup retention period is locked.
* **IsLocalDataGuardEnabled**: bool: Indicates whether local Autonomous Data Guard is enabled.
* **IsMtlsConnectionRequired**: bool: Indicates whether the Autonomous Database requires mTLS connections.
* **IsRefreshableClone**: bool (ReadOnly): Indicates whether the Autonomous Database is a refreshable clone. A refreshable clone is created with Source CLONE_TO_REFRESHABLE.
* **IsRemoteDataGuardEnabled**: bool (ReadOnly): Indicates whether remote Autonomous Data Guard is enabled.
* **LicenseModel**: string: The Oracle license model that applies to the Autonomous Database.
* **LocalAdgAutoFailoverMaxDataLossLimit**: int: The maximum data loss limit, in seconds, for local Autonomous Data Guard automatic failover.
* **LocalDisasterRecoveryType**: string (ReadOnly): The local disaster recovery type.
* **LongTermBackupSchedule**: [LongTermBackupSchedule](#longtermbackupschedule): The long-term backup schedule for the Autonomous Database.
* **MemoryPerOracleComputeUnitInGBs**: int (ReadOnly): The amount of memory per Oracle Compute Unit, in GB.
* **NcharacterSet**: string: The national character set for the Autonomous Database.
* **NetServicesArchitecture**: string (ReadOnly): The net services architecture.
* **Ocid**: string (ReadOnly): The Oracle Cloud Identifier (OCID) of the Autonomous Database.
* **OciResourceAnchorName**: string (ReadOnly): The name of the OCI resource anchor.
* **OciUrl**: string (ReadOnly): The HTTPS link to the Autonomous Database in OCI.
* **OdbNetworkArn**: string (ReadOnly): The ARN of the ODB network.
* **OdbNetworkId**: string: The ID or ARN of the ODB network for the Autonomous Database.
* **OpenMode**: string: The open mode of the Autonomous Database.
* **OperationsInsightsStatus**: string (ReadOnly): The status of Operations Insights.
* **PeerDbIds**: string[] (ReadOnly): The IDs of the peer databases.
* **PercentProgress**: int (ReadOnly): The progress of the current operation, as a percentage.
* **PermissionLevel**: string: The permission level of the Autonomous Database.
* **PrivateEndpoint**: string (ReadOnly): The private endpoint of the Autonomous Database.
* **PrivateEndpointIp**: string: The private endpoint IP address for the Autonomous Database.
* **PrivateEndpointLabel**: string: The private endpoint label for the Autonomous Database.
* **RefreshableMode**: string (ReadOnly): The refresh mode of a refreshable clone, set through SourceConfiguration.CloneToRefreshable.
* **RefreshableStatus**: string (ReadOnly): The refresh status of a refreshable clone.
* **RemoteDisasterRecoveryConfiguration**: [DisasterRecoveryConfiguration](#disasterrecoveryconfiguration) (ReadOnly): The remote disaster recovery configuration.
* **ResourcePoolLeaderId**: string: The ID or ARN of the elastic resource pool leader.
* **ResourcePoolSummary**: [ResourcePoolSummary](#resourcepoolsummary): The elastic resource pool configuration, when this database is a resource pool leader.
* **Role**: string (ReadOnly): The Data Guard role of the Autonomous Database.
* **ScheduledOperations**: [ScheduledOperationDetails](#scheduledoperationdetails)[]: The scheduled start and stop times for the Autonomous Database.
* **ServiceConsoleUrl**: string (ReadOnly): The URL of the Service Console for the Autonomous Database.
* **Source**: string (WriteOnly): The source from which to create the Autonomous Database. NONE creates an empty database.
* **SourceConfiguration**: [SourceConfiguration](#sourceconfiguration) (WriteOnly): The configuration for the source specified by Source.
* **StandbyAllowlistedIps**: string[]: The client IP access control list for the standby database.
* **StandbyAllowlistedIpsSource**: string: The source of the standby access control list.
* **StandbyDb**: [DatabaseStandbySummary](#databasestandbysummary) (ReadOnly): Summary information about the standby database.
* **Status**: string (ReadOnly): The current status of the Autonomous Database.
* **StatusReason**: string (ReadOnly): Additional information about the current status.
* **Tags**: [Tag](#tag)[]: The list of resource tags applied to the Autonomous Database.
* **TotalBackupStorageSizeInGBs**: int (ReadOnly): The total backup storage used, in gigabytes.
* **UsedDataStorageSizeInGBs**: int (ReadOnly): The amount of storage used, in gigabytes.
* **UsedDataStorageSizeInTBs**: int (ReadOnly): The amount of storage used, in terabytes.

## AWS.ODB/CloudAutonomousVmClusterProperties
### Properties
* **AutonomousDataStoragePercentage**: int (ReadOnly): The percentage of data storage currently in use for Autonomous Databases in the Autonomous VM cluster.
* **AutonomousDataStorageSizeInTBs**: int: The data storage size allocated for Autonomous Databases in the Autonomous VM cluster, in TB.
* **AvailableAutonomousDataStorageSizeInTBs**: int (ReadOnly): The available data storage space for Autonomous Databases in the Autonomous VM cluster, in TB.
* **AvailableContainerDatabases**: int (ReadOnly): The number of Autonomous CDBs that you can create with the currently available storage.
* **AvailableCpus**: int (ReadOnly): The number of CPU cores available for allocation to Autonomous Databases.
* **CloudAutonomousVmClusterArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) for the Autonomous VM cluster.
* **CloudAutonomousVmClusterId**: string (ReadOnly): The unique identifier of the Autonomous VM cluster.
* **CloudExadataInfrastructureId**: string: The unique identifier of the Cloud Exadata Infrastructure containing this Autonomous VM cluster.
* **ComputeModel**: string (ReadOnly): The compute model of the Autonomous VM cluster: ECPU or OCPU.
* **CpuCoreCount**: int (ReadOnly): The total number of CPU cores in the Autonomous VM cluster.
* **CpuCoreCountPerNode**: int: The number of CPU cores enabled per node in the Autonomous VM cluster.
* **CpuPercentage**: int (ReadOnly): The percentage of total CPU cores currently in use in the Autonomous VM cluster.
* **DataStorageSizeInGBs**: int (ReadOnly): The total data storage allocated to the Autonomous VM cluster, in GB.
* **DataStorageSizeInTBs**: int (ReadOnly): The total data storage allocated to the Autonomous VM cluster, in TB.
* **DbNodeStorageSizeInGBs**: int (ReadOnly): The local node storage allocated to the Autonomous VM cluster, in gigabytes (GB).
* **DbServers**: string[]: The list of database servers associated with the Autonomous VM cluster.
* **Description**: string: The user-provided description of the Autonomous VM cluster.
* **DisplayName**: string: The display name of the Autonomous VM cluster.
* **Domain**: string (ReadOnly): The domain name for the Autonomous VM cluster.
* **ExadataStorageInTBsLowestScaledValue**: int (ReadOnly): The minimum value to which you can scale down the Exadata storage, in TB.
* **Hostname**: string (ReadOnly): The hostname for the Autonomous VM cluster.
* **IamRoles**: [IamRole](#iamrole)[]: The AWS Identity and Access Management (IAM) service roles associated with the Autonomous VM cluster.
* **IsMtlsEnabledVmCluster**: bool: Indicates whether mutual TLS (mTLS) authentication is enabled for the Autonomous VM cluster.
* **LicenseModel**: string: The Oracle license model that applies to the Autonomous VM cluster. Valid values are LICENSE_INCLUDED or BRING_YOUR_OWN_LICENSE.
* **MaintenanceWindow**: [MaintenanceWindow](#maintenancewindow): The scheduling details for the maintenance window. Patching and system updates take place during the maintenance window.
* **MaxAcdsLowestScaledValue**: int (ReadOnly): The minimum value to which you can scale down the maximum number of Autonomous CDBs.
* **MemoryPerOracleComputeUnitInGBs**: int: The amount of memory allocated per Oracle Compute Unit, in GB.
* **MemorySizeInGBs**: int (ReadOnly): The total amount of memory allocated to the Autonomous VM cluster, in gigabytes (GB).
* **NodeCount**: int (ReadOnly): The number of database server nodes in the Autonomous VM cluster.
* **NonProvisionableAutonomousContainerDatabases**: int (ReadOnly): The number of Autonomous CDBs that can't be provisioned because of resource constraints.
* **Ocid**: string (ReadOnly): The Oracle Cloud Identifier (OCID) of the Autonomous VM cluster.
* **OciResourceAnchorName**: string (ReadOnly): The name of the OCI resource anchor associated with this Autonomous VM cluster.
* **OciUrl**: string (ReadOnly): The URL for accessing the OCI console page for this Autonomous VM cluster.
* **OdbNetworkId**: string: The unique identifier of the ODB network associated with this Autonomous VM cluster.
* **ProvisionableAutonomousContainerDatabases**: int (ReadOnly): The number of Autonomous CDBs that can be provisioned in the Autonomous VM cluster.
* **ProvisionedAutonomousContainerDatabases**: int (ReadOnly): The number of Autonomous CDBs currently provisioned in the Autonomous VM cluster.
* **ProvisionedCpus**: int (ReadOnly): The number of CPU cores currently provisioned in the Autonomous VM cluster.
* **ReclaimableCpus**: int (ReadOnly): The number of CPU cores that can be reclaimed from terminated or scaled-down Autonomous Databases.
* **ReservedCpus**: int (ReadOnly): The number of CPU cores reserved for system operations and redundancy.
* **ScanListenerPortNonTls**: int: The SCAN listener port for non-TLS (TCP) protocol. The default is 1521.
* **ScanListenerPortTls**: int: The SCAN listener port for TLS (TCP) protocol. The default is 2484.
* **Shape**: string (ReadOnly): The shape of the Exadata infrastructure for the Autonomous VM cluster.
* **Tags**: [Tag](#tag)[]: The tags associated with the Autonomous VM cluster.
* **TimeZone**: string: The time zone of the Autonomous VM cluster.
* **TotalContainerDatabases**: int: The total number of Autonomous Container Databases that can be created with the allocated local storage.

## AWS.ODB/CloudExadataInfrastructureProperties
### Properties
* **ActivatedStorageCount**: int (ReadOnly): The number of storage servers requested for the Exadata infrastructure.
* **AdditionalStorageCount**: int (ReadOnly): The number of storage servers requested for the Exadata infrastructure.
* **AvailabilityZone**: string: The name of the Availability Zone (AZ) where the Exadata infrastructure is located.
* **AvailabilityZoneId**: string: The AZ ID of the AZ where the Exadata infrastructure is located.
* **AvailableStorageSizeInGBs**: int (ReadOnly): The amount of available storage, in gigabytes (GB), for the Exadata infrastructure.
* **CloudExadataInfrastructureArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) for the Exadata infrastructure.
* **CloudExadataInfrastructureId**: string (ReadOnly): The unique identifier for the Exadata infrastructure.
* **ComputeCount**: int: The number of database servers for the Exadata infrastructure.
* **ComputeModel**: string (ReadOnly): The OCI model compute model used when you create or clone an instance: ECPU or OCPU. An ECPU is an abstracted measure of compute resources. ECPUs are based on the number of cores elastically allocated from a pool of compute and storage servers. An OCPU is a legacy physical measure of compute resources. OCPUs are based on the physical core of a processor with hyper-threading enabled.
* **CpuCount**: int (ReadOnly): The total number of CPU cores that are allocated to the Exadata infrastructure.
* **CustomerContactsToSendToOCI**: [CustomerContact](#customercontact)[]: The email addresses of contacts to receive notification from Oracle about maintenance updates for the Exadata infrastructure.
* **DatabaseServerType**: string: The database server model type of the Exadata infrastructure. For the list of valid model names, use the ListDbSystemShapes operation.
* **DataStorageSizeInTBs**: int (ReadOnly): The size of the Exadata infrastructure's data disk group, in terabytes (TB).
* **DbNodeStorageSizeInGBs**: int (ReadOnly): The size of the Exadata infrastructure's local node storage, in gigabytes (GB).
* **DbServerIds**: string[] (ReadOnly): The list of database server identifiers for the Exadata infrastructure.
* **DbServerVersion**: string (ReadOnly): The software version of the database servers (dom0) in the Exadata infrastructure.
* **DisplayName**: string: The user-friendly name for the Exadata infrastructure.
* **MaintenanceWindow**: [MaintenanceWindow](#maintenancewindow): The scheduling details for the maintenance window. Patching and system updates take place during the maintenance window.
* **MaxCpuCount**: int (ReadOnly): The total number of CPU cores available on the Exadata infrastructure.
* **MaxDataStorageInTBs**: int (ReadOnly): The total amount of data disk group storage, in terabytes (TB), that's available on the Exadata infrastructure.
* **MaxDbNodeStorageSizeInGBs**: int (ReadOnly): The total amount of local node storage, in gigabytes (GB), that's available on the Exadata infrastructure.
* **MaxMemoryInGBs**: int (ReadOnly): The total amount of memory, in gigabytes (GB), that's available on the Exadata infrastructure.
* **MemorySizeInGBs**: int (ReadOnly): The amount of memory, in gigabytes (GB), that's allocated on the Exadata infrastructure.
* **Ocid**: string (ReadOnly): The OCID of the Exadata infrastructure.
* **OciResourceAnchorName**: string (ReadOnly): The name of the OCI resource anchor for the Exadata infrastructure.
* **OciUrl**: string (ReadOnly): The HTTPS link to the Exadata infrastructure in OCI.
* **Shape**: string: The model name of the Exadata infrastructure.
* **StorageCount**: int: The number of storage servers that are activated for the Exadata infrastructure.
* **StorageServerType**: string: The storage server model type of the Exadata infrastructure. For the list of valid model names, use the ListDbSystemShapes operation.
* **StorageServerVersion**: string (ReadOnly): The software version of the storage servers on the Exadata infrastructure.
* **Tags**: [Tag](#tag)[]: Tags to assign to the Exadata Infrastructure.
* **TotalStorageSizeInGBs**: int (ReadOnly): The total amount of storage, in gigabytes (GB), on the the Exadata infrastructure.

## AWS.ODB/CloudVmClusterProperties
### Properties
* **CloudExadataInfrastructureId**: string: The unique identifier of the Exadata infrastructure that this VM cluster belongs to.
* **CloudVmClusterArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the VM cluster.
* **CloudVmClusterId**: string (ReadOnly): The unique identifier of the VM cluster.
* **ClusterName**: string: The name of the Grid Infrastructure (GI) cluster.
* **ComputeModel**: string (ReadOnly): The OCI model compute model used when you create or clone an instance: ECPU or OCPU. An ECPU is an abstracted measure of compute resources. ECPUs are based on the number of cores elastically allocated from a pool of compute and storage servers. An OCPU is a legacy physical measure of compute resources. OCPUs are based on the physical core of a processor with hyper-threading enabled.
* **CpuCoreCount**: int: The number of CPU cores enabled on the VM cluster.
* **DataCollectionOptions**: [DataCollectionOptions](#datacollectionoptions): The set of diagnostic collection options enabled for the VM cluster.
* **DataStorageSizeInTBs**: int: The size of the data disk group, in terabytes (TB), that's allocated for the VM cluster.
* **DbNodes**: [DbNode](#dbnode)[]: The DB nodes that are implicitly created and managed as part of this VM Cluster.
* **DbNodeStorageSizeInGBs**: int: The amount of local node storage, in gigabytes (GB), that's allocated for the VM cluster.
* **DbServers**: string[]: The list of database servers for the VM cluster.
* **DiskRedundancy**: string (ReadOnly): The type of redundancy configured for the VM cluster. NORMAL is 2-way redundancy. HIGH is 3-way redundancy.
* **DisplayName**: string: The user-friendly name for the VM cluster.
* **Domain**: string (ReadOnly): The domain of the VM cluster.
* **GiVersion**: string: The software version of the Oracle Grid Infrastructure (GI) for the VM cluster.
* **Hostname**: string: The host name for the VM cluster.
* **IamRoles**: [IamRole](#iamrole)[]: The AWS Identity and Access Management (IAM) service roles associated with the VM cluster.
* **IsLocalBackupEnabled**: bool: Indicates whether database backups to local Exadata storage is enabled for the VM cluster.
* **IsSparseDiskgroupEnabled**: bool: Indicates whether the VM cluster is configured with a sparse disk group.
* **LicenseModel**: string: The Oracle license model applied to the VM cluster.
* **ListenerPort**: int (ReadOnly): The port number configured for the listener on the VM cluster.
* **MemorySizeInGBs**: int: The amount of memory, in gigabytes (GB), that's allocated for the VM cluster.
* **NodeCount**: int (ReadOnly): The number of nodes in the VM cluster.
* **Ocid**: string (ReadOnly): The OCID of the VM cluster.
* **OciResourceAnchorName**: string (ReadOnly): The name of the OCI resource anchor for the VM cluster.
* **OciUrl**: string (ReadOnly): The HTTPS link to the VM cluster in OCI.
* **OdbNetworkId**: string: The unique identifier of the ODB network for the VM cluster.
* **ScanDnsName**: string (ReadOnly): The FQDN of the DNS record for the Single Client Access Name (SCAN) IP addresses that are associated with the VM cluster.
* **ScanIpIds**: string[] (ReadOnly): The OCID of the SCAN IP addresses that are associated with the VM cluster.
* **ScanListenerPortTcp**: int (WriteOnly): Property description not available.
* **Shape**: string (ReadOnly): The hardware model name of the Exadata infrastructure that's running the VM cluster.
* **SshPublicKeys**: string[]: The public key portion of one or more key pairs used for SSH access to the VM cluster.
* **StorageSizeInGBs**: int (ReadOnly): The amount of local node storage, in gigabytes (GB), that's allocated to the VM cluster.
* **SystemVersion**: string: The operating system version of the image chosen for the VM cluster.
* **Tags**: [Tag](#tag)[]: Tags to assign to the Vm Cluster.
* **TimeZone**: string: The time zone of the VM cluster.
* **VipIds**: string[] (ReadOnly): The virtual IP (VIP) addresses that are associated with the VM cluster. Oracle's Cluster Ready Services (CRS) creates and maintains one VIP address for each node in the VM cluster to enable failover. If one node fails, the VIP is reassigned to another active node in the cluster.

## AWS.ODB/OdbNetworkProperties
### Properties
* **AvailabilityZone**: string: The AWS Availability Zone (AZ) where the ODB network is located.
* **AvailabilityZoneId**: string: The AZ ID of the AZ where the ODB network is located.
* **BackupSubnetCidr**: string: The CIDR range of the backup subnet in the ODB network.
* **ClientSubnetCidr**: string: The CIDR range of the client subnet in the ODB network.
* **CrossRegionS3RestoreSources**: string[] (WriteOnly): The cross-Region Amazon S3 restore sources for the ODB network.
* **CustomDomainName**: string: The domain name to use for the resources in the ODB network.
* **DefaultDnsPrefix**: string (WriteOnly): The DNS prefix to the default DNS domain name. The default DNS domain name is oraclevcn.com.
* **DeleteAssociatedResources**: bool (WriteOnly): Specifies whether to delete associated OCI networking resources along with the ODB network.
* **DisplayName**: string: The user-friendly name of the ODB network.
* **Ec2PlacementGroupIds**: string[] (ReadOnly): The list of EC2 placement group IDs associated with your ODB network.
* **KmsAccess**: string (WriteOnly): The AWS Key Management Service (KMS) access configuration for the ODB network.
* **KmsPolicyDocument**: string (WriteOnly): The AWS Key Management Service (KMS) policy document that defines permissions for key usage within the ODB network.
* **ManagedServices**: [ManagedServices](#managedservices) (ReadOnly)
* **OciNetworkAnchorId**: string (ReadOnly): The unique identifier of the OCI network anchor for the ODB network.
* **OciResourceAnchorName**: string (ReadOnly): The name of the OCI resource anchor that's associated with the ODB network.
* **OciVcnUrl**: string (ReadOnly): The URL for the VCN that's associated with the ODB network.
* **OdbNetworkArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the ODB network.
* **OdbNetworkId**: string (ReadOnly): The unique identifier of the ODB network.
* **S3Access**: string (WriteOnly): Specifies the configuration for Amazon S3 access from the ODB network.
* **S3PolicyDocument**: string (WriteOnly): Specifies the endpoint policy for Amazon S3 access from the ODB network.
* **StsAccess**: string (WriteOnly): The AWS Security Token Service (STS) access configuration for the ODB network.
* **StsPolicyDocument**: string (WriteOnly): The AWS Security Token Service (STS) policy document that defines permissions for token service usage within the ODB network.
* **Tags**: [Tag](#tag)[]: Tags to assign to the Odb Network.
* **ZeroEtlAccess**: string (WriteOnly): Specifies the configuration for Zero-ETL access from the ODB network.

## AWS.ODB/OdbPeeringConnectionProperties
### Properties
* **AdditionalPeerNetworkCidrs**: string[] (WriteOnly): The additional CIDR blocks for the ODB peering connection.
* **DisplayName**: string: The name of the ODB peering connection.
* **OdbNetworkArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the ODB network.
* **OdbNetworkId**: string (WriteOnly): The unique identifier of the ODB network.
* **OdbPeeringConnectionArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the ODB peering connection.
* **OdbPeeringConnectionId**: string (ReadOnly): The unique identifier of the ODB peering connection.
* **PeerNetworkArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the peer network.
* **PeerNetworkCidrs**: string[] (ReadOnly): The CIDR blocks for the ODB peering connection.
* **PeerNetworkId**: string (WriteOnly): The unique identifier of the peer network.
* **PeerNetworkRouteTableIds**: string[] (WriteOnly): The unique identifier of the VPC route table for which a route to the ODB network is automatically created during peering connection establishment.
* **Tags**: [Tag](#tag)[]: Tags to assign to the Odb peering connection.

## AwsEncryptionKeyConfiguration
### Properties
* **ExternalIdType**: string: The type of external ID used for the role assumption.
* **IamRoleArn**: string: The ARN of the IAM role that grants access to the AWS KMS key.
* **KmsKeyId**: string: The ID or ARN of the AWS KMS key.

## CloneToRefreshableConfiguration
### Properties
* **AutoRefreshFrequencyInSeconds**: int: The frequency of automatic refresh, in seconds.
* **AutoRefreshPointLagInSeconds**: int: The maximum lag for automatic refresh, in seconds.
* **CloneType**: string: The type of clone to create.
* **OpenMode**: string: The open mode of the clone.
* **RefreshableMode**: string: The refresh mode of the clone.
* **SourceAutonomousDatabaseId**: string (Required): The ID or ARN of the source Autonomous Database.
* **TimeOfAutoRefreshStart**: string: The time at which automatic refresh starts.

## CrossRegionDataGuardConfiguration
### Properties
* **SourceAutonomousDatabaseArn**: string (Required): The ARN of the source Autonomous Database.

## CrossRegionDisasterRecoveryConfiguration
### Properties
* **IsReplicateAutomaticBackups**: bool: Indicates whether automatic backups are replicated to the peer.
* **RemoteDisasterRecoveryType**: string (Required): The type of disaster recovery.
* **SourceAutonomousDatabaseArn**: string (Required): The ARN of the source Autonomous Database.

## CrossRegionS3RestoreSourcesAccess
### Properties
* **Ipv4Addresses**: string[]: The IPv4 addresses allowed for cross-Region Amazon S3 restore access.
* **Region**: string: The AWS-Region for cross-Region Amazon S3 restore access.
* **Status**: string: The current status of the cross-Region Amazon S3 restore access configuration.

## CustomerContact
### Properties
* **Email**: string: The email address of the contact.

## CustomerContact
### Properties
* **Email**: string: The email address of the contact.

## DatabaseCloneConfiguration
### Properties
* **CloneType**: string (Required): The type of clone to create.
* **SourceAutonomousDatabaseId**: string (Required): The ID or ARN of the source Autonomous Database to clone from.

## DatabaseStandbySummary
### Properties
* **LagTimeInSeconds**: int: The lag time, in seconds.
* **Status**: string: The current status of the standby database.
* **StatusReason**: string: Additional information about the status.

## DatabaseTool
### Properties
* **ComputeCount**: int: The compute count for the tool.
* **IsEnabled**: bool: Indicates whether the tool is enabled.
* **MaxIdleTimeInMinutes**: int: The maximum idle time, in minutes.
* **Name**: string: The name of the database tool.

## DataCollectionOptions
### Properties
* **IsDiagnosticsEventsEnabled**: bool: Indicates whether diagnostic collection is enabled for the VM cluster.
* **IsHealthMonitoringEnabled**: bool: Indicates whether health monitoring is enabled for the VM cluster.
* **IsIncidentLogsEnabled**: bool: Indicates whether incident logs are enabled for the cloud VM cluster.

## DbNode
### Properties
* **BackupIpId**: string (ReadOnly): The Oracle Cloud ID (OCID) of the backup IP address that's associated with the DB node.
* **BackupVnic2Id**: string (ReadOnly): The OCID of the second backup virtual network interface card (VNIC) for the DB node.
* **CpuCoreCount**: int (ReadOnly): The number of CPU cores enabled on the DB node.
* **DbNodeArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the DB node.
* **DbNodeId**: string (ReadOnly): The unique identifier of the DB node.
* **DbNodeStorageSizeInGBs**: int (ReadOnly): The amount of local node storage, in gigabytes (GB), that's allocated on the DB node.
* **DbServerId**: string (Required): The unique identifier of the database server that's associated with the DB node.
* **DbSystemId**: string (ReadOnly): The OCID of the DB system.
* **HostIpId**: string (ReadOnly): The OCID of the host IP address that's associated with the DB node.
* **Hostname**: string (ReadOnly): The host name for the DB node.
* **MemorySizeInGBs**: int (ReadOnly): The amount of memory, in gigabytes (GB), that allocated on the DB node.
* **Ocid**: string (ReadOnly): The OCID of the DB node.
* **Status**: string (ReadOnly): The current status of the DB node.
* **Tags**: [Tag](#tag)[]
* **Vnic2Id**: string (ReadOnly): The OCID of the second VNIC.
* **VnicId**: string (ReadOnly): The OCID of the VNIC.

## DisasterRecoveryConfiguration
### Properties
* **DisasterRecoveryType**: string: The type of disaster recovery.
* **IsReplicateAutomaticBackups**: bool: Indicates whether automatic backups are replicated.
* **IsSnapshotStandby**: bool: Indicates whether the standby is a snapshot standby.

## EncryptionKeyConfiguration
### Properties
* **AwsEncryptionKey**: [AwsEncryptionKeyConfiguration](#awsencryptionkeyconfiguration): The AWS KMS encryption key configuration.

## IamRole
### Properties
* **AwsIntegration**: string: The AWS integration configuration settings for the AWS Identity and Access Management (IAM) service role.
* **IamRoleArn**: string: The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) service role.
* **Status**: string (ReadOnly): The current status of the AWS Identity and Access Management (IAM) service role.

## IamRole
### Properties
* **AwsIntegration**: string: The AWS integration configuration settings for the AWS Identity and Access Management (IAM) service role.
* **IamRoleArn**: string: The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) service role.
* **Status**: string (ReadOnly): The current status of the AWS Identity and Access Management (IAM) service role.

## LongTermBackupSchedule
### Properties
* **IsDisabled**: bool: Indicates whether the long-term backup schedule is disabled.
* **RepeatCadence**: string: The repeat cadence of the long-term backup schedule.
* **RetentionPeriodInDays**: int: The retention period, in days, for long-term backups.
* **TimeOfBackup**: string: The time of the backup.

## MaintenanceWindow
### Properties
* **DaysOfWeek**: string[]: The days of the week when maintenance can be performed.
* **HoursOfDay**: int[]: The hours of the day when maintenance can be performed.
* **LeadTimeInWeeks**: int: The lead time in weeks before the maintenance window.
* **Months**: string[]: The months when maintenance can be performed.
* **Preference**: string: The preference for the maintenance window scheduling.
* **WeeksOfMonth**: int[]: The weeks of the month when maintenance can be performed.

## MaintenanceWindow
### Properties
* **CustomActionTimeoutInMins**: int: The timeout duration for custom actions in minutes.
* **DaysOfWeek**: string[]: The days of the week when maintenance can be performed.
* **HoursOfDay**: int[]: The hours of the day when maintenance can be performed.
* **IsCustomActionTimeoutEnabled**: bool: Indicates whether custom action timeout is enabled.
* **LeadTimeInWeeks**: int: The lead time in weeks before the maintenance window.
* **Months**: string[]: The months when maintenance can be performed.
* **PatchingMode**: string: The patching mode for the maintenance window.
* **Preference**: string: The preference for the maintenance window scheduling.
* **WeeksOfMonth**: int[]: The weeks of the month when maintenance can be performed.

## ManagedServices
### Properties
* **CrossRegionS3RestoreSourcesAccess**: [CrossRegionS3RestoreSourcesAccess](#crossregions3restoresourcesaccess)[]: The access configuration for the cross-Region Amazon S3 database restore source.
* **KmsAccess**: [OdbNetwork_KmsAccess](#odbnetworkkmsaccess): The AWS Key Management Service (KMS) access configuration.
* **ManagedS3BackupAccess**: [OdbNetwork_ManagedS3BackupAccess](#odbnetworkmanageds3backupaccess): The managed Amazon S3 backup access configuration.
* **ManagedServicesIpv4Cidrs**: string[]: The IPv4 CIDR blocks for the managed services.
* **ResourceGatewayArn**: string: The Amazon Resource Name (ARN) of the resource gateway.
* **S3Access**: [OdbNetwork_S3Access](#odbnetworks3access): The Amazon S3 access configuration.
* **ServiceNetworkArn**: string: The Amazon Resource Name (ARN) of the service network.
* **ServiceNetworkEndpoint**: [OdbNetwork_ServiceNetworkEndpoint](#odbnetworkservicenetworkendpoint): The service network endpoint configuration.
* **StsAccess**: [OdbNetwork_StsAccess](#odbnetworkstsaccess): The AWS Security Token Service (STS) access configuration.
* **ZeroEtlAccess**: [OdbNetwork_ZeroEtlAccess](#odbnetworkzeroetlaccess): The Zero-ETL access configuration.

## OdbNetwork_KmsAccess
### Properties
* **DomainName**: string: The domain name for the AWS KMS access.
* **Ipv4Addresses**: string[]: The IPv4 addresses for the AWS KMS access.
* **KmsPolicyDocument**: string: The endpoint policy for the AWS KMS access.
* **Status**: string: The status of the AWS KMS access.

## OdbNetwork_ManagedS3BackupAccess
### Properties
* **Ipv4Addresses**: string[]: The IPv4 addresses for the managed Amazon S3 backup access.
* **Status**: string: The status of the managed Amazon S3 backup access.

## OdbNetwork_S3Access
### Properties
* **DomainName**: string: The domain name for the Amazon S3 access.
* **Ipv4Addresses**: string[]: The IPv4 addresses for the Amazon S3 access.
* **S3PolicyDocument**: string: The endpoint policy for the Amazon S3 access.
* **Status**: string: The status of the Amazon S3 access.

## OdbNetwork_ServiceNetworkEndpoint
### Properties
* **VpcEndpointId**: string: The identifier of the VPC endpoint.
* **VpcEndpointType**: string: The type of the VPC endpoint.

## OdbNetwork_StsAccess
### Properties
* **DomainName**: string: The domain name for the AWS STS access.
* **Ipv4Addresses**: string[]: The IPv4 addresses for the AWS STS access.
* **Status**: string: The status of the AWS STS access.
* **StsPolicyDocument**: string: The endpoint policy for the AWS STS access.

## OdbNetwork_ZeroEtlAccess
### Properties
* **Cidr**: string: The CIDR block for the Zero-ETL access.
* **Status**: string: The status of the Zero-ETL access.

## PointInTimeRestoreConfiguration
### Properties
* **CloneTableSpaceList**: int[]: The list of tablespace numbers to clone.
* **CloneType**: string (Required): The type of clone to create.
* **SourceAutonomousDatabaseId**: string (Required): The ID or ARN of the source Autonomous Database.
* **Timestamp**: string: The point in time to which the Autonomous Database is restored.
* **UseLatestAvailableBackupTimestamp**: bool: Indicates whether to restore to the latest available backup timestamp.

## ResourcePoolSummary
### Properties
* **IsDisabled**: bool: Indicates whether the resource pool is disabled.
* **PoolSize**: int: The size of the resource pool.

## RestoreFromBackupConfiguration
### Properties
* **AutonomousDatabaseBackupId**: string (Required): The ID or ARN of the Autonomous Database backup to restore from.
* **CloneTableSpaceList**: int[]: The list of tablespace numbers to clone.
* **CloneType**: string (Required): The type of clone to create.

## ScheduledOperationDetails
### Properties
* **DayOfWeek**: string (Required): The day of the week for the scheduled operation.
* **ScheduledStartTime**: string: The scheduled start time, in hh:mm format.
* **ScheduledStopTime**: string: The scheduled stop time, in hh:mm format.

## SourceConfiguration
### Properties
* **CloneToRefreshable**: [CloneToRefreshableConfiguration](#clonetorefreshableconfiguration): Configuration for creating a refreshable clone.
* **CrossRegionDataGuard**: [CrossRegionDataGuardConfiguration](#crossregiondataguardconfiguration): Configuration for creating a cross-Region Autonomous Data Guard standby.
* **CrossRegionDisasterRecovery**: [CrossRegionDisasterRecoveryConfiguration](#crossregiondisasterrecoveryconfiguration): Configuration for creating a cross-Region disaster recovery peer.
* **DatabaseClone**: [DatabaseCloneConfiguration](#databasecloneconfiguration): Configuration for cloning an existing Autonomous Database.
* **PointInTimeRestore**: [PointInTimeRestoreConfiguration](#pointintimerestoreconfiguration): Configuration for creating an Autonomous Database from a point in time.
* **RestoreFromBackup**: [RestoreFromBackupConfiguration](#restorefrombackupconfiguration): Configuration for creating an Autonomous Database from a backup.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and ".
* **Value**: string (Required): The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and ".
* **Value**: string (Required): The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and ".
* **Value**: string (Required): The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and ".
* **Value**: string (Required): The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and ".
* **Value**: string (Required): The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: Unicode letters, digits, whitespace, _, ., /, =, +, and -.

