# AWS.Organizations @ default

## Resource AWS.Organizations/Account@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/AccountProperties](#awsorganizationsaccountproperties) (Required, Identifier): properties of the resource

## Resource AWS.Organizations/Organization@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/OrganizationProperties](#awsorganizationsorganizationproperties) (Identifier): properties of the resource

## Resource AWS.Organizations/OrganizationalUnit@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/OrganizationalUnitProperties](#awsorganizationsorganizationalunitproperties) (Required, Identifier): properties of the resource

## Resource AWS.Organizations/Policy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/PolicyProperties](#awsorganizationspolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.Organizations/ResourcePolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/ResourcePolicyProperties](#awsorganizationsresourcepolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.Organizations/ResponsibilityTransfer@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/ResponsibilityTransferProperties](#awsorganizationsresponsibilitytransferproperties) (Identifier): properties of the resource

## Resource AWS.Organizations/Root@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Organizations/RootProperties](#awsorganizationsrootproperties) (Identifier): properties of the resource

## AWS.Organizations/AccountProperties
### Properties
* **AccountId**: string (ReadOnly, Identifier): If the account was created successfully, the unique identifier (ID) of the new account.
* **AccountName**: string (Required): The friendly name of the member account.
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the account.
* **Email**: string (Required): The email address of the owner to assign to the new member account.
* **JoinedMethod**: string (ReadOnly): The method by which the account joined the organization.
* **JoinedTimestamp**: string (ReadOnly): The date the account became a part of the organization.
* **ParentIds**: string[]: List of parent nodes for the member account. Currently only one parent at a time is supported. Default is root.
* **Paths**: string[] (ReadOnly): The paths in the organization where the account exists.
* **RoleName**: string (WriteOnly): The name of an IAM role that AWS Organizations automatically preconfigures in the new member account. Default name is OrganizationAccountAccessRole if not specified.
* **State**: string (ReadOnly): The state of the account in the organization.
* **Status**: string (ReadOnly): The status of the account in the organization.
* **Tags**: [Tag](#tag)[]: A list of tags that you want to attach to the newly created account. For each tag in the list, you must specify both a tag key and a value.

## AWS.Organizations/OrganizationalUnitProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of this OU.
* **Id**: string (ReadOnly, Identifier): The unique identifier (ID) associated with this OU.
* **Name**: string (Required): The friendly name of this OU.
* **ParentId**: string (Required): The unique identifier (ID) of the parent root or OU that you want to create the new OU in.
* **Path**: string (ReadOnly): The path in the organization where this OU exists.
* **Tags**: [Tag](#tag)[]: A list of tags that you want to attach to the newly created OU.

## AWS.Organizations/OrganizationProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of an organization.
* **FeatureSet**: string: Specifies the feature set supported by the new organization. Each feature set supports different levels of functionality.
* **Id**: string (ReadOnly, Identifier): The unique identifier (ID) of an organization.
* **ManagementAccountArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the account that is designated as the management account for the organization.
* **ManagementAccountEmail**: string (ReadOnly): The email address that is associated with the AWS account that is designated as the management account for the organization.
* **ManagementAccountId**: string (ReadOnly): The unique identifier (ID) of the management account of an organization.
* **RootId**: string (ReadOnly): The unique identifier (ID) for the root.

## AWS.Organizations/PolicyProperties
### Properties
* **Arn**: string (ReadOnly): ARN of the Policy
* **AwsManaged**: bool (ReadOnly): A boolean value that indicates whether the specified policy is an AWS managed policy. If true, then you can attach the policy to roots, OUs, or accounts, but you cannot edit it.
* **Content**: [Policy_Content](#policycontent) | string (Required): The Policy text content. For AWS CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. AWS CloudFormation always converts a YAML policy to JSON format before submitting it.
* **Description**: string: Human readable description of the policy
* **Id**: string (ReadOnly, Identifier): Id of the Policy
* **Name**: string (Required): Name of the Policy
* **Tags**: [Tag](#tag)[]: A list of tags that you want to attach to the newly created policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can't set it to null.
* **TargetIds**: string[]: List of unique identifiers (IDs) of the root, OU, or account that you want to attach the policy to
* **Type**: string (Required): The type of policy to create. You can specify one of the following values: AISERVICES_OPT_OUT_POLICY, BACKUP_POLICY, BEDROCK_POLICY, CHATBOT_POLICY, DECLARATIVE_POLICY_EC2, GUARDDUTY_POLICY, INSPECTOR_POLICY, NETWORK_SECURITY_DIRECTOR_POLICY, RESOURCE_CONTROL_POLICY, S3_POLICY, SECURITYHUB_CSPM_POLICY, SECURITYHUB_POLICY, SERVICE_CONTROL_POLICY, TAG_POLICY, UPGRADE_ROLLOUT_POLICY

## AWS.Organizations/ResourcePolicyProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the resource policy.
* **Content**: [ResourcePolicy_Content](#resourcepolicycontent) | string (Required): The policy document. For AWS CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. AWS CloudFormation always converts a YAML policy to JSON format before submitting it.
* **Id**: string (ReadOnly, Identifier): The unique identifier (ID) associated with this resource policy.
* **Tags**: [Tag](#tag)[]: A list of tags that you want to attach to the resource policy

## AWS.Organizations/ResponsibilityTransferProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the transfer as seen by the calling account, whose own account, organization and transfer direction the ARN carries. This resource type models the inbound view, in which the calling account is the transfer's Target, so the direction segment is always inbound; an outbound ARN identifies a resource of a different type.
* **EndTimestamp**: string (ReadOnly): The date and time at which the transfer ended. Present once the transfer has been terminated; the service writes it on that transition and retains the record.
* **Id**: string (ReadOnly): The unique identifier (ID) of the transfer.
* **Name**: string: The name assigned to the transfer.
* **OrganizationId**: string (ReadOnly): The unique identifier (ID) of the calling account's organization, as it appears in the transfer ARN.
* **Source**: [TransferParticipant](#transferparticipant) (ReadOnly)
* **StartTimestamp**: string: The time at which the transfer starts.
* **Status**: string (ReadOnly): The status of the transfer.
* **Tags**: [Tag](#tag)[]: A list of tags attached to the transfer.
* **Target**: [TransferParticipant](#transferparticipant) (ReadOnly)
* **Type**: string: The type of responsibility the transfer designates.

## AWS.Organizations/RootProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the root.
* **Id**: string (ReadOnly): The unique identifier (ID) for the root.
* **Name**: string (ReadOnly): The friendly name of the root.
* **OrganizationId**: string (ReadOnly): The unique identifier (ID) of the organization that contains this root.
* **PolicyTypes**: [PolicyTypeSummary](#policytypesummary)[] (ReadOnly): The types of policies currently enabled for the root.
* **Tags**: [Tag](#tag)[] (ReadOnly): A list of tags attached to the root.

## PolicyTypeSummary
### Properties
* **Status**: string: The status of the policy type as it relates to the associated root.
* **Type**: string: The name of the policy type.

## Tag
### Properties
* **Key**: string (Required): The key identifier, or name, of the tag.
* **Value**: string (Required): The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.

## Tag
### Properties
* **Key**: string (Required): The key identifier, or name, of the tag.
* **Value**: string (Required): The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.

## Tag
### Properties
* **Key**: string (Required): The key identifier, or name, of the tag.
* **Value**: string (Required): The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.

## Tag
### Properties
* **Key**: string (Required): The key identifier, or name, of the tag.
* **Value**: string (Required): The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.

## Tag
### Properties
* **Key**: string (Required): The key identifier of the tag.
* **Value**: string (Required): The string value associated with the key of the tag.

## Tag
### Properties
* **Key**: string (Required): The key identifier of the tag.
* **Value**: string (Required): The string value associated with the key of the tag.

## TransferParticipant
### Properties
* **ManagementAccountEmail**: string: The email address of the participant's management account.
* **ManagementAccountId**: string: The ID of the participant's management account.

