# AWS.APIPortal @ default

## Resource AWS.APIPortal/DiscoveryConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/DiscoveryConfigurationProperties](#awsapiportaldiscoveryconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/DiscoveryEnablement@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/DiscoveryEnablementProperties](#awsapiportaldiscoveryenablementproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/ManagedApi@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ManagedApiProperties](#awsapiportalmanagedapiproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/OrganizationDiscoveryConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/OrganizationDiscoveryConfigurationProperties](#awsapiportalorganizationdiscoveryconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/Portal@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/PortalProperties](#awsapiportalportalproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/PortalPublication@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/PortalPublicationProperties](#awsapiportalportalpublicationproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/Product@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ProductProperties](#awsapiportalproductproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/ProductApiPage@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ProductApiPageProperties](#awsapiportalproductapipageproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/ProductDisplayOrder@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ProductDisplayOrderProperties](#awsapiportalproductdisplayorderproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/ProductManagedApiAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ProductManagedApiAssociationProperties](#awsapiportalproductmanagedapiassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/ProductPage@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ProductPageProperties](#awsapiportalproductpageproperties) (Required, Identifier): properties of the resource

## Resource AWS.APIPortal/ProductSharingPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.APIPortal/ProductSharingPolicyProperties](#awsapiportalproductsharingpolicyproperties) (Required, Identifier): properties of the resource

## ACMManaged
### Properties
* **CertificateArn**: string (Required): The ARN of the ACM certificate for the domain. The certificate must be in us-east-1, issued, not private, and must cover the domain name.
* **DomainName**: string (Required): The domain name.

## ApiId
### Properties
* **IdentifierParts**: [IdentifierParts](#identifierparts) (Required): The resource, method, and path that identify the API.

## ApiSelectionConfiguration
### Properties
* **ApiSelectionMode**: string (Required): The mode used to select APIs for the product.
* **RuleFilters**: [RuleFilter](#rulefilter)[]: The filters that select the product's Managed APIs.

## ApiSignature
### Properties
* **Hostname**: string (Required): The host name the API is served on.
* **Method**: string (Required): The HTTP method of the API.
* **Path**: string (Required): The request path of the API.
* **Port**: int (Required): The port the API listens on, from 0 to 65535.
* **ResourceArn**: string (Required): The ARN of the resource that serves the API.

## Authorization
### Properties
* **AuthorizationConfig**: [AuthorizationConfig](#authorizationconfig) (Required)
* **FineGrainedAccessControl**: string (Required): Whether access to individual products in the portal is controlled per reader.

## AuthorizationConfig
### Properties
* **CognitoConfig**: [CognitoConfig](#cognitoconfig): Readers sign in through an Amazon Cognito user pool.
* **None**: [None](#none): The portal is public and readers do not sign in.

## AWS.APIPortal/DiscoveryConfigurationProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The ARN of the discovery configuration.
* **CreatedAt**: string (ReadOnly): When the resource was created.
* **DiscoveryConfigurationStatus**: string (ReadOnly): The status of the discovery configuration.
* **DiscoveryFeatures**: string[]: Optional discovery capabilities to enable.
* **DiscoverySources**: string[] (Required): The sources APIs are discovered from.
* **ExcludedResources**: string[]: The ARNs of resources left out of discovery.
* **Tags**: [Tag](#tag)[]: The tags associated with the discovery configuration.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/DiscoveryEnablementProperties
### Properties
* **Id**: string (Required, Identifier): The ARN of the account discovery configuration or organization discovery configuration to run discovery for.

## AWS.APIPortal/ManagedApiProperties
### Properties
* **ApiSignature**: [ApiSignature](#apisignature) (Required): The attributes that identify the API.
* **CreatedAt**: string (ReadOnly): When the resource was created.
* **ManagedApiArn**: string (ReadOnly, Identifier): The ARN of the Managed API.
* **ManagedApiId**: string (ReadOnly): The identifier of the Managed API.
* **Tags**: [Tag](#tag)[]: The tags associated with the managed API.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/OrganizationDiscoveryConfigurationProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The ARN of the organization discovery configuration.
* **CreatedAt**: string (ReadOnly): When the resource was created.
* **DiscoveryConfigurationStatus**: string (ReadOnly): The status of the organization discovery configuration.
* **DiscoveryFeatures**: string[]: Optional discovery capabilities to enable.
* **DiscoveryFilters**: [DiscoveryFilters](#discoveryfilters): The accounts or organizational units included in or excluded from discovery.
* **DiscoverySources**: string[] (Required): The sources APIs are discovered from.
* **Tags**: [Tag](#tag)[]: The tags associated with the organization discovery configuration.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/PortalProperties
### Properties
* **Authorization**: [Authorization](#authorization) (Required): How readers sign in to the portal, and whether fine-grained access control is on.
* **EndpointConfiguration**: [EndpointConfiguration](#endpointconfiguration) (Required): The domain configuration of the portal.
* **IncludedProductArns**: string[]: The ARNs of the products the portal includes.
* **LogoUri**: string (WriteOnly): The S3 location of the portal logo, in the form s3://bucket/key.
* **PortalArn**: string (ReadOnly, Identifier): The ARN of the portal.
* **PortalContent**: [PortalContent](#portalcontent) (Required): The portal's display name, description, and theme.
* **PortalId**: string (ReadOnly): The identifier of the portal.
* **PublishDescription**: string (ReadOnly): The description supplied with the most recent publish request.
* **PublishedAt**: string (ReadOnly): When the portal was last published.
* **PublishStatus**: string (ReadOnly): The publish status of the portal. Absent if the portal has never been published.
* **RumAppMonitorName**: string: The name of the CloudWatch RUM app monitor that collects reader telemetry for the portal.
* **StatusException**: [StatusException](#statusexception) (ReadOnly)
* **Tags**: [Tag](#tag)[]: The tags associated with a portal.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/PortalPublicationProperties
### Properties
* **ChangeToken**: string (Required, WriteOnly): Customer-supplied change-trigger string. Any change forces a republish on UpdateHandler. Customers may set this to a literal token or to a Fn::Sub-composed string (for example, a concatenation of dependent resources' UpdatedAt attributes).
* **Description**: string (WriteOnly): A description of this publish request, up to 1024 characters.
* **PortalArn**: string (Required, Identifier): The ARN of the portal.

## AWS.APIPortal/ProductApiPageProperties
### Properties
* **ApiId**: [ApiId](#apiid) (ReadOnly): The API the page documents.
* **DisplayContent**: [DisplayContent](#displaycontent): The content shown on the page.
* **ManagedApiId**: string (WriteOnly): The identifier of the Managed API.
* **ProductApiPageArn**: string (ReadOnly, Identifier): The ARN of the API page.
* **ProductApiPageId**: string (ReadOnly): The identifier of the API page.
* **ProductId**: string (Required): The identifier of the product.
* **Status**: string (ReadOnly): The status of the page content: IN_PROGRESS while it is generated, then AVAILABLE or FAILED.
* **StatusException**: [StatusException](#statusexception) (ReadOnly)
* **Tags**: [Tag](#tag)[]: The tags associated with the product API page.
* **TryItState**: string: Whether Try-It is enabled on the page.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/ProductDisplayOrderProperties
### Properties
* **Contents**: [Section](#section)[]
* **OverviewPageArn**: string: The ARN of the product page shown as the product overview.
* **ProductId**: string (Required, Identifier): The identifier of the product.
* **ProductPageArns**: string[]

## AWS.APIPortal/ProductManagedApiAssociationProperties
### Properties
* **ManagedApiIds**: string[] (Required): The identifiers of the Managed APIs to associate with the product.
* **ProductId**: string (Required, Identifier): The identifier of the product to associate the Managed APIs with.

## AWS.APIPortal/ProductPageProperties
### Properties
* **DisplayContent**: [DisplayContent](#displaycontent) (Required): The title and body of the page.
* **ProductId**: string (Required): The identifier of the product.
* **ProductPageArn**: string (ReadOnly, Identifier): The ARN of the product page.
* **ProductPageId**: string (ReadOnly): The identifier of the product page.
* **Tags**: [Tag](#tag)[]: The tags associated with the product page.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/ProductProperties
### Properties
* **ApiSelectionConfiguration**: [ApiSelectionConfiguration](#apiselectionconfiguration): How Managed APIs are selected for a product. With CUSTOM, you associate APIs yourself. With RULE_BASED, the APIs that match RuleFilters are selected.
* **Description**: string: A description of the product, up to 1024 characters.
* **DisplayName**: string (Required): The name of the product, from 1 to 255 characters.
* **ProductArn**: string (ReadOnly, Identifier): The ARN of the product.
* **ProductId**: string (ReadOnly): The identifier of the product.
* **Status**: string (ReadOnly): Whether the product's member APIs match its ApiSelectionConfiguration.
* **Tags**: [Tag](#tag)[]: The tags associated with the product.
* **UpdatedAt**: string (ReadOnly): When the resource was last updated.

## AWS.APIPortal/ProductSharingPolicyProperties
### Properties
* **PolicyDocument**: string (Required): The sharing policy as a JSON resource policy document.
* **ProductId**: string (Required, Identifier): The identifier of the product.
* **Tags**: [Tag](#tag)[]: The tags associated with the product sharing policy.

## CognitoConfig
### Properties
* **AppClientId**: string (Required): The ID of the user pool app client the portal uses.
* **IdentityPoolId**: string: The ID of the Cognito identity pool. Required only for fine-grained access control.
* **UserPoolArn**: string (Required): The ARN of the Cognito user pool.
* **UserPoolDomain**: string (Required): The domain of the user pool's hosted sign-in pages.

## CustomColors
### Properties
* **AccentColor**: string (Required): The color of links, buttons, and other highlighted elements.
* **BackgroundColor**: string (Required): The page background color.
* **ErrorValidationColor**: string (Required): The color of error and validation messages.
* **HeaderColor**: string (Required): The header color.
* **NavigationColor**: string (Required): The navigation pane color.
* **TextColor**: string (Required): The text color.

## DiscoveryFilters
### Properties
* **ExclusionFilters**: [ExclusionFilters](#exclusionfilters)
* **InclusionFilters**: [InclusionFilters](#inclusionfilters)

## DisplayContent
### Properties
* **ApiUrl**: string (ReadOnly): The invoke URL shown on the page and used by Try-It.
* **Body**: string (ReadOnly): The Markdown body of the page. Absent while the page is IN_PROGRESS.
* **None**: [None](#none) (WriteOnly): Use the content generated from the Managed API.
* **OperationName**: string (ReadOnly): The operation name shown as the page title.
* **Overrides**: [DisplayContentOverrides](#displaycontentoverrides) (WriteOnly): Replace the generated content with your own.

## DisplayContent
### Properties
* **Body**: string (Required): The Markdown body of the page, from 1 to 32,768 characters.
* **Title**: string (Required): The page title, from 1 to 255 characters.

## DisplayContentOverrides
### Properties
* **ApiUrl**: string: The invoke URL shown on the page and used by Try-It.
* **Body**: string: Override for the documentation body.
* **OperationName**: string: The operation name shown as the page title, from 1 to 255 characters.

## EndpointConfiguration
### Properties
* **ACMManaged**: [ACMManaged](#acmmanaged) (WriteOnly): Serve the portal on your own domain, using a certificate from AWS Certificate Manager.
* **CertificateArn**: string (ReadOnly): The ARN of the ACM certificate for the custom domain. Absent if the portal has no custom domain.
* **DomainName**: string (ReadOnly): The domain name.
* **None**: [None](#none) (WriteOnly): Serve the portal only on its default domain.
* **PortalDefaultDomainName**: string (ReadOnly): The default domain name assigned to the portal.
* **PortalDomainHostedZoneId**: string (ReadOnly): The ID of the hosted zone for the portal's distribution. Use it to create an alias record for a custom domain.

## ExclusionFilters
### Properties
* **AccountIds**: string[]: AWS account IDs to exclude from discovery.
* **OrganizationalUnitIds**: string[]: Organizational unit IDs to exclude from discovery.
* **ResourceArns**: string[]: Resource ARNs to exclude from discovery.

## IdentifierParts
### Properties
* **Method**: string (Required): The HTTP method of the API.
* **Path**: string (Required): The request path of the API.
* **ResourceArn**: string (Required): The ARN of the resource that serves the API.

## InclusionFilters
### Properties
* **AccountIds**: string[]: AWS account IDs to include in discovery.
* **OrganizationalUnitIds**: string[]: Organizational unit IDs to include in discovery.

## None
### Properties

## None
### Properties

## PortalContent
### Properties
* **Description**: string: A description of the portal, up to 1024 characters.
* **DisplayName**: string (Required): The name shown in the portal, from 3 to 255 characters.
* **Theme**: [PortalTheme](#portaltheme) (Required): The colors and logo of the portal.

## PortalTheme
### Properties
* **CustomColors**: [CustomColors](#customcolors) (Required): The colors used in the portal.
* **LogoUploadedAt**: string (ReadOnly): When the portal logo was last uploaded. Absent if the portal has no logo.

## RuleFilter
### Properties
* **Key**: string (Required): The Managed API attribute to match on.
* **Values**: string[] (Required): The values to match. The filter matches when the attribute equals any of them.

## Section
### Properties
* **ProductApiPageArns**: string[] (Required)
* **SectionName**: string (Required)

## StatusException
### Properties
* **Exception**: string (ReadOnly): The reason the portal's last publish or disable failed.
* **Message**: string (ReadOnly): A description of the failure.

## StatusException
### Properties
* **Exception**: string (ReadOnly)
* **Message**: string (ReadOnly)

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

