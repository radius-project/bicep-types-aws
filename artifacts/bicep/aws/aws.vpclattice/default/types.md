# AWS.VpcLattice @ default

## Resource AWS.VpcLattice/AccessLogSubscription@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/AccessLogSubscriptionProperties](#awsvpclatticeaccesslogsubscriptionproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/AuthPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/AuthPolicyProperties](#awsvpclatticeauthpolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/DomainVerification@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/DomainVerificationProperties](#awsvpclatticedomainverificationproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/Listener@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ListenerProperties](#awsvpclatticelistenerproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/ResourceConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ResourceConfigurationProperties](#awsvpclatticeresourceconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/ResourceEndpointAssociation@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ResourceEndpointAssociationProperties](#awsvpclatticeresourceendpointassociationproperties) (Identifier): properties of the resource

## Resource AWS.VpcLattice/ResourceGateway@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ResourceGatewayProperties](#awsvpclatticeresourcegatewayproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/ResourcePolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ResourcePolicyProperties](#awsvpclatticeresourcepolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/Rule@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/RuleProperties](#awsvpclatticeruleproperties) (Required, Identifier): properties of the resource

## Resource AWS.VpcLattice/Service@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ServiceProperties](#awsvpclatticeserviceproperties) (Identifier): properties of the resource

## Resource AWS.VpcLattice/ServiceNetwork@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ServiceNetworkProperties](#awsvpclatticeservicenetworkproperties) (Identifier): properties of the resource

## Resource AWS.VpcLattice/ServiceNetworkResourceAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ServiceNetworkResourceAssociationProperties](#awsvpclatticeservicenetworkresourceassociationproperties) (Identifier): properties of the resource

## Resource AWS.VpcLattice/ServiceNetworkServiceAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ServiceNetworkServiceAssociationProperties](#awsvpclatticeservicenetworkserviceassociationproperties) (Identifier): properties of the resource

## Resource AWS.VpcLattice/ServiceNetworkVpcAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/ServiceNetworkVpcAssociationProperties](#awsvpclatticeservicenetworkvpcassociationproperties) (Identifier): properties of the resource

## Resource AWS.VpcLattice/TargetGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.VpcLattice/TargetGroupProperties](#awsvpclatticetargetgroupproperties) (Required, Identifier): properties of the resource

## Action
### Properties
* **FixedResponse**: [FixedResponse](#fixedresponse)
* **Forward**: [Forward](#forward)

## AuthPolicy_Policy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## AWS.VpcLattice/AccessLogSubscriptionProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **DestinationArn**: string (Required)
* **Id**: string (ReadOnly)
* **ResourceArn**: string (ReadOnly)
* **ResourceId**: string (ReadOnly)
* **ResourceIdentifier**: string (WriteOnly)
* **ServiceNetworkLogType**: string
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/AuthPolicyProperties
### Properties
* **Policy**: [AuthPolicy_Policy](#authpolicypolicy) (Required)
* **ResourceIdentifier**: string (Required, Identifier)
* **State**: string (ReadOnly)

## AWS.VpcLattice/DomainVerificationProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **DomainName**: string (Required)
* **Id**: string (ReadOnly)
* **Status**: string (ReadOnly)
* **Tags**: [Tag](#tag)[]
* **TxtMethodConfig**: [DomainVerification_TxtMethodConfig](#domainverificationtxtmethodconfig) (ReadOnly)

## AWS.VpcLattice/ListenerProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **DefaultAction**: [DefaultAction](#defaultaction) (Required)
* **Id**: string (ReadOnly)
* **Name**: string
* **Port**: int
* **Protocol**: string (Required)
* **ServiceArn**: string (ReadOnly)
* **ServiceId**: string (ReadOnly)
* **ServiceIdentifier**: string (WriteOnly)
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/ResourceConfigurationProperties
### Properties
* **AllowAssociationToSharableServiceNetwork**: bool
* **Arn**: string (ReadOnly, Identifier)
* **CustomDomainName**: string
* **DomainVerificationId**: string
* **GroupDomain**: string
* **Id**: string (ReadOnly)
* **Name**: string (Required)
* **PortRanges**: string[]: The port ranges the resource configuration listens on, as single ports or ranges (for example, 80 or 1001-2000). Applies to SINGLE, GROUP, CHILD, and CIDR resource configurations. For a CIDR resource configuration with ProtocolType TCP_UDP, these ranges cover both TCP and UDP traffic, so include port 53 to carry DNS to the network segment.
* **ProtocolType**: string: The protocol the resource configuration accepts. SINGLE and GROUP resource configurations support TCP. CIDR resource configurations support TCP and TCP_UDP; use TCP_UDP to carry UDP traffic such as DNS on port 53.
* **ResourceConfigurationAuthType**: string (WriteOnly)
* **ResourceConfigurationDefinition**: [ResourceConfiguration_ResourceConfigurationDefinition](#resourceconfigurationresourceconfigurationdefinition)
* **ResourceConfigurationGroupId**: string (WriteOnly)
* **ResourceConfigurationType**: string (Required)
* **ResourceGatewayId**: string
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/ResourceEndpointAssociationProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the VPC endpoint association.
* **CreatedAt**: string (ReadOnly): The date and time that the VPC endpoint association was created, in ISO-8601 format.
* **Id**: string (ReadOnly): The ID of the VPC endpoint association.
* **ResourceConfigurationArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the resource configuration.
* **ResourceConfigurationId**: string (Identifier): The ID of the resource configuration associated with the VPC endpoint.
* **VpcEndpointId**: string (ReadOnly): The ID of the VPC endpoint.
* **VpcEndpointOwner**: string (ReadOnly): The AWS account ID of the owner of the VPC endpoint.

## AWS.VpcLattice/ResourceGatewayProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **Id**: string (ReadOnly)
* **IpAddressType**: string
* **Ipv4AddressesPerEni**: int: The number of IPv4 addresses to allocate per ENI for the resource gateway
* **Name**: string (Required)
* **ResourceConfigDnsResolution**: string
* **SecurityGroupIds**: string[]: The ID of one or more security groups to associate with the endpoint network interface.
* **SubnetIds**: string[] (Required): The ID of one or more subnets in which to create an endpoint network interface.
* **Tags**: [Tag](#tag)[]
* **VpcIdentifier**: string (Required)

## AWS.VpcLattice/ResourcePolicyProperties
### Properties
* **Policy**: [ResourcePolicy_Policy](#resourcepolicypolicy) (Required)
* **ResourceArn**: string (Required, Identifier)

## AWS.VpcLattice/RuleProperties
### Properties
* **Action**: [Action](#action) (Required)
* **Arn**: string (ReadOnly, Identifier)
* **Id**: string (ReadOnly)
* **ListenerIdentifier**: string (WriteOnly)
* **Match**: [Match](#match) (Required)
* **Name**: string
* **Priority**: int (Required)
* **ServiceIdentifier**: string (WriteOnly)
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/ServiceNetworkProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **AuthType**: string
* **CreatedAt**: string (ReadOnly)
* **Id**: string (ReadOnly)
* **LastUpdatedAt**: string (ReadOnly)
* **Name**: string
* **SharingConfig**: [SharingConfig](#sharingconfig)
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/ServiceNetworkResourceAssociationProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **Id**: string (ReadOnly)
* **PrivateDnsEnabled**: bool
* **ResourceConfigurationId**: string
* **ServiceNetworkId**: string
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/ServiceNetworkServiceAssociationProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **CreatedAt**: string (ReadOnly)
* **DnsEntry**: [DnsEntry](#dnsentry)
* **Id**: string (ReadOnly)
* **ServiceArn**: string (ReadOnly)
* **ServiceId**: string (ReadOnly)
* **ServiceIdentifier**: string (WriteOnly)
* **ServiceName**: string (ReadOnly)
* **ServiceNetworkArn**: string (ReadOnly)
* **ServiceNetworkId**: string (ReadOnly)
* **ServiceNetworkIdentifier**: string (WriteOnly)
* **ServiceNetworkName**: string (ReadOnly)
* **Status**: string (ReadOnly)
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/ServiceNetworkVpcAssociationProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **CreatedAt**: string (ReadOnly)
* **DnsOptions**: [DnsOptions](#dnsoptions)
* **Id**: string (ReadOnly)
* **PrivateDnsEnabled**: bool
* **SecurityGroupIds**: string[]
* **ServiceNetworkArn**: string (ReadOnly)
* **ServiceNetworkId**: string (ReadOnly)
* **ServiceNetworkIdentifier**: string (WriteOnly)
* **ServiceNetworkName**: string (ReadOnly)
* **Status**: string (ReadOnly)
* **Tags**: [Tag](#tag)[]
* **VpcId**: string (ReadOnly)
* **VpcIdentifier**: string (WriteOnly)

## AWS.VpcLattice/ServiceProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **AuthType**: string
* **CertificateArn**: string
* **CreatedAt**: string (ReadOnly)
* **CustomDomainName**: string
* **DnsEntry**: [DnsEntry](#dnsentry)
* **Id**: string (ReadOnly)
* **IdleTimeoutSeconds**: int
* **LastUpdatedAt**: string (ReadOnly)
* **MaxRequestDurationSeconds**: int: The maximum amount of time, in seconds, that a request to the service can take, including a streamed response, before VPC Lattice ends it. Applies to HTTP and HTTPS listeners. Removing this property doesn't reset the value.
* **Name**: string
* **Status**: string (ReadOnly)
* **Tags**: [Tag](#tag)[]

## AWS.VpcLattice/TargetGroupProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **Config**: [TargetGroupConfig](#targetgroupconfig)
* **CreatedAt**: string (ReadOnly)
* **Id**: string (ReadOnly)
* **LastUpdatedAt**: string (ReadOnly)
* **Name**: string
* **Status**: string (ReadOnly)
* **Tags**: [Tag](#tag)[]
* **Targets**: [Target](#target)[]
* **Type**: string (Required)

## DefaultAction
### Properties
* **FixedResponse**: [FixedResponse](#fixedresponse)
* **Forward**: [Forward](#forward)

## DnsEntry
### Properties
* **DomainName**: string (ReadOnly)
* **HostedZoneId**: string (ReadOnly)

## DnsEntry
### Properties
* **DomainName**: string (ReadOnly)
* **HostedZoneId**: string (ReadOnly)

## DnsOptions
### Properties
* **PrivateDnsPreference**: string
* **PrivateDnsSpecifiedDomains**: string[]

## DomainVerification_TxtMethodConfig
### Properties
* **name**: string
* **value**: string

## FixedResponse
### Properties
* **StatusCode**: int (Required)

## FixedResponse
### Properties
* **StatusCode**: int (Required)

## Forward
### Properties
* **TargetGroups**: [WeightedTargetGroup](#weightedtargetgroup)[] (Required)

## Forward
### Properties
* **TargetGroups**: [WeightedTargetGroup](#weightedtargetgroup)[] (Required)

## HeaderMatch
### Properties
* **CaseSensitive**: bool
* **Match**: [HeaderMatchType](#headermatchtype) (Required)
* **Name**: string (Required)

## HeaderMatchType
### Properties
* **Contains**: string
* **Exact**: string
* **Prefix**: string

## HealthCheckConfig
### Properties
* **Enabled**: bool
* **HealthCheckIntervalSeconds**: int
* **HealthCheckTimeoutSeconds**: int
* **HealthyThresholdCount**: int
* **Matcher**: [Matcher](#matcher)
* **Path**: string
* **Port**: int
* **Protocol**: string
* **ProtocolVersion**: string
* **UnhealthyThresholdCount**: int

## HttpMatch
### Properties
* **HeaderMatches**: [HeaderMatch](#headermatch)[]
* **Method**: string
* **PathMatch**: [PathMatch](#pathmatch)

## Match
### Properties
* **HttpMatch**: [HttpMatch](#httpmatch) (Required)

## Matcher
### Properties
* **HttpCode**: string (Required)

## PathMatch
### Properties
* **CaseSensitive**: bool
* **Match**: [PathMatchType](#pathmatchtype) (Required)

## PathMatchType
### Properties
* **Exact**: string
* **Prefix**: string

## ResourceConfiguration_ResourceConfigurationDefinition
### Properties

## ResourcePolicy_Policy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## SharingConfig
### Properties
* **enabled**: bool (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string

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

## Target
### Properties
* **Id**: string (Required)
* **Port**: int

## TargetGroupConfig
### Properties
* **HealthCheck**: [HealthCheckConfig](#healthcheckconfig)
* **IpAddressType**: string
* **LambdaEventStructureVersion**: string
* **Port**: int
* **Protocol**: string
* **ProtocolVersion**: string
* **VpcIdentifier**: string

## WeightedTargetGroup
### Properties
* **TargetGroupIdentifier**: string (Required)
* **Weight**: int

## WeightedTargetGroup
### Properties
* **TargetGroupIdentifier**: string (Required)
* **Weight**: int

