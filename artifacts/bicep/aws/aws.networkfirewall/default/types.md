# AWS.NetworkFirewall @ default

## Resource AWS.NetworkFirewall/ContainerAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/ContainerAssociationProperties](#awsnetworkfirewallcontainerassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.NetworkFirewall/Firewall@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/FirewallProperties](#awsnetworkfirewallfirewallproperties) (Required, Identifier): properties of the resource

## Resource AWS.NetworkFirewall/FirewallPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/FirewallPolicyProperties](#awsnetworkfirewallfirewallpolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.NetworkFirewall/LoggingConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/LoggingConfigurationProperties](#awsnetworkfirewallloggingconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.NetworkFirewall/RuleGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/RuleGroupProperties](#awsnetworkfirewallrulegroupproperties) (Required, Identifier): properties of the resource

## Resource AWS.NetworkFirewall/TLSInspectionConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/TLSInspectionConfigurationProperties](#awsnetworkfirewalltlsinspectionconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.NetworkFirewall/VpcEndpointAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.NetworkFirewall/VpcEndpointAssociationProperties](#awsnetworkfirewallvpcendpointassociationproperties) (Required, Identifier): properties of the resource

## ActionDefinition
### Properties
* **PublishMetricAction**: [PublishMetricAction](#publishmetricaction)

## ActionDefinition
### Properties
* **PublishMetricAction**: [PublishMetricAction](#publishmetricaction)

## Address
### Properties
* **AddressDefinition**: string (Required)

## Address
### Properties
* **AddressDefinition**: string (Required)

## Address
### Properties
* **AddressDefinition**: string (Required)

## AvailabilityZoneMapping
### Properties
* **AvailabilityZone**: string (Required): A AvailabilityZone

## AWS.NetworkFirewall/ContainerAssociationProperties
### Properties
* **ContainerAssociationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the container association.
* **ContainerAssociationName**: string (Required): The descriptive name of the container association. You can't change the name of a container association after you create it.
* **ContainerMonitoringConfigurations**: [ContainerMonitoringConfiguration](#containermonitoringconfiguration)[] (Required): The monitoring configurations for the container association. Each configuration specifies an Amazon ECS or Amazon EKS cluster to monitor and optional attribute filters or attribute filter groups to narrow which containers are tracked.
* **Description**: string: A description of the container association.
* **ResolvedCidrCount**: int (ReadOnly): The number of CIDR blocks resolved from the monitored containers.
* **Status**: string (ReadOnly): The current status of the container association.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **Type**: string (Required): The type of containers to monitor. You can't change the container type after creation.

## AWS.NetworkFirewall/FirewallPolicyProperties
### Properties
* **Description**: string
* **FirewallPolicy**: [FirewallPolicy](#firewallpolicy) (Required)
* **FirewallPolicyArn**: string (ReadOnly, Identifier)
* **FirewallPolicyId**: string (ReadOnly)
* **FirewallPolicyName**: string (Required)
* **Tags**: [Tag](#tag)[]

## AWS.NetworkFirewall/FirewallProperties
### Properties
* **AvailabilityZoneChangeProtection**: bool
* **AvailabilityZoneMappings**: [AvailabilityZoneMapping](#availabilityzonemapping)[]
* **DeleteAssociatedNatGateways**: bool (WriteOnly): Whether deleting a proxy-mode firewall also deletes the NAT gateways that Network Firewall created for it from NatGatewayCreateMappings. Defaults to true. Set to false to keep the NAT gateways; they are released from the firewall and keep working as regular NAT gateways. Elastic IP addresses are never released. NAT gateways that Network Firewall did not create are never deleted. Ignored for a firewall that preserves source IP addresses. This property is write-only.
* **DeleteProtection**: bool
* **Description**: string
* **EnabledAnalysisTypes**: string[]: The types of analysis to enable for the firewall. Can be TLS_SNI, HTTP_HOST, or both.
* **EndpointIds**: string[] (ReadOnly)
* **FirewallArn**: string (ReadOnly, Identifier)
* **FirewallId**: string (ReadOnly)
* **FirewallName**: string (Required)
* **FirewallPolicyArn**: string (Required)
* **FirewallPolicyChangeProtection**: bool
* **NatGatewayCreateMappings**: [NatGatewayCreateMapping](#natgatewaycreatemapping)[] (WriteOnly): NAT gateways for Network Firewall to create and manage for a proxy-mode firewall, one per Availability Zone the firewall serves. Network Firewall creates each NAT gateway in the given subnet with the given Elastic IPs. To expand the firewall into a new Availability Zone, add an endpoint subnet in that zone to VpcEndpoint.SubnetMappings and a matching entry here. This property is write-only: Network Firewall does not return it.
* **NatGatewayMappings**: [NatGatewayMapping](#natgatewaymapping)[]: Deprecated. Attaching an existing NAT gateway to a proxy-mode firewall is no longer supported; use NatGatewayCreateMappings so that Network Firewall creates the NAT gateway. A template that sets this property fails.
* **NoSourcePreservation**: bool: Deprecated. You don't need to specify this property: a firewall that you create with VpcEndpoint and NatGatewayCreateMappings is a proxy-mode firewall. Network Firewall still accepts true, and returns true for a proxy-mode firewall. You can't change this setting after you create the firewall.
* **NumberOfAssociations**: int (ReadOnly): The number of VPC endpoint associations attached to the firewall.
* **ProxySettings**: [ProxySettings](#proxysettings)
* **SubnetChangeProtection**: bool
* **SubnetMappings**: [SubnetMapping](#subnetmapping)[]
* **Tags**: [Tag](#tag)[]
* **TransitGatewayAttachmentId**: string (ReadOnly)
* **TransitGatewayId**: string
* **TransparentFilteringNatScope**: string: For a proxy-mode firewall, how Network Firewall handles traffic that isn't sent to the proxy (transparent traffic) after inspecting it. NAT_ALL sends it out through the firewall's NAT gateway, translating its source address. NAT_NONE returns it to the network without translation. If you don't specify it for a proxy-mode firewall, Network Firewall uses NAT_ALL. You can't change this setting after you create the firewall.
* **VpcEndpoint**: [VpcEndpoint](#vpcendpoint)
* **VpcId**: string

## AWS.NetworkFirewall/LoggingConfigurationProperties
### Properties
* **EnableMonitoringDashboard**: bool
* **FirewallArn**: string (Required, Identifier)
* **FirewallName**: string
* **LoggingConfiguration**: [LoggingConfiguration](#loggingconfiguration) (Required)

## AWS.NetworkFirewall/RuleGroupProperties
### Properties
* **Capacity**: int (Required)
* **Description**: string
* **RuleGroup**: [RuleGroup](#rulegroup)
* **RuleGroupArn**: string (ReadOnly, Identifier)
* **RuleGroupId**: string (ReadOnly)
* **RuleGroupName**: string (Required)
* **SummaryConfiguration**: [RuleGroup_SummaryConfiguration](#rulegroupsummaryconfiguration)
* **Tags**: [Tag](#tag)[]
* **Type**: string (Required)

## AWS.NetworkFirewall/TLSInspectionConfigurationProperties
### Properties
* **Description**: string
* **Tags**: [Tag](#tag)[]
* **TLSInspectionConfiguration**: [TLSInspectionConfiguration](#tlsinspectionconfiguration) (Required)
* **TLSInspectionConfigurationArn**: string (ReadOnly, Identifier)
* **TLSInspectionConfigurationId**: string (ReadOnly)
* **TLSInspectionConfigurationName**: string (Required)

## AWS.NetworkFirewall/VpcEndpointAssociationProperties
### Properties
* **Description**: string
* **EndpointId**: string (ReadOnly)
* **FirewallArn**: string (Required)
* **SubnetMapping**: [SubnetMapping](#subnetmapping) (Required)
* **Tags**: [Tag](#tag)[]
* **VpcEndpointAssociationArn**: string (ReadOnly, Identifier)
* **VpcEndpointAssociationId**: string (ReadOnly)
* **VpcId**: string (Required)

## ContainerAttribute
### Properties
* **Key**: string (Required): The attribute key to filter on. For Amazon EKS, specify namespace to filter by namespace, or specify a Kubernetes label key. The key namespace isn't case sensitive, and label keys are case sensitive. For Amazon ECS, specify a container instance attribute name. Keys don't support wildcards. The key can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), and forward slashes (/).
* **Value**: string (Required): The attribute value to match. You can specify an exact value, such as payments-api, or a wildcard pattern, such as payments-*. The value can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), forward slashes (/), colons (:), asterisks (*), and backslashes (\). An asterisk matches zero or more characters, and the pattern must match the entire value. Matching is case sensitive. To match a literal asterisk, use \*. To match a literal backslash, use \\. A value can contain at most 10 unescaped asterisks and can't end with a single unescaped backslash.

## ContainerAttributeFilterGroup
### Properties
* **AttributeFilters**: [ContainerAttributePredicate](#containerattributepredicate)[]: The filters in this group. A container matches the group only if it matches every filter in the list. You can specify 1 to 10 filters.

## ContainerAttributePredicate
### Properties
* **Key**: string (Required): The attribute key to filter on. For Amazon EKS, specify namespace to filter by namespace, or specify a Kubernetes label key. The key namespace isn't case sensitive, and label keys are case sensitive. For Amazon ECS, specify a container instance attribute name. Keys don't support wildcards. The key can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), and forward slashes (/).
* **Negated**: bool: Specifies whether to exclude containers that match the filter. If true, a container matches when it has the attribute key and its value doesn't match Value. The default is false. A container that doesn't have the attribute key never matches the filter, whether or not it is negated.
* **Value**: string (Required): The attribute value to match. You can specify an exact value, such as payments-api, or a wildcard pattern, such as payments-*. The value can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), forward slashes (/), colons (:), asterisks (*), and backslashes (\). An asterisk matches zero or more characters, and the pattern must match the entire value. Matching is case sensitive. To match a literal asterisk, use \*. To match a literal backslash, use \\. A value can contain at most 10 unescaped asterisks and can't end with a single unescaped backslash.

## ContainerMonitoringConfiguration
### Properties
* **AttributeFilterGroups**: [ContainerAttributeFilterGroup](#containerattributefiltergroup)[]: Groups of key-value filters that select which containers are tracked. A container is tracked if it matches every filter in at least one group. You can specify up to 10 groups. You can specify either AttributeFilters or AttributeFilterGroups, but not both. For Amazon EKS, you can filter by namespace and Kubernetes labels. For Amazon ECS, you can filter by container instance attributes (EC2 launch type only).
* **AttributeFilters**: [ContainerAttribute](#containerattribute)[]: Key-value pairs that filter which containers are tracked. A container is tracked only if it matches every filter in the list. You can specify either AttributeFilters or AttributeFilterGroups, but not both. For Amazon EKS, you can filter by namespace and Kubernetes labels. For Amazon ECS, you can filter by container instance attributes (EC2 launch type only).
* **ClusterArn**: string (Required): The ARN of the Amazon ECS or Amazon EKS cluster to monitor. The cluster must be in the same Region and account as the container association.

## ContextSet
### Properties
* **Definition**: string[] (Required)

## CustomAction
### Properties
* **ActionDefinition**: [ActionDefinition](#actiondefinition) (Required)
* **ActionName**: string (Required)

## CustomAction
### Properties
* **ActionDefinition**: [ActionDefinition](#actiondefinition) (Required)
* **ActionName**: string (Required)

## Dimension
### Properties
* **Value**: string (Required)

## Dimension
### Properties
* **Value**: string (Required)

## FirewallPolicy
### Properties
* **EnableTLSSessionHolding**: bool
* **PolicyVariables**: [FirewallPolicy_PolicyVariables](#firewallpolicypolicyvariables)
* **Route53ResolvedIPValidation**: [Route53ResolvedIPValidation](#route53resolvedipvalidation)
* **StatefulDefaultActions**: string[]
* **StatefulEngineOptions**: [StatefulEngineOptions](#statefulengineoptions)
* **StatefulRuleGroupReferences**: [StatefulRuleGroupReference](#statefulrulegroupreference)[]
* **StatelessCustomActions**: [CustomAction](#customaction)[]
* **StatelessDefaultActions**: string[] (Required)
* **StatelessFragmentDefaultActions**: string[] (Required)
* **StatelessRuleGroupReferences**: [StatelessRuleGroupReference](#statelessrulegroupreference)[]
* **TLSInspectionConfigurationArn**: string

## FirewallPolicy_FlowTimeouts
### Properties
* **TcpIdleTimeoutSeconds**: int

## FirewallPolicy_PolicyVariables
### Properties
* **RuleVariables**: [RuleVariables](#rulevariables)

## Header
### Properties
* **Destination**: string (Required)
* **DestinationPort**: string (Required)
* **Direction**: string (Required)
* **Protocol**: string (Required)
* **Source**: string (Required)
* **SourcePort**: string (Required)

## IPSet
### Properties
* **Definition**: string[]

## IPSet
### Properties
* **Definition**: string[]

## IPSetReference
### Properties
* **ReferenceArn**: string

## ListenerProperty
### Properties
* **Port**: int: The port the proxy listener accepts traffic on.
* **Type**: string: The protocol the proxy listener uses.

## LogDestinationConfig
### Properties
* **LogDestination**: [LoggingConfiguration_LogDestination](#loggingconfigurationlogdestination) (Required): A key-value pair to configure the logDestinations.
* **LogDestinationType**: string (Required)
* **LogType**: string (Required)

## LoggingConfiguration
### Properties
* **LogDestinationConfigs**: [LogDestinationConfig](#logdestinationconfig)[] (Required)

## LoggingConfiguration_LogDestination
### Properties
### Additional Properties
* **Additional Properties Type**: string

## MatchAttributes
### Properties
* **DestinationPorts**: [PortRange](#portrange)[]
* **Destinations**: [Address](#address)[]
* **Protocols**: int[]
* **SourcePorts**: [PortRange](#portrange)[]
* **Sources**: [Address](#address)[]
* **TCPFlags**: [TCPFlagField](#tcpflagfield)[]

## NatGatewayCreateMapping
### Properties
* **AllocationIds**: string[] (Required): The allocation IDs of the Elastic IP addresses to assign to the NAT gateway. At least one is required.
* **PrivateIps**: string[]: The private IPv4 addresses for the NAT gateway, from the NAT subnet's range. Specify one for each Elastic IP in AllocationIds.
* **SubnetId**: string (Required): The unique identifier of the subnet that Network Firewall creates the NAT gateway in. This must be a public subnet with a route to an internet gateway.

## NatGatewayMapping
### Properties
* **NatGatewayId**: string (Required): The unique identifier of a NAT gateway.

## PortRange
### Properties
* **FromPort**: int (Required)
* **ToPort**: int (Required)

## PortRange
### Properties
* **FromPort**: int (Required)
* **ToPort**: int (Required)

## PortSet
### Properties
* **Definition**: string[]

## ProxySettings
### Properties
* **ListenerProperties**: [ListenerProperty](#listenerproperty)[]

## PublishMetricAction
### Properties
* **Dimensions**: [Dimension](#dimension)[] (Required)

## PublishMetricAction
### Properties
* **Dimensions**: [Dimension](#dimension)[] (Required)

## ReferenceSets
### Properties
* **IPSetReferences**: [RuleGroup_IPSetReferences](#rulegroupipsetreferences)

## Route53ResolvedIPValidation
### Properties
* **Action**: string (Required)
* **BypassDestinationValidationIPRanges**: [Address](#address)[]
* **DNSExpiryExceptionPolicy**: string (Required)
* **DNSFirewallRuleGroupId**: string (Required)
* **SourceIPRanges**: [Address](#address)[]

## RuleDefinition
### Properties
* **Actions**: string[] (Required)
* **MatchAttributes**: [MatchAttributes](#matchattributes) (Required)

## RuleGroup
### Properties
* **ReferenceSets**: [ReferenceSets](#referencesets)
* **RulesSource**: [RulesSource](#rulessource) (Required)
* **RuleVariables**: [RuleVariables](#rulevariables)
* **StatefulRuleOptions**: [StatefulRuleOptions](#statefulruleoptions)

## RuleGroup_ContextSets
### Properties
### Additional Properties
* **Additional Properties Type**: [ContextSet](#contextset)

## RuleGroup_IPSetReferences
### Properties
### Additional Properties
* **Additional Properties Type**: [IPSetReference](#ipsetreference)

## RuleGroup_IPSets
### Properties
### Additional Properties
* **Additional Properties Type**: [IPSet](#ipset)

## RuleGroup_PortSets
### Properties
### Additional Properties
* **Additional Properties Type**: [PortSet](#portset)

## RuleGroup_SummaryConfiguration
### Properties
* **RuleOptions**: string[]

## RuleOption
### Properties
* **Keyword**: string (Required)
* **Settings**: string[]

## RulesSource
### Properties
* **RulesSourceList**: [RulesSourceList](#rulessourcelist)
* **RulesString**: string
* **StatefulRules**: [StatefulRule](#statefulrule)[]
* **StatelessRulesAndCustomActions**: [StatelessRulesAndCustomActions](#statelessrulesandcustomactions)

## RulesSourceList
### Properties
* **GeneratedRulesType**: string (Required)
* **Targets**: string[] (Required)
* **TargetTypes**: string[] (Required)

## RuleVariables
### Properties
### Additional Properties
* **Additional Properties Type**: [IPSet](#ipset)

## RuleVariables
### Properties
* **ContextSets**: [RuleGroup_ContextSets](#rulegroupcontextsets)
* **IPSets**: [RuleGroup_IPSets](#rulegroupipsets)
* **PortSets**: [RuleGroup_PortSets](#rulegroupportsets)

## ServerCertificate
### Properties
* **ResourceArn**: string

## ServerCertificateConfiguration
### Properties
* **CertificateAuthorityArn**: string
* **CheckCertificateRevocationStatus**: [TLSInspectionConfiguration_CheckCertificateRevocationStatus](#tlsinspectionconfigurationcheckcertificaterevocationstatus)
* **Scopes**: [ServerCertificateScope](#servercertificatescope)[]
* **ServerCertificates**: [ServerCertificate](#servercertificate)[]

## ServerCertificateScope
### Properties
* **DeploymentMode**: string: Which firewall traffic the scope applies to. TRANSPARENT_FIREWALL_ONLY applies it to traffic the firewall inspects transparently, EXPLICIT_PROXY_ONLY to traffic sent to a proxy-mode firewall's proxy, and ALL to both. If you don't specify it, the scope applies to both (ALL).
* **DestinationPorts**: [PortRange](#portrange)[]
* **Destinations**: [Address](#address)[]
* **Protocols**: int[]
* **SourcePorts**: [PortRange](#portrange)[]
* **Sources**: [Address](#address)[]

## StatefulEngineOptions
### Properties
* **FlowTimeouts**: [FirewallPolicy_FlowTimeouts](#firewallpolicyflowtimeouts)
* **RuleOrder**: string
* **StreamExceptionPolicy**: string

## StatefulRule
### Properties
* **Action**: string (Required)
* **Header**: [Header](#header) (Required)
* **RuleOptions**: [RuleOption](#ruleoption)[] (Required)

## StatefulRuleGroupOverride
### Properties
* **Action**: string

## StatefulRuleGroupReference
### Properties
* **DeepThreatInspection**: bool
* **Override**: [StatefulRuleGroupOverride](#statefulrulegroupoverride)
* **Priority**: int
* **ResourceArn**: string (Required)

## StatefulRuleOptions
### Properties
* **RuleOrder**: string

## StatelessRule
### Properties
* **Priority**: int (Required)
* **RuleDefinition**: [RuleDefinition](#ruledefinition) (Required)

## StatelessRuleGroupReference
### Properties
* **Priority**: int (Required)
* **ResourceArn**: string (Required)

## StatelessRulesAndCustomActions
### Properties
* **CustomActions**: [CustomAction](#customaction)[]
* **StatelessRules**: [StatelessRule](#statelessrule)[] (Required)

## SubnetMapping
### Properties
* **IPAddressType**: string: A IPAddressType
* **SubnetId**: string (Required): A SubnetId.

## SubnetMapping
### Properties
* **IPAddressType**: string: A IPAddressType
* **SubnetId**: string (Required): A SubnetId.

## Tag
### Properties
* **Key**: string (Required): The part of the key:value pair that defines a tag. Tag keys are case-sensitive.
* **Value**: string (Required): The part of the key:value pair that defines a tag. Tag values are case-sensitive.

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

## TCPFlagField
### Properties
* **Flags**: string[] (Required)
* **Masks**: string[]

## TLSInspectionConfiguration
### Properties
* **ServerCertificateConfigurations**: [ServerCertificateConfiguration](#servercertificateconfiguration)[]

## TLSInspectionConfiguration_CheckCertificateRevocationStatus
### Properties
* **RevokedStatusAction**: string
* **UnknownStatusAction**: string

## VpcEndpoint
### Properties
* **SubnetMappings**: [SubnetMapping](#subnetmapping)[]
* **VpcId**: string: The unique identifier of the VPC for the firewall endpoint.

