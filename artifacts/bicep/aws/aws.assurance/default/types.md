# AWS.Assurance @ default

## Resource AWS.Assurance/Environment@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Assurance/EnvironmentProperties](#awsassuranceenvironmentproperties) (Required, Identifier): properties of the resource

## AWS.Assurance/EnvironmentProperties
### Properties
* **CreatedAt**: string (ReadOnly): The timestamp when the environment was created.
* **Description**: string: Human-readable description of the environment.
* **DomainPrefix**: string: Domain prefix for the environment portal URL. Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.
* **EnvironmentArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the environment.
* **EnvironmentId**: string (ReadOnly): The unique identifier of the environment.
* **EnvironmentName**: string (Required): The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.
* **EnvironmentScope**: string: The set of AWS accounts the environment evaluates. ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.
* **IdentityStore**: [IdentityStore](#identitystore)
* **KmsKeyArn**: string: ARN of a customer-managed KMS key for evidence encryption.
* **OperatorRole**: string: ARN of the IAM operator role used by AWS Assurance.
* **OrganizationalUnitIds**: string[]: Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.
* **Regions**: string[]: List of AWS regions in scope for evaluation.
* **ServiceRole**: string (ReadOnly): ARN of the IAM role AWS Assurance assumes to discover and evaluate the account's resources. Defaults to the AWS Assurance service-linked role.
* **Status**: string (ReadOnly): The status of the environment.
* **Tags**: [Tag](#tag)[]: The tags associated with the environment.
* **UpdatedAt**: string (ReadOnly): The timestamp when the environment was last updated.

## IdentityStore
### Properties
* **ApplicationArn**: string (ReadOnly): ARN of the IAM Identity Center application created and managed by AWS Assurance.
* **IdentityCenterRole**: string (Required): IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.
* **InstanceArn**: string (Required): ARN of the customer's IAM Identity Center instance.
* **Region**: string (ReadOnly): Region of the IAM Identity Center instance.

## Tag
### Properties
* **Key**: string (Required): The tag key.
* **Value**: string (Required): The tag value.

