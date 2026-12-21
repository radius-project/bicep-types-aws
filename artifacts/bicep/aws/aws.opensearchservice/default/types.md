# AWS.OpenSearchService @ default

## Resource AWS.OpenSearchService/Application@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/ApplicationProperties](#awsopensearchserviceapplicationproperties) (Required, Identifier): properties of the resource

## Resource AWS.OpenSearchService/Domain@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/DomainProperties](#awsopensearchservicedomainproperties) (Identifier): properties of the resource

## Resource AWS.OpenSearchService/OutboundConnection@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/OutboundConnectionProperties](#awsopensearchserviceoutboundconnectionproperties) (Required, Identifier): properties of the resource

## Resource AWS.OpenSearchService/Package@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/PackageProperties](#awsopensearchservicepackageproperties) (Required, Identifier): properties of the resource

## Resource AWS.OpenSearchService/PackageAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/PackageAssociationProperties](#awsopensearchservicepackageassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.OpenSearchService/ReplicationPeer@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/ReplicationPeerProperties](#awsopensearchservicereplicationpeerproperties) (Required, Identifier): properties of the resource

## Resource AWS.OpenSearchService/VpcEndpoint@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/VpcEndpointProperties](#awsopensearchservicevpcendpointproperties) (Required, Identifier): properties of the resource

## Resource AWS.OpenSearchService/VpcEndpointAccess@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.OpenSearchService/VpcEndpointAccessProperties](#awsopensearchservicevpcendpointaccessproperties) (Required, Identifier): properties of the resource

## AdvancedSecurityOptionsInput
### Properties
* **AnonymousAuthDisableDate**: string (ReadOnly)
* **AnonymousAuthEnabled**: bool
* **Enabled**: bool
* **IAMFederationOptions**: [IAMFederationOptions](#iamfederationoptions)
* **InternalUserDatabaseEnabled**: bool
* **JWTOptions**: [JWTOptions](#jwtoptions)
* **MasterUserOptions**: [MasterUserOptions](#masteruseroptions) (WriteOnly)
* **SAMLOptions**: [SAMLOptions](#samloptions)

## AIMLOptions
### Properties
* **S3VectorsEngine**: [S3VectorsEngine](#s3vectorsengine)
* **ServerlessVectorAcceleration**: [ServerlessVectorAcceleration](#serverlessvectoracceleration)

## AppConfig
### Properties
* **Key**: string (Required): The configuration key
* **Value**: string (Required): The configuration value.

## Application_IamIdentityCenterOptions
### Properties
* **Enabled**: bool: Whether IAM Identity Center is enabled.
* **IamIdentityCenterInstanceArn**: string: The ARN of the IAM Identity Center instance.
* **IamRoleForIdentityCenterApplicationArn**: string: The ARN of the IAM role for Identity Center application.

## AssociationConfiguration
### Properties
* **KeyStoreAccessOption**: [KeyStoreAccessOption](#keystoreaccessoption)

## AutomatedSnapshotPauseOptions
### Properties
* **Enabled**: bool (Required)
* **EndTime**: string
* **StartTime**: string

## AWS.OpenSearchService/ApplicationProperties
### Properties
* **AppConfigs**: [AppConfig](#appconfig)[]: List of application configurations.
* **Arn**: string (ReadOnly): Amazon Resource Name (ARN) format.
* **DataSources**: [DataSource](#datasource)[]: List of data sources.
* **Endpoint**: string: The endpoint for the application.
* **IamIdentityCenterOptions**: [Application_IamIdentityCenterOptions](#applicationiamidentitycenteroptions): Options for configuring IAM Identity Center
* **Id**: string (ReadOnly): The identifier of the application.
* **KmsKeyArn**: string (WriteOnly): The ARN of the KMS key used to encrypt the application.
* **Name**: string (Required, Identifier): The name of the application.
* **Tags**: [Tag](#tag)[]: An arbitrary set of tags (key-value pairs) for this application.

## AWS.OpenSearchService/DomainProperties
### Properties
* **AcceptedWarnings**: string[] (WriteOnly): Warning codes to accept for this domain configuration update. Accepting a warning lets the update proceed past a validation that would otherwise block it. This property applies only to the current update and is not persisted on the domain. You can find warning codes in the ValidationFailures returned by DescribeDomainChangeProgress or DescribeDryRunProgress.
* **AccessPolicies**: [Domain_AccessPolicies](#domainaccesspolicies)
* **AdvancedOptions**: [Domain_AdvancedOptions](#domainadvancedoptions)
* **AdvancedSecurityOptions**: [AdvancedSecurityOptionsInput](#advancedsecurityoptionsinput)
* **AIMLOptions**: [AIMLOptions](#aimloptions)
* **Arn**: string (ReadOnly)
* **AutomatedSnapshotPauseOptions**: [AutomatedSnapshotPauseOptions](#automatedsnapshotpauseoptions)
* **ClusterConfig**: [ClusterConfig](#clusterconfig)
* **CognitoOptions**: [CognitoOptions](#cognitooptions)
* **DeploymentStrategyOptions**: [DeploymentStrategyOptions](#deploymentstrategyoptions)
* **DomainArn**: string (ReadOnly)
* **DomainEndpoint**: string (ReadOnly)
* **DomainEndpointOptions**: [DomainEndpointOptions](#domainendpointoptions)
* **DomainEndpoints**: [Domain_DomainEndpoints](#domaindomainendpoints) (ReadOnly)
* **DomainEndpointV2**: string (ReadOnly)
* **DomainName**: string (Identifier)
* **EBSOptions**: [EBSOptions](#ebsoptions)
* **EncryptionAtRestOptions**: [EncryptionAtRestOptions](#encryptionatrestoptions)
* **EngineMode**: string: The engine mode of the domain. Determines whether the domain runs the standard (GENERAL) engine or the optimized multi-engine (OPTIMIZED) engine. This value cannot be changed after the domain is created.
* **EngineVersion**: string
* **Id**: string (ReadOnly)
* **IdentityCenterOptions**: [IdentityCenterOptions](#identitycenteroptions)
* **IPAddressType**: string
* **LogPublishingOptions**: [Domain_LogPublishingOptions](#domainlogpublishingoptions)
* **NodeToNodeEncryptionOptions**: [NodeToNodeEncryptionOptions](#nodetonodeencryptionoptions)
* **OffPeakWindowOptions**: [OffPeakWindowOptions](#offpeakwindowoptions)
* **ServiceSoftwareOptions**: [ServiceSoftwareOptions](#servicesoftwareoptions) (ReadOnly)
* **SkipShardMigrationWait**: bool
* **SnapshotOptions**: [SnapshotOptions](#snapshotoptions)
* **SoftwareUpdateOptions**: [SoftwareUpdateOptions](#softwareupdateoptions)
* **Tags**: [Tag](#tag)[]: An arbitrary set of tags (key-value pairs) for this Domain.
* **UseCase**: string: The primary use case of the domain. Determines the default configuration tuned for the workload. For GENERAL engine-mode domains, this value can be changed after creation. For OPTIMIZED engine-mode domains, this value cannot be changed after creation.
* **VPCOptions**: [VPCOptions](#vpcoptions)

## AWS.OpenSearchService/OutboundConnectionProperties
### Properties
* **ConnectionAlias**: string (Required): The name of the connection, which queries on the source domain use as the prefix of the destination domain's indexes.
* **ConnectionId**: string (ReadOnly, Identifier): The ID AWS assigns to the connection.
* **ConnectionMode**: string: How the source domain reaches the destination domain. AWS uses DIRECT when it is left out.
* **ConnectionProperties**: [ConnectionProperties](#connectionproperties)
* **ConnectionStatus**: [OutboundConnectionStatus](#outboundconnectionstatus) (ReadOnly)
* **LocalDomainInfo**: [DomainInformationContainer](#domaininformationcontainer) (Required): The source domain, in this account and Region.
* **RemoteDomainInfo**: [RemoteDomainInformationContainer](#remotedomaininformationcontainer) (Required): The destination domain.

## AWS.OpenSearchService/PackageAssociationProperties
### Properties
* **AssociationConfiguration**: [AssociationConfiguration](#associationconfiguration) (WriteOnly)
* **DomainName**: string (Required, Identifier): The name of the domain to associate the package with.
* **DomainPackageStatus**: string (ReadOnly): The status of the association.
* **PackageID**: string (Required, Identifier): The ID of the package, such as the PackageID of an AWS::OpenSearchService::Package.
* **PackageName**: string (ReadOnly): The name of the package.
* **PackageType**: string (ReadOnly): The type of the package.
* **PackageVersion**: string (ReadOnly): The version of the package the domain has.
* **PrerequisitePackageIDList**: string[] (WriteOnly): The IDs of packages that must be associated with the domain first, such as the plugin of a license or configuration package. AWS may not return them, so they are write-only.
* **ReferencePath**: string (ReadOnly): The path of the package on the domain's nodes, such as the synonyms_path of a dictionary.

## AWS.OpenSearchService/PackageProperties
### Properties
* **AvailablePackageVersion**: string (ReadOnly): The latest version of the package.
* **EngineVersion**: string: The engine version the plugin works with, such as OpenSearch_2.15. Only for a ZIP-PLUGIN package.
* **PackageConfiguration**: [PackageConfiguration](#packageconfiguration) (WriteOnly)
* **PackageDescription**: string: The description of the package.
* **PackageEncryptionOptions**: [PackageEncryptionOptions](#packageencryptionoptions) (WriteOnly)
* **PackageID**: string (ReadOnly, Identifier): The ID AWS assigns the package, which a PackageAssociation takes.
* **PackageName**: string (Required): The name of the package, unique in the account and Region.
* **PackageOwner**: string (ReadOnly): The owner of the package.
* **PackageSource**: [PackageSource](#packagesource) (Required, WriteOnly)
* **PackageStatus**: string (ReadOnly): The status of the package.
* **PackageType**: string (Required): The type of the package.
* **PackageVendingOptions**: [PackageVendingOptions](#packagevendingoptions) (WriteOnly)

## AWS.OpenSearchService/ReplicationPeerProperties
### Properties
* **DomainArn**: string (ReadOnly): The ARN of the domain being replicated.
* **DomainName**: string (Required, Identifier): The name of the domain to replicate, which becomes the primary. The domain must be in the same account and Region as the stack. After a switchover or failover this domain may no longer be the primary.
* **PeerDomainArn**: string (Required, Identifier): The ARN of the domain to replicate with, which becomes the secondary. The peer domain must be in the same account and can be in the same or another Region.
* **PeerRole**: string (ReadOnly): The replication role of the peer domain (PRIMARY or SECONDARY), as of the last time CloudFormation read the resource. Switchover and failover change it outside CloudFormation; call DescribeDomainReplication for the current role.
* **Role**: string (ReadOnly): The replication role of the domain (PRIMARY or SECONDARY), as of the last time CloudFormation read the resource. Switchover and failover change it outside CloudFormation; call DescribeDomainReplication for the current role.
* **Status**: string (ReadOnly): The state of the replication relationship, as of the last time CloudFormation read it.

## AWS.OpenSearchService/VpcEndpointAccessProperties
### Properties
* **Account**: string: The ID of the AWS account to give access to.
* **DomainName**: string (Required, Identifier): The name of the domain to give access to.
* **Principal**: string (ReadOnly, Identifier): The account ID or the service principal that has access: Account or Service.
* **PrincipalType**: string (ReadOnly): The type of the principal.
* **Service**: string: The service principal to give access to.
* **ServiceOptions**: [ServiceOptions](#serviceoptions)

## AWS.OpenSearchService/VpcEndpointProperties
### Properties
* **DomainArn**: string (Required): The ARN of the OpenSearch Service domain the endpoint connects to. It must be a VPC domain in the same Region.
* **Endpoint**: string (ReadOnly): The endpoint's DNS name, which AWS sets once the endpoint is active.
* **Status**: string (ReadOnly): The status of the endpoint.
* **VpcEndpointId**: string (ReadOnly, Identifier): The ID AWS assigns to the endpoint, such as aos-0123456789abcdef.
* **VpcEndpointOwner**: string (ReadOnly): The account that created the endpoint.
* **VpcOptions**: [VpcOptions](#vpcoptions) (Required)

## AWSDomainInformation
### Properties
* **DomainName**: string (Required): The name of the domain.
* **OwnerId**: string: The ID of the AWS account that owns the domain.
* **Region**: string: The Region of the domain.

## ClusterConfig
### Properties
* **ColdStorageOptions**: [ColdStorageOptions](#coldstorageoptions)
* **DedicatedMasterCount**: int
* **DedicatedMasterEnabled**: bool
* **DedicatedMasterType**: string
* **InstanceCount**: int
* **InstanceType**: string
* **MultiAZWithStandbyEnabled**: bool
* **NodeOptions**: [NodeOption](#nodeoption)[]
* **WarmCount**: int
* **WarmEnabled**: bool
* **WarmType**: string
* **ZoneAwarenessConfig**: [ZoneAwarenessConfig](#zoneawarenessconfig)
* **ZoneAwarenessEnabled**: bool

## CognitoOptions
### Properties
* **Enabled**: bool
* **IdentityPoolId**: string
* **RoleArn**: string
* **UserPoolId**: string

## ColdStorageOptions
### Properties
* **Enabled**: bool

## ConnectionProperties
### Properties
* **CrossClusterSearch**: [CrossClusterSearchConnectionProperties](#crossclustersearchconnectionproperties)
* **Endpoint**: string (WriteOnly): The endpoint of the destination domain, for the VPC_ENDPOINT connection mode.

## CrossClusterSearchConnectionProperties
### Properties
* **SkipUnavailable**: string: Whether a cross-cluster query returns partial results when the destination domain is unavailable. AWS uses ENABLED when it is left out.

## DataSource
### Properties
* **DataSourceArn**: string (Required): The ARN of the data source.
* **DataSourceDescription**: string: Description of the data source.

## DeploymentStrategyOptions
### Properties
* **DeploymentStrategy**: string

## Domain_AccessPolicies
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Domain_AdvancedOptions
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Domain_DomainEndpoints
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Domain_LogPublishingOptions
### Properties
### Additional Properties
* **Additional Properties Type**: [LogPublishingOption](#logpublishingoption)

## DomainEndpointOptions
### Properties
* **CustomEndpoint**: string
* **CustomEndpointCertificateArn**: string
* **CustomEndpointEnabled**: bool
* **EnforceHTTPS**: bool
* **TLSSecurityPolicy**: string

## DomainInformationContainer
### Properties
* **AWSDomainInformation**: [AWSDomainInformation](#awsdomaininformation) (Required)

## EBSOptions
### Properties
* **EBSEnabled**: bool
* **Iops**: int
* **Throughput**: int
* **VolumeSize**: int
* **VolumeType**: string

## EncryptionAtRestOptions
### Properties
* **Enabled**: bool
* **EncryptionMode**: string: The type of encryption at rest applied to the domain's data. Valid values are DISK and NATIVE. DISK is the default and uses volume-level encryption. NATIVE uses engine-native, index-level encryption and requires encryption at rest to be enabled and OpenSearch version 3.3 or later. After the mode is set to NATIVE, it can't be changed back to DISK.
* **KmsKeyId**: string

## IAMFederationOptions
### Properties
* **Enabled**: bool
* **RolesKey**: string
* **SubjectKey**: string

## IdentityCenterOptions
### Properties
* **EnabledAPIAccess**: bool: Whether Identity Center is enabled.
* **IdentityCenterApplicationARN**: string (ReadOnly): The ARN of the Identity Center application.
* **IdentityCenterInstanceARN**: string: The ARN of the Identity Center instance.
* **IdentityStoreId**: string (ReadOnly): The IdentityStoreId for Identity Center options.
* **RolesKey**: string: The roles key for Identity Center options.
* **SubjectKey**: string: The subject key for Identity Center options.

## Idp
### Properties
* **EntityId**: string (Required)
* **MetadataContent**: string (Required)

## JWTOptions
### Properties
* **Enabled**: bool
* **PublicKey**: string (WriteOnly)
* **RolesKey**: string
* **SubjectKey**: string

## KeyStoreAccessOption
### Properties
* **KeyAccessRoleArn**: string: The IAM role that accesses the key store key.
* **KeyStoreAccessEnabled**: bool (Required): Whether the package can access the key store.

## LogPublishingOption
### Properties
* **CloudWatchLogsLogGroupArn**: string
* **Enabled**: bool

## MasterUserOptions
### Properties
* **MasterUserARN**: string
* **MasterUserName**: string
* **MasterUserPassword**: string

## NodeConfig
### Properties
* **Count**: int
* **Enabled**: bool
* **Type**: string

## NodeOption
### Properties
* **NodeConfig**: [NodeConfig](#nodeconfig)
* **NodeType**: string

## NodeToNodeEncryptionOptions
### Properties
* **Enabled**: bool

## OffPeakWindow
### Properties
* **WindowStartTime**: [WindowStartTime](#windowstarttime)

## OffPeakWindowOptions
### Properties
* **Enabled**: bool
* **OffPeakWindow**: [OffPeakWindow](#offpeakwindow)

## OutboundConnectionStatus
### Properties
* **Message**: string: More about the status.
* **StatusCode**: string: The status of the connection.

## PackageConfiguration
### Properties
* **ConfigurationRequirement**: string (Required): Whether the plugin needs a configuration package.
* **LicenseFilepath**: string: The relative path of the plugin's license file, without '..'.
* **LicenseRequirement**: string (Required): Whether the plugin needs a license package.
* **RequiresRestartForConfigurationUpdate**: bool: Whether a change of the plugin's configuration needs a blue/green deployment of the domain.

## PackageEncryptionOptions
### Properties
* **EncryptionEnabled**: bool (Required): Whether the package is encrypted with KmsKeyIdentifier.
* **KmsKeyIdentifier**: string: The KMS key that encrypts the package.

## PackageSource
### Properties
* **S3BucketName**: string (Required): The name of the S3 bucket that holds the package.
* **S3Key**: string (Required): The key of the package's S3 object.

## PackageVendingOptions
### Properties
* **VendingEnabled**: bool (Required): Whether the package can be shared with other accounts.

## RemoteAWSDomainInformation
### Properties
* **DomainName**: string (Required): The name of the domain.
* **OwnerId**: string (Required): The ID of the AWS account that owns the domain.
* **Region**: string: The Region of the domain. AWS uses the source domain's when it is left out.

## RemoteDomainInformationContainer
### Properties
* **AWSDomainInformation**: [RemoteAWSDomainInformation](#remoteawsdomaininformation) (Required)

## S3VectorsEngine
### Properties
* **Enabled**: bool (Required): Whether to enable S3 vectors engine.

## SAMLOptions
### Properties
* **Enabled**: bool
* **Idp**: [Idp](#idp)
* **MasterBackendRole**: string (WriteOnly)
* **MasterUserName**: string (WriteOnly)
* **RolesKey**: string
* **SessionTimeoutMinutes**: int
* **SubjectKey**: string

## ServerlessVectorAcceleration
### Properties
* **Enabled**: bool: Whether to enable serverless vector acceleration.

## ServiceOptions
### Properties
* **SupportedRegions**: string[]: The Regions the service can reach the domain from.

## ServiceSoftwareOptions
### Properties
* **AutomatedUpdateDate**: string
* **Cancellable**: bool
* **CurrentVersion**: string
* **Description**: string
* **NewVersion**: string
* **OptionalDeployment**: bool
* **UpdateAvailable**: bool
* **UpdateStatus**: string

## SnapshotOptions
### Properties
* **AutomatedSnapshotStartHour**: int

## SoftwareUpdateOptions
### Properties
* **AutoSoftwareUpdateEnabled**: bool
* **UseLatestServiceSoftwareForBlueGreen**: bool

## Tag
### Properties
* **Key**: string (Required): The key in the key-value pair
* **Value**: string (Required): The value in the key-value pair

## Tag
### Properties
* **Key**: string (Required): The value of the tag.
* **Value**: string (Required): The key of the tag.

## VPCOptions
### Properties
* **EgressEnabled**: bool: Controls whether egress traffic from the domain is routed through the customer VPC.
* **SecurityGroupIds**: string[]
* **SubnetIds**: string[]

## VpcOptions
### Properties
* **AvailabilityZones**: string[] (ReadOnly): The Availability Zones of the subnets.
* **SecurityGroupIds**: string[]: The security groups of the endpoint's network interfaces. When left out, AWS uses the VPC's default security group.
* **SubnetIds**: string[]: The subnets to put the endpoint's network interfaces in. They must be in one VPC.
* **VPCId**: string (ReadOnly): The VPC of the subnets.

## WindowStartTime
### Properties
* **Hours**: int (Required)
* **Minutes**: int (Required)

## ZoneAwarenessConfig
### Properties
* **AvailabilityZoneCount**: int

