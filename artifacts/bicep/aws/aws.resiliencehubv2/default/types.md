# AWS.ResilienceHubV2 @ default

## Resource AWS.ResilienceHubV2/Policy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/PolicyProperties](#awsresiliencehubv2policyproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResilienceHubV2/ScoringConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/ScoringConfigurationProperties](#awsresiliencehubv2scoringconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResilienceHubV2/Service@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/ServiceProperties](#awsresiliencehubv2serviceproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResilienceHubV2/ServiceFunction@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/ServiceFunctionProperties](#awsresiliencehubv2servicefunctionproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResilienceHubV2/System@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/SystemProperties](#awsresiliencehubv2systemproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResilienceHubV2/TestTemplate@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/TestTemplateProperties](#awsresiliencehubv2testtemplateproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResilienceHubV2/UserJourney@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResilienceHubV2/UserJourneyProperties](#awsresiliencehubv2userjourneyproperties) (Required, Identifier): properties of the resource

## Action
### Properties
* **ActionId**: string (Required): The AWS FIS action ID, for example aws:ec2:stop-instances.
* **ActionName**: string (Required): A name for the action, unique within the template.
* **Parameters**: [TestTemplate_Parameters](#testtemplateparameters): The AWS FIS action parameters.
* **StartAfter**: string[]: The names of the actions that must finish before this action starts.

## AssertionDefinition
### Properties
* **Text**: string (Required): The text of the assertion.

## AssociatedSystem
### Properties
* **SystemArn**: string (Required): The system ARN.
* **UserJourneyIds**: string[]: User journey IDs associated with this system.

## AvailabilitySlo
### Properties
* **Target**: int: Availability target percentage.

## AWS.ResilienceHubV2/PolicyProperties
### Properties
* **AssociatedServiceCount**: int (ReadOnly): The number of services associated with this policy.
* **AvailabilitySlo**: [AvailabilitySlo](#availabilityslo)
* **CreatedAt**: string (ReadOnly): The timestamp when the policy was created.
* **DataRecovery**: [DataRecoveryTargets](#datarecoverytargets)
* **Description**: string: The description of the policy.
* **KmsKeyId**: string (WriteOnly): The KMS key ID for encrypting policy data.
* **MultiAz**: [MultiAzTargets](#multiaztargets)
* **MultiRegion**: [MultiRegionTargets](#multiregiontargets)
* **Name**: string (Required): The name of the policy.
* **PolicyArn**: string (ReadOnly, Identifier): The ARN of the policy.
* **SharingEnabled**: bool: Whether the policy is enabled to be shared with other members of the Organization. Only applicable if the policy owner is a management account or delegated admin.
* **Tags**: [Tag](#tag)[]: Tags assigned to the policy.
* **UpdatedAt**: string (ReadOnly): The timestamp when the policy was last updated.

## AWS.ResilienceHubV2/ScoringConfigurationProperties
### Properties
* **AccountId**: string (ReadOnly, Identifier): The ID of the account the configuration belongs to.
* **Scope**: string: ACCOUNT applies to this account. ORG_STANDARD applies to every account of the Organization and can be set only by the management account or the delegated administrator. If you don't specify a scope, ACCOUNT is used.
* **ScoreThresholds**: [Thresholds](#thresholds) (Required): The minimum scores of the GOOD and FAIR bands.
* **Signals**: [Signals](#signals) (Required): The signals that make up the score.
* **Source**: string (ReadOnly): SELF if the account set the configuration, ORG if it is the standard another account of the Organization requires. An ORG configuration can't be created, updated or deleted from this account.
* **Status**: string (ReadOnly): Whether scoring is on. Always ENABLED while the resource exists: to turn scoring off, delete the resource.
* **UpdatedAt**: string (ReadOnly): The timestamp when the configuration was last updated.

## AWS.ResilienceHubV2/ServiceFunctionProperties
### Properties
* **CreatedAt**: string (ReadOnly): The timestamp when the service function was created.
* **Criticality**: string (Required): The criticality of the service function.
* **Description**: string: The description of the service function.
* **Name**: string (Required): The name of the service function.
* **ResourceCount**: int (ReadOnly): The number of resources associated with this function.
* **ServiceArn**: string (Required, Identifier): The ARN of the parent service.
* **ServiceFunctionId**: string (ReadOnly, Identifier): The server-generated service function ID.
* **Source**: string (ReadOnly): The source of the service function.
* **UpdatedAt**: string (ReadOnly): The timestamp when the service function was last updated.

## AWS.ResilienceHubV2/ServiceProperties
### Properties
* **Assertions**: [AssertionDefinition](#assertiondefinition)[]: Assertions associated with this service.
* **AssociatedSystems**: [AssociatedSystem](#associatedsystem)[]: Systems associated with this service.
* **CreatedAt**: string (ReadOnly): The timestamp when the service was created.
* **DependencyDiscovery**: string: Dependency discovery state.
* **Description**: string: The description of the service.
* **DevOpsAgentConfiguration**: [DevOpsAgentConfiguration](#devopsagentconfiguration)
* **EffectivePolicyValues**: [EffectivePolicyValues](#effectivepolicyvalues) (ReadOnly)
* **InputSources**: [InputSourceDefinition](#inputsourcedefinition)[]: Input sources for this service.
* **KmsKeyId**: string (WriteOnly): The KMS key ID for encrypting service data.
* **Name**: string (Required): The name of the service.
* **PermissionModel**: [PermissionModel](#permissionmodel)
* **PolicyArn**: string: The ARN of the resilience policy to associate.
* **Regions**: string[] (Required): AWS regions for the service.
* **ReportConfiguration**: [ServiceReportConfiguration](#servicereportconfiguration)
* **ServiceArn**: string (ReadOnly, Identifier): The ARN of the service.
* **Tags**: [Tag](#tag)[]: Tags assigned to the service.
* **UpdatedAt**: string (ReadOnly): The timestamp when the service was last updated.

## AWS.ResilienceHubV2/SystemProperties
### Properties
* **CreatedAt**: string (ReadOnly): The timestamp when the system was created.
* **Description**: string: The description of the system.
* **KmsKeyId**: string (WriteOnly): The KMS key ID for encrypting system data.
* **Name**: string (Required): The name of the system.
* **SharingEnabled**: bool: Whether the system is enabled to be shared with other members of the Organization. Only applicable if the system owner is a management account or delegated admin.
* **SystemArn**: string (ReadOnly, Identifier): The ARN of the system.
* **SystemId**: string (ReadOnly): The system ID.
* **Tags**: [Tag](#tag)[]: Tags assigned to the system.
* **UpdatedAt**: string (ReadOnly): The timestamp when the system was last updated.

## AWS.ResilienceHubV2/TestTemplateProperties
### Properties
* **Actions**: [Action](#action)[] (Required): The fault injection actions the template runs.
* **CreatedAt**: string (ReadOnly): The timestamp when the test template was created.
* **Description**: string: The description of the test template.
* **EvaluationCriteria**: string (Required): How a test run created from the template is evaluated.
* **Name**: string (Required): The name of the test template. It must be unique in the account.
* **SharingEnabled**: bool: Whether the template is shared with the accounts of the organization. Only the management account or the delegated administrator can enable sharing.
* **Tags**: [Tag](#tag)[]: Tags assigned to the test template.
* **TestBoundary**: string (Required): The boundary of the tests created from the template.
* **TestTemplateArn**: string (ReadOnly, Identifier): The ARN of the test template.
* **Version**: string (ReadOnly): The number of the template's latest version.
* **VersionDescription**: string: A note on the template's latest version. It can't be set when the template is created, because version 1 has no note. Setting or changing it in a stack update creates a new version.

## AWS.ResilienceHubV2/UserJourneyProperties
### Properties
* **CreatedAt**: string (ReadOnly): The timestamp when the user journey was created.
* **Description**: string: The description of the user journey.
* **Name**: string (Required): The name of the user journey.
* **PolicyArn**: string: The ARN of the resilience policy to associate with this user journey.
* **SystemIdentifier**: string (Required, Identifier): The system ARN or system ID that owns this user journey.
* **UpdatedAt**: string (ReadOnly): The timestamp when the user journey was last updated.
* **UserJourneyId**: string (ReadOnly, Identifier): The server-generated user journey ID.

## CrossAccountRoleConfiguration
### Properties
* **CrossAccountRoleArn**: string (Required): ARN of the cross-account IAM role.
* **ExternalId**: string: External ID for cross-account access.

## DataRecoveryTargets
### Properties
* **TimeBetweenBackupsInMinutes**: int: Time between backups in minutes.

## DevOpsAgentConfiguration
### Properties
* **AgentSpaceArn**: string (Required): The ARN of the DevOps Agent Agent Space to link to this service.

## DisasterRecoverySource
### Properties
* **PolicyName**: string
* **Value**: string

## EffectivePolicyValues
### Properties
* **AvailabilitySlo**: [SloSource](#slosource)
* **MultiAzDrApproach**: [DisasterRecoverySource](#disasterrecoverysource)
* **MultiAzRpo**: [TargetSource](#targetsource)
* **MultiAzRto**: [TargetSource](#targetsource)
* **MultiRegionDrApproach**: [DisasterRecoverySource](#disasterrecoverysource)
* **MultiRegionRpo**: [TargetSource](#targetsource)
* **MultiRegionRto**: [TargetSource](#targetsource)

## EksLabelSelector
### Properties
* **MatchExpressions**: [EksLabelSelectorRequirement](#ekslabelselectorrequirement)[]: Label selector requirements an object must satisfy to be discovered. Up to 20 requirements, all of which must match.
* **MatchLabels**: [Service_MatchLabels](#servicematchlabels): Label key/value pairs an object must carry to be discovered. Up to 20 pairs.

## EksLabelSelectorRequirement
### Properties
* **Key**: string (Required): Label key the requirement applies to.
* **Operator**: string (Required): Operator applied to the label key.
* **Values**: string[]: Label values the requirement compares against. Up to 20 values. Required for IN and NOT_IN; omit for EXISTS and DOES_NOT_EXIST.

## EksSource
### Properties
* **ClusterArn**: string (Required): ARN of the EKS cluster.
* **LabelSelector**: [EksLabelSelector](#ekslabelselector)
* **Namespaces**: string[] (Required): EKS namespaces.

## FailureModeAssessment
### Properties
* **FailureModeAssessmentRecency**: [FailureModeAssessmentRecency](#failuremodeassessmentrecency): How recent the latest failure mode assessment is.
* **FailureModeFindingResolutionRate**: [FailureModeFindingResolutionRate](#failuremodefindingresolutionrate): How many findings are resolved within the target time.
* **FailureModeFindingSeverity**: [FailureModeFindingSeverity](#failuremodefindingseverity): How severe the open failure mode findings are.
* **PolicyAchievability**: [PolicyAchievability](#policyachievability): How achievable the policy is.

## FailureModeAssessmentRecency
### Properties
* **StalenessThresholdDays**: int: The number of days after which an assessment counts as stale.
* **Status**: string
* **Weight**: int

## FailureModeFindingResolutionRate
### Properties
* **ResolutionTargetDays**: int: The number of days within which a finding should be resolved.
* **Status**: string
* **Weight**: int

## FailureModeFindingSeverity
### Properties
* **Status**: string
* **Weight**: int

## InputSourceDefinition
### Properties
* **ResourceConfiguration**: [ResourceConfiguration](#resourceconfiguration) (Required)

## MultiAzTargets
### Properties
* **DisasterRecoveryApproach**: string: Multi-AZ disaster recovery approach.
* **RpoInMinutes**: int: Recovery Point Objective in minutes.
* **RtoInMinutes**: int: Recovery Time Objective in minutes.

## MultiRegionTargets
### Properties
* **DisasterRecoveryApproach**: string: Multi-Region disaster recovery approach.
* **RpoInMinutes**: int: Recovery Point Objective in minutes.
* **RtoInMinutes**: int: Recovery Time Objective in minutes.

## PermissionModel
### Properties
* **CrossAccountRoleArns**: [CrossAccountRoleConfiguration](#crossaccountroleconfiguration)[]: Cross-account role ARNs.
* **InvokerRoleName**: string (Required): Name of the invoker IAM role.

## PolicyAchievability
### Properties
* **Status**: string
* **Weight**: int

## ReportOutputConfiguration
### Properties
* **S3**: [S3ReportOutputConfiguration](#s3reportoutputconfiguration) (Required)

## ResilienceTesting
### Properties
* **TestRunSuccessRate**: [TestRunSuccessRate](#testrunsuccessrate): The success rate of test runs.

## ResourceConfiguration
### Properties
* **CfnStackArn**: string: ARN of a CloudFormation stack.
* **DesignFileS3Url**: string: S3 URL of a design file.
* **Eks**: [EksSource](#ekssource)
* **ResourceTags**: [ResourceTag](#resourcetag)[]: Resource tags to discover resources.
* **TfStateFileUrl**: string: URL of a Terraform state file.

## ResourceTag
### Properties
* **Key**: string (Required): Tag key.
* **Values**: string[] (Required): Tag values.

## S3ReportOutputConfiguration
### Properties
* **BucketOwner**: string (Required): Account ID of the bucket owner.
* **BucketPath**: string (Required): S3 bucket path where reports will be written.

## Service_MatchLabels
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ServiceReportConfiguration
### Properties
* **ReportOutput**: [ReportOutputConfiguration](#reportoutputconfiguration)[] (Required): Output destinations for generated reports.

## Signals
### Properties
* **FailureModeAssessment**: [FailureModeAssessment](#failuremodeassessment): The signals from failure mode assessments.
* **ResilienceTesting**: [ResilienceTesting](#resiliencetesting): The signals from resilience tests.

## SloSource
### Properties
* **PolicyName**: string
* **Value**: int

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

## TargetSource
### Properties
* **PolicyName**: string
* **Value**: int

## TestRunSuccessRate
### Properties
* **Status**: string
* **Weight**: int

## TestTemplate_Parameters
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Thresholds
### Properties
* **Fair**: int: The minimum score of the FAIR band.
* **Good**: int: The minimum score of the GOOD band.

