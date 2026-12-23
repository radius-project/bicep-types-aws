# AWS.GuardDuty @ default

## Resource AWS.GuardDuty/CustomDetectionRuleAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/CustomDetectionRuleAssociationProperties](#awsguarddutycustomdetectionruleassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/Detector@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/DetectorProperties](#awsguarddutydetectorproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/Filter@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/FilterProperties](#awsguarddutyfilterproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/IPSet@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/IPSetProperties](#awsguarddutyipsetproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/MalwareProtectionPlan@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/MalwareProtectionPlanProperties](#awsguarddutymalwareprotectionplanproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/Master@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/MasterProperties](#awsguarddutymasterproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/Member@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/MemberProperties](#awsguarddutymemberproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/PublishingDestination@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/PublishingDestinationProperties](#awsguarddutypublishingdestinationproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/ThreatEntitySet@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/ThreatEntitySetProperties](#awsguarddutythreatentitysetproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/ThreatIntelSet@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/ThreatIntelSetProperties](#awsguarddutythreatintelsetproperties) (Required, Identifier): properties of the resource

## Resource AWS.GuardDuty/TrustedEntitySet@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.GuardDuty/TrustedEntitySetProperties](#awsguarddutytrustedentitysetproperties) (Required, Identifier): properties of the resource

## AWS.GuardDuty/CustomDetectionRuleAssociationProperties
### Properties
* **AccountId**: string (ReadOnly): The AWS account ID the association applies to.
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the association.
* **AssociationId**: string (ReadOnly, Identifier): The service-generated unique identifier of the association.
* **CreatedAt**: string (ReadOnly): The time the association was created.
* **Mode**: string (Required): Whether the rule runs in LIVE mode (generates findings) or DRY_RUN mode (evaluates without generating findings).
* **RuleId**: string (Required, Identifier): The catalog identifier of the custom detection rule to associate.
* **Tags**: [TagItem](#tagitem)[]: The tags applied to the association.
* **UpdatedAt**: string (ReadOnly): The time the association was last updated.

## AWS.GuardDuty/DetectorProperties
### Properties
* **DataSources**: [CFNDataSourceConfigurations](#cfndatasourceconfigurations)
* **Enable**: bool (Required)
* **Features**: [CFNFeatureConfiguration](#cfnfeatureconfiguration)[]
* **FindingPublishingFrequency**: string
* **Id**: string (ReadOnly, Identifier)
* **Tags**: [TagItem](#tagitem)[]

## AWS.GuardDuty/FilterProperties
### Properties
* **Action**: string
* **Description**: string
* **DetectorId**: string (Required, Identifier)
* **FindingCriteria**: [FindingCriteria](#findingcriteria) (Required)
* **Name**: string (Required, Identifier)
* **Rank**: int
* **Tags**: [TagItem](#tagitem)[]

## AWS.GuardDuty/IPSetProperties
### Properties
* **Activate**: bool (WriteOnly)
* **DetectorId**: string (Identifier)
* **ExpectedBucketOwner**: string
* **Format**: string (Required)
* **Id**: string (ReadOnly, Identifier)
* **Location**: string (Required)
* **Name**: string
* **Tags**: [TagItem](#tagitem)[]

## AWS.GuardDuty/MalwareProtectionPlanProperties
### Properties
* **Actions**: [CFNActions](#cfnactions): Specifies the action that is to be applied to the Malware Protection plan resource.
* **Arn**: string (ReadOnly): Amazon Resource Name (ARN) of the protected resource.
* **CreatedAt**: string (ReadOnly): The timestamp when the Malware Protection plan resource was created.
* **MalwareProtectionPlanId**: string (ReadOnly, Identifier): A unique identifier associated with Malware Protection plan resource.
* **ProtectedResource**: [CFNProtectedResource](#cfnprotectedresource) (Required): Information about the protected resource. Presently, S3Bucket is the only supported protected resource.
* **Role**: string (Required): IAM role that includes the permissions required to scan and (optionally) add tags to the associated protected resource.
* **Status**: string (ReadOnly): Status of the Malware Protection plan resource.
* **StatusReasons**: [CFNStatusReasons](#cfnstatusreasons)[] (ReadOnly): Status details associated with the Malware Protection plan resource status.
* **Tags**: [TagItem](#tagitem)[]: The tags to be added to the created Malware Protection plan resource. Each tag consists of a key and an optional value, both of which you need to specify.

## AWS.GuardDuty/MasterProperties
### Properties
* **DetectorId**: string (Required, Identifier): Unique ID of the detector of the GuardDuty member account.
* **InvitationId**: string: Value used to validate the administrator account to the member account.
* **MasterId**: string (Required, Identifier): ID of the account used as the administrator account.

## AWS.GuardDuty/MemberProperties
### Properties
* **DetectorId**: string (Identifier)
* **DisableEmailNotification**: bool (WriteOnly)
* **Email**: string (Required)
* **MemberId**: string (Identifier)
* **Message**: string (WriteOnly)
* **Status**: string

## AWS.GuardDuty/PublishingDestinationProperties
### Properties
* **DestinationProperties**: [PublishingDestination_CFNDestinationProperties](#publishingdestinationcfndestinationproperties) (Required)
* **DestinationType**: string (Required): The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.
* **DetectorId**: string (Required, Identifier): The ID of the GuardDuty detector associated with the publishing destination.
* **Id**: string (ReadOnly, Identifier): The ID of the publishing destination.
* **PublishingFailureStartTimestamp**: string (ReadOnly): The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.
* **Status**: string (ReadOnly): The status of the publishing destination.
* **Tags**: [TagItem](#tagitem)[]

## AWS.GuardDuty/ThreatEntitySetProperties
### Properties
* **Activate**: bool (WriteOnly)
* **CreatedAt**: string (ReadOnly)
* **DetectorId**: string (Identifier)
* **ErrorDetails**: string (ReadOnly)
* **ExpectedBucketOwner**: string
* **Format**: string (Required)
* **Id**: string (ReadOnly, Identifier)
* **Location**: string (Required)
* **Name**: string
* **Status**: string (ReadOnly)
* **Tags**: [TagItem](#tagitem)[]
* **UpdatedAt**: string (ReadOnly)

## AWS.GuardDuty/ThreatIntelSetProperties
### Properties
* **Activate**: bool (WriteOnly)
* **DetectorId**: string (Identifier)
* **ExpectedBucketOwner**: string
* **Format**: string (Required)
* **Id**: string (ReadOnly, Identifier)
* **Location**: string (Required)
* **Name**: string
* **Tags**: [TagItem](#tagitem)[]

## AWS.GuardDuty/TrustedEntitySetProperties
### Properties
* **Activate**: bool (WriteOnly)
* **CreatedAt**: string (ReadOnly)
* **DetectorId**: string (Identifier)
* **ErrorDetails**: string (ReadOnly)
* **ExpectedBucketOwner**: string
* **Format**: string (Required)
* **Id**: string (ReadOnly, Identifier)
* **Location**: string (Required)
* **Name**: string
* **Status**: string (ReadOnly)
* **Tags**: [TagItem](#tagitem)[]
* **UpdatedAt**: string (ReadOnly)

## CFNActions
### Properties
* **Tagging**: [CFNTagging](#cfntagging): Contains information about tagging status of the Malware Protection plan resource.

## CFNDataSourceConfigurations
### Properties
* **Kubernetes**: [CFNKubernetesConfiguration](#cfnkubernetesconfiguration)
* **MalwareProtection**: [CFNMalwareProtectionConfiguration](#cfnmalwareprotectionconfiguration)
* **S3Logs**: [CFNS3LogsConfiguration](#cfns3logsconfiguration)

## CFNFeatureAdditionalConfiguration
### Properties
* **Name**: string
* **Status**: string

## CFNFeatureConfiguration
### Properties
* **AdditionalConfiguration**: [CFNFeatureAdditionalConfiguration](#cfnfeatureadditionalconfiguration)[]
* **Name**: string (Required)
* **Status**: string (Required)

## CFNKubernetesAuditLogsConfiguration
### Properties
* **Enable**: bool (Required)

## CFNKubernetesConfiguration
### Properties
* **AuditLogs**: [CFNKubernetesAuditLogsConfiguration](#cfnkubernetesauditlogsconfiguration) (Required)

## CFNMalwareProtectionConfiguration
### Properties
* **ScanEc2InstanceWithFindings**: [CFNScanEc2InstanceWithFindingsConfiguration](#cfnscanec2instancewithfindingsconfiguration)

## CFNProtectedResource
### Properties
* **S3Bucket**: [MalwareProtectionPlan_S3Bucket](#malwareprotectionplans3bucket) (Required): Information about the protected S3 bucket resource.

## CFNS3LogsConfiguration
### Properties
* **Enable**: bool (Required)

## CFNScanEc2InstanceWithFindingsConfiguration
### Properties
* **EbsVolumes**: bool

## CFNStatusReasons
### Properties
* **Code**: string: The status code of the Malware Protection plan.
* **Message**: string: Issue message that specifies the reason.

## CFNTagging
### Properties
* **Status**: string: Indicates whether or not you chose GuardDuty to add a predefined tag to the scanned S3 object.

## Condition
### Properties
* **Eq**: string[]
* **Equals**: string[]
* **GreaterThan**: int
* **GreaterThanOrEqual**: int
* **Gt**: int
* **Gte**: int
* **LessThan**: int
* **LessThanOrEqual**: int
* **Lt**: int
* **Lte**: int
* **Matches**: string[]
* **Neq**: string[]
* **NotEquals**: string[]
* **NotMatches**: string[]

## Filter_Criterion
### Properties
### Additional Properties
* **Additional Properties Type**: [Condition](#condition)

## FindingCriteria
### Properties
* **Criterion**: [Filter_Criterion](#filtercriterion)

## MalwareProtectionPlan_S3Bucket
### Properties
* **BucketName**: string: Name of the S3 bucket.
* **ObjectPrefixes**: string[]: Information about the specified object prefixes. The S3 object will be scanned only if it belongs to any of the specified object prefixes.

## PublishingDestination_CFNDestinationProperties
### Properties
* **DestinationArn**: string: The ARN of the resource to publish to.
* **KmsKeyArn**: string: The ARN of the KMS key to use for encryption.

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TagItem
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

