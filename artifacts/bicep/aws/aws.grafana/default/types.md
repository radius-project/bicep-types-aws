# AWS.Grafana @ default

## Resource AWS.Grafana/Workspace@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Grafana/WorkspaceProperties](#awsgrafanaworkspaceproperties) (Required, Identifier): properties of the resource

## Resource AWS.Grafana/WorkspaceServiceAccount@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Grafana/WorkspaceServiceAccountProperties](#awsgrafanaworkspaceserviceaccountproperties) (Required, Identifier): properties of the resource

## AssertionAttributes
### Properties
* **Email**: string: Name of the attribute within the SAML assert to use as the users email in Grafana.
* **Groups**: string: Name of the attribute within the SAML assert to use as the users groups in Grafana.
* **Login**: string: Name of the attribute within the SAML assert to use as the users login handle in Grafana.
* **Name**: string: Name of the attribute within the SAML assert to use as the users name in Grafana.
* **Org**: string: Name of the attribute within the SAML assert to use as the users organizations in Grafana.
* **Role**: string: Name of the attribute within the SAML assert to use as the users roles in Grafana.

## AWS.Grafana/WorkspaceProperties
### Properties
* **AccountAccessType**: string (Required)
* **AuthenticationProviders**: string[] (Required): List of authentication providers to enable.
* **ClientToken**: string (WriteOnly): A unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.
* **CreationTimestamp**: string (ReadOnly): Timestamp when the workspace was created.
* **DataSources**: string[]: List of data sources on the service managed IAM role.
* **Description**: string: Description of a workspace.
* **Endpoint**: string (ReadOnly): Endpoint for the Grafana workspace.
* **GrafanaVersion**: string: The version of Grafana to support in your workspace.
* **Id**: string (ReadOnly, Identifier): The id that uniquely identifies a Grafana workspace.
* **ModificationTimestamp**: string (ReadOnly): Timestamp when the workspace was last modified
* **Name**: string: The user friendly name of a workspace.
* **NetworkAccessControl**: [NetworkAccessControl](#networkaccesscontrol)
* **NotificationDestinations**: string[]: List of notification destinations on the customers service managed IAM role that the Grafana workspace can query.
* **OrganizationalUnits**: string[]: List of Organizational Units containing AWS accounts the Grafana workspace can pull data from.
* **OrganizationRoleName**: string: The name of an IAM role that already exists to use with AWS Organizations to access AWS data sources and notification channels in other accounts in an organization.
* **PermissionType**: string (Required)
* **PluginAdminEnabled**: bool: Allow workspace admins to install plugins
* **RoleArn**: string: IAM Role that will be used to grant the Grafana workspace access to a customers AWS resources.
* **SamlConfiguration**: [SamlConfiguration](#samlconfiguration)
* **SamlConfigurationStatus**: string (ReadOnly)
* **SsoClientId**: string (ReadOnly): The client ID of the AWS SSO Managed Application.
* **StackSetName**: string: The name of the AWS CloudFormation stack set to use to generate IAM roles to be used for this workspace.
* **Status**: string (ReadOnly)
* **Tags**: [Workspace_Tags](#workspacetags)[]: The list of tags associated with the workspace.
* **VpcConfiguration**: [VpcConfiguration](#vpcconfiguration)

## AWS.Grafana/WorkspaceServiceAccountProperties
### Properties
* **GrafanaRole**: string (Required): The permission level of the service account.
* **Id**: string (ReadOnly, Identifier): The ID AWS gave the service account.
* **IsDisabled**: string (ReadOnly): "true" when the service account is disabled, which is done in the Amazon Managed Grafana console.
* **Name**: string (Required): The name of the service account. It must be unique within the workspace.
* **WorkspaceId**: string (Required, Identifier): The ID of the workspace the service account belongs to.

## IdpMetadata
### Properties
* **Url**: string: URL that vends the IdPs metadata.
* **Xml**: string: XML blob of the IdPs metadata.

## NetworkAccessControl
### Properties
* **PrefixListIds**: string[]: The list of prefix list IDs. A prefix list is a list of CIDR ranges of IP addresses. The IP addresses specified are allowed to access your workspace. If the list is not included in the configuration then no IP addresses will be allowed to access the workspace.
* **VpceIds**: string[]: The list of Amazon VPC endpoint IDs for the workspace. If a NetworkAccessConfiguration is specified then only VPC endpoints specified here will be allowed to access the workspace.

## RoleValues
### Properties
* **Admin**: string[]: List of SAML roles which will be mapped into the Grafana Admin role.
* **Editor**: string[]: List of SAML roles which will be mapped into the Grafana Editor role.

## SamlConfiguration
### Properties
* **AllowedOrganizations**: string[]: List of SAML organizations allowed to access Grafana.
* **AssertionAttributes**: [AssertionAttributes](#assertionattributes)
* **IdpMetadata**: [IdpMetadata](#idpmetadata) (Required)
* **LoginValidityDuration**: int: The maximum lifetime an authenticated user can be logged in (in minutes) before being required to re-authenticate.
* **RoleValues**: [RoleValues](#rolevalues)

## VpcConfiguration
### Properties
* **SecurityGroupIds**: string[] (Required): The list of Amazon EC2 security group IDs attached to the Amazon VPC for your Grafana workspace to connect.
* **SubnetIds**: string[] (Required): The list of Amazon EC2 subnet IDs created in the Amazon VPC for your Grafana workspace to connect.

## Workspace_Tags
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

