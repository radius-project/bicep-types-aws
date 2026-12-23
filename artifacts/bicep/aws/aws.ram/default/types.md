# AWS.RAM @ default

## Resource AWS.RAM/Permission@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RAM/PermissionProperties](#awsrampermissionproperties) (Required, Identifier): properties of the resource

## Resource AWS.RAM/PermissionAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RAM/PermissionAssociationProperties](#awsrampermissionassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.RAM/PrincipalAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RAM/PrincipalAssociationProperties](#awsramprincipalassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.RAM/ResourceAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RAM/ResourceAssociationProperties](#awsramresourceassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.RAM/ResourceShare@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RAM/ResourceShareProperties](#awsramresourceshareproperties) (Required, Identifier): properties of the resource

## Resource AWS.RAM/SourceAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.RAM/SourceAssociationProperties](#awsramsourceassociationproperties) (Required, Identifier): properties of the resource

## AWS.RAM/PermissionAssociationProperties
### Properties
* **AssociationStatus**: string (ReadOnly): The current status of the association between the permission and the resource share.
* **FeatureSet**: string (ReadOnly): The feature set of the resource share.
* **IsDefault**: bool (ReadOnly): Indicates whether the associated resource share is using the default version of the permission.
* **LastUpdatedTime**: string (ReadOnly): The date and time when the association between the permission and the resource share was last updated.
* **PermissionArn**: string (Required, Identifier): Specifies the [Amazon Resource Name (ARN)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the AWS RAM permission to associate with the resource share.
* **PermissionTemplateParameters**: [PermissionTemplateParameter](#permissiontemplateparameter)[] (WriteOnly): Specifies the template parameter name and value inputs for a managed permission associated with the resource share.
* **PermissionVersion**: string (ReadOnly): The version of the permission currently associated with the resource share.
* **Replace**: bool (WriteOnly): Specifies whether to replace the existing permission on the resource share. Use `true` to replace the current permission. Use `false` to add the permission when no permission is currently associated. The default value is `false`. Updating an existing association also requires `true`, because AWS RAM applies the change by re-associating the permission.
* **ResourceShareArn**: string (Required, Identifier): Specifies the [Amazon Resource Name (ARN)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the resource share.
* **ResourceType**: string (ReadOnly): The resource type to which the permission applies.

## AWS.RAM/PermissionProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **IsResourceTypeDefault**: bool (ReadOnly): Set to true to use this as the default permission.
* **Name**: string (Required): The name of the permission.
* **PermissionTemplateParameters**: [PermissionTemplateParameterDeclaration](#permissiontemplateparameterdeclaration)[] (WriteOnly): The template parameters declared by the permission's policy template, each with a name, type, and description.
* **PermissionType**: string (ReadOnly)
* **PolicyTemplate**: [Permission_PolicyTemplate](#permissionpolicytemplate) (Required): Policy template for the permission.
* **ResourceType**: string (Required): The resource type this permission can be used with.
* **Status**: string: The status of the permission. Set DEPRECATED to stop the permission from being attached to new resource shares or receiving new versions; set ATTACHABLE to restore it. A permission is created ATTACHABLE, so Status can only be changed by a subsequent update.
* **Tags**: [Tag](#tag)[]
* **Version**: string (ReadOnly): Version of the permission.

## AWS.RAM/PrincipalAssociationProperties
### Properties
* **AssociationType**: string (ReadOnly): The type of entity included in this association.
* **CreationTime**: string (ReadOnly): The date and time when the association was created.
* **External**: bool (ReadOnly): Indicates whether the principal belongs to the same organization in AWS Organizations as the AWS account that owns the resource share.
* **LastUpdatedTime**: string (ReadOnly): The date and time when the association was last updated.
* **Principal**: string (Required, Identifier): Specifies the principal to associate with the resource share. The possible values are:

- An AWS account ID

- An Amazon Resource Name (ARN) of an organization in AWS Organizations

- An ARN of an organizational unit (OU) in AWS Organizations

- An ARN of an IAM role

- An ARN of an IAM user
* **ResourceShareArn**: string (Required, Identifier): Specifies the [Amazon Resource Name (ARN)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the resource share.
* **Status**: string (ReadOnly): The current status of the association.

## AWS.RAM/ResourceAssociationProperties
### Properties
* **AssociationType**: string (ReadOnly): The type of entity included in this association.
* **CreationTime**: string (ReadOnly): The date and time when the association was created.
* **External**: bool (ReadOnly): Indicates whether the principal belongs to the same organization in AWS Organizations as the AWS account that owns the resource share.
* **LastUpdatedTime**: string (ReadOnly): The date and time when the association was last updated.
* **ResourceArn**: string (Required, Identifier): Specifies the [Amazon Resource Name (ARN)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the resource to associate with the resource share.
* **ResourceShareArn**: string (Required, Identifier): Specifies the [Amazon Resource Name (ARN)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the resource share.
* **Status**: string (ReadOnly): The current status of the association.

## AWS.RAM/ResourceShareProperties
### Properties
* **AllowExternalPrincipals**: bool: Specifies whether principals outside your organization in AWS Organizations can be associated with a resource share. A value of `true` lets you share with individual AWS accounts that are not in your organization. A value of `false` only has meaning if your account is a member of an AWS Organization. The default value is `true`.
* **Arn**: string (ReadOnly, Identifier)
* **CreationTime**: string (ReadOnly): The date and time when the resource share was created.
* **FeatureSet**: string (ReadOnly): The feature set of the resource share.
* **LastUpdatedTime**: string (ReadOnly): The date and time when the resource share was last updated.
* **Name**: string (Required): Specifies the name of the resource share.
* **OwningAccountId**: string (ReadOnly): The ID of the AWS account that owns the resource share.
* **PermissionArns**: string[] (WriteOnly): Specifies the [Amazon Resource Names (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the AWS RAM permission to associate with the resource share. If you do not specify an ARN for the permission, AWS RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.
* **PermissionTemplateParameters**: [PermissionArnTemplateParameters](#permissionarntemplateparameters)[] (WriteOnly): Specifies the permission template parameters for managed permissions associated with the resource share. Each entry maps a permission ARN to its template parameter inputs.
* **Principals**: string[] (WriteOnly): Specifies the principals to associate with the resource share. The possible values are:

- An AWS account ID

- An Amazon Resource Name (ARN) of an organization in AWS Organizations

- An ARN of an organizational unit (OU) in AWS Organizations

- An ARN of an IAM role

- An ARN of an IAM user
* **ResourceArns**: string[] (WriteOnly): Specifies a list of one or more ARNs of the resources to associate with the resource share.
* **ResourceShareConfiguration**: [ResourceShareConfiguration](#resourceshareconfiguration): Specifies the configuration for the resource share
* **Sources**: string[] (WriteOnly): Specifies from which source accounts the service principal has access to the resources in this resource share.
* **Status**: string (ReadOnly): The current status of the resource share.
* **Tags**: [Tag](#tag)[]: Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.

## AWS.RAM/SourceAssociationProperties
### Properties
* **CreationTime**: string (ReadOnly): The date and time when the association was created.
* **LastUpdatedTime**: string (ReadOnly): The date and time when the association was last updated.
* **ResourceShareArn**: string (Required, Identifier): Specifies the [Amazon Resource Name (ARN)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the resource share.
* **SourceId**: string (Required, Identifier): Specifies the ID of the source account to associate with the resource share.
* **SourceType**: string (ReadOnly): The type of the source.
* **Status**: string (ReadOnly): The current status of the association.

## Permission_PolicyTemplate
### Properties
### Additional Properties
* **Additional Properties Type**: any

## PermissionArnTemplateParameters
### Properties
* **PermissionArn**: string (Required): The Amazon Resource Name (ARN) of the permission.
* **PermissionTemplateParameters**: [PermissionTemplateParameter](#permissiontemplateparameter)[]: The template parameters for the permission.

## PermissionTemplateParameter
### Properties
* **Name**: string (Required): The name of the template parameter.
* **Values**: string[] (Required): The values for the template parameter.

## PermissionTemplateParameter
### Properties
* **Name**: string (Required): The name of the template parameter.
* **Values**: string[] (Required): The values for the template parameter.

## PermissionTemplateParameterDeclaration
### Properties
* **Description**: string (Required): A description of the template parameter that helps consumers understand what value to provide.
* **Name**: string (Required): The name of the template parameter.
* **Type**: string (Required): The type of the template parameter. STRING substitutes a single string value directly into the template; STRING_LIST expands one or more string values to an array in the rendered policy.

## ResourceShareConfiguration
### Properties
* **ExclusiveAccountAccess**: bool: The resource share restricts access to an account
* **RetainSharingOnAccountLeaveOrganization**: bool: Specifies whether the consumer account retains access to the resource share after leaving the organization.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

