# AWS.Route53Resolver @ default

## Resource AWS.Route53Resolver/FirewallConfig@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/FirewallConfigProperties](#awsroute53resolverfirewallconfigproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53Resolver/FirewallDomainList@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/FirewallDomainListProperties](#awsroute53resolverfirewalldomainlistproperties) (Identifier): properties of the resource

## Resource AWS.Route53Resolver/FirewallRuleGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/FirewallRuleGroupProperties](#awsroute53resolverfirewallrulegroupproperties) (Identifier): properties of the resource

## Resource AWS.Route53Resolver/FirewallRuleGroupAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/FirewallRuleGroupAssociationProperties](#awsroute53resolverfirewallrulegroupassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53Resolver/OutpostResolver@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/OutpostResolverProperties](#awsroute53resolveroutpostresolverproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverConfig@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverConfigProperties](#awsroute53resolverresolverconfigproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverDNSSECConfig@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverDNSSECConfigProperties](#awsroute53resolverresolverdnssecconfigproperties) (Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverEndpoint@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverEndpointProperties](#awsroute53resolverresolverendpointproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverQueryLoggingConfig@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverQueryLoggingConfigProperties](#awsroute53resolverresolverqueryloggingconfigproperties) (Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverQueryLoggingConfigAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverQueryLoggingConfigAssociationProperties](#awsroute53resolverresolverqueryloggingconfigassociationproperties) (Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverRule@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverRuleProperties](#awsroute53resolverresolverruleproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53Resolver/ResolverRuleAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53Resolver/ResolverRuleAssociationProperties](#awsroute53resolverresolverruleassociationproperties) (Required, Identifier): properties of the resource

## AutoAllowlistConfig
### Properties
* **AutoAllowlistFirewallDomainListId**: string (ReadOnly): The ID of the managed domain list that DNS Firewall creates for the rule; the rule allows the domains on this list. Read-only.
* **ImportFromFirewallDomainListId**: string: Optional ID of a domain list in this account whose domains DNS Firewall copies onto the rule's domain list after it creates the rule. It must be a standard, regional list that you own. When the stack creates the rule, it waits while the source is importing or updating, and fails if the source is in a terminal state other than COMPLETE. If the stack operation that creates the rule group also creates the source list with Domains, add a DependsOn on the list: with a Ref alone, CloudFormation can start the rule group before the list's domains are added, and the stack can then fail or the rule can copy none of them. DNS Firewall uses it only for that copy: changing or removing it later does not modify the rule, which keeps reporting the ID it was created with. Drift detection reports a changed or added ID until the template matches the rule again; it does not report a removed ID. When the stack creates the rule, it also waits for the copy, which needs the route53resolver:GetFirewallDomainList permission. In CloudFormation's standard mode, an update that adds the rule, and a create of a rule group that has a DependsOn on every resource in the same stack that it references, stay in progress until GetFirewallDomainList on AutoAllowlistFirewallDomainListId reports COMPLETE, for up to 6 hours counted from the start of that create or update, and fail if the copy ends in COMPLETE_IMPORT_FAILED or does not finish in time; the stack then rolls the change back unless rollback is turned off. Without those DependsOn entries, CloudFormation can start the create before the resources the rule group references finish, and the create can then complete even if the copy fails. In CloudFormation express mode, the stack can complete while the copy continues. In both cases the stack does not report how the copy ends: check that GetFirewallDomainList on AutoAllowlistFirewallDomainListId reports a Status of COMPLETE. While the copy runs, the rule allows only the domains copied so far, so when you replace a rule that allows the source list, keep that rule in the same update and remove it in a later stack update. If the rule group already has an AutoAllowlist rule, for example one created with the console, the stack takes that rule over instead: it changes at most its Priority, reads no source, copies nothing and does not wait, and the rule keeps its own domain list; a template whose ImportFromFirewallDomainListId differs from the one that rule was created with is rejected. Before you remove a rule that allows the source list, add those domains to the AutoAllowlistFirewallDomainListId list with UpdateFirewallDomains.
* **InitialDataTimeframeHours**: int (Required): The look-back window, in hours (1 to 168), of DNS traffic that DNS Firewall uses for the initial set of observed domains, from the VPCs associated with the rule group when the rule is created. It does not add domains to the rule's domain list. A rule created together with its rule group has no associated VPCs yet; the stack does not wait for the analysis, so associations created in the same stack are usually included. When the stack creates the rule with ImportFromFirewallDomainListId, it first waits for the copy, so those associations can miss the initial suggestions when the copy takes more than about two minutes, for example for a large list. To be certain, add the rule in a stack update after the rule group is associated. Cannot be changed after creation: because this is not a create-only property, CloudFormation accepts a changed value in a change set and the stack update then fails while it runs.

## AWS.Route53Resolver/FirewallConfigProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The ARN of the firewall configuration.
* **FirewallFailOpen**: string (Required): Determines how DNS Firewall operates during failures. By default, fail open is disabled, which means the failure mode is closed. If you enable this option, the failure mode is open. This behavior is only enforced for VPCs that have at least one DNS Firewall rule group association.
* **Id**: string (ReadOnly): The ID of the firewall configuration.
* **OwnerId**: string (ReadOnly): The Amazon Web Services account ID of the owner of the VPC that this firewall configuration applies to.
* **ResourceId**: string (Required): The ID of the VPC that this firewall configuration applies to.

## AWS.Route53Resolver/FirewallDomainListProperties
### Properties
* **Arn**: string (ReadOnly): Arn
* **CreationTime**: string (ReadOnly): Rfc3339TimeString
* **CreatorRequestId**: string (ReadOnly): The id of the creator request.
* **DomainCount**: int (ReadOnly): Count
* **DomainFileUrl**: string (WriteOnly): S3 URL to import domains from. Each update that includes DomainFileUrl imports the file again, which replaces the list's domains with the file's domains; once the import completes, inline Domains are sent as an ADD. If the file lists one of the inline Domains (ignoring letter case, surrounding spaces and a trailing dot) when it is imported, the service rejects the ADD and the create or update fails after the import has replaced the list's domains. A stack update that removes DomainFileUrl and keeps exactly the same inline Domains (in any order) can leave the file's domains in the list, and it can fail if the list's Status is COMPLETE_IMPORT_FAILED. To remove the file's domains, or to clear that Status, change at least one string in Domains in an update without DomainFileUrl (a change of letter case counts), delete the list, or use the API. In CloudFormation express mode, an update that changes neither Domains nor DomainFileUrl can complete before the import finishes, and the stack then does not report how the import ends. The inline Domains are not added: when the list's Status changes to COMPLETE, the list holds only the file's domains; if the import fails, the Status changes to COMPLETE_IMPORT_FAILED and the list keeps the domains it had before the update.
* **Domains**: string[] (WriteOnly)
* **Id**: string (ReadOnly, Identifier): ResourceId
* **ManagedOwnerName**: string (ReadOnly): ServicePrincipal
* **ModificationTime**: string (ReadOnly): Rfc3339TimeString
* **Name**: string: FirewallDomainListName
* **Status**: string (ReadOnly): ResolverFirewallDomainList, possible values are COMPLETE, DELETING, UPDATING, COMPLETE_IMPORT_FAILED, IMPORTING, and INACTIVE_OWNER_ACCOUNT_CLOSED.
* **StatusMessage**: string (ReadOnly): FirewallDomainListAssociationStatus
* **Tags**: [Tag](#tag)[]: Tags

## AWS.Route53Resolver/FirewallRuleGroupAssociationProperties
### Properties
* **Arn**: string (ReadOnly): Arn
* **CreationTime**: string (ReadOnly): Rfc3339TimeString
* **CreatorRequestId**: string (ReadOnly): The id of the creator request.
* **FirewallRuleGroupId**: string (Required): FirewallRuleGroupId
* **Id**: string (ReadOnly, Identifier): Id
* **ManagedOwnerName**: string (ReadOnly): ServicePrincipal
* **ModificationTime**: string (ReadOnly): Rfc3339TimeString
* **MutationProtection**: string: MutationProtectionStatus
* **Name**: string: FirewallRuleGroupAssociationName
* **Priority**: int (Required): Priority
* **Status**: string (ReadOnly): ResolverFirewallRuleGroupAssociation, possible values are COMPLETE, DELETING, UPDATING, and INACTIVE_OWNER_ACCOUNT_CLOSED.
* **StatusMessage**: string (ReadOnly): FirewallDomainListAssociationStatus
* **Tags**: [Tag](#tag)[]: Tags
* **VpcId**: string (Required): VpcId

## AWS.Route53Resolver/FirewallRuleGroupProperties
### Properties
* **Arn**: string (ReadOnly): Arn
* **CreationTime**: string (ReadOnly): Rfc3339TimeString
* **CreatorRequestId**: string (ReadOnly): The id of the creator request.
* **FirewallRules**: [FirewallRule](#firewallrule)[]: FirewallRules
* **Id**: string (ReadOnly, Identifier): ResourceId
* **ModificationTime**: string (ReadOnly): Rfc3339TimeString
* **Name**: string: FirewallRuleGroupName
* **OwnerId**: string (ReadOnly): AccountId
* **RuleCount**: int (ReadOnly): Count
* **ShareStatus**: string (ReadOnly): ShareStatus, possible values are NOT_SHARED, SHARED_WITH_ME, SHARED_BY_ME.
* **Status**: string (ReadOnly): ResolverFirewallRuleGroupAssociation, possible values are COMPLETE, DELETING, UPDATING, and INACTIVE_OWNER_ACCOUNT_CLOSED.
* **StatusMessage**: string (ReadOnly): FirewallRuleGroupStatus
* **Tags**: [Tag](#tag)[]: Tags

## AWS.Route53Resolver/OutpostResolverProperties
### Properties
* **Arn**: string (ReadOnly): The OutpostResolver ARN.
* **CreationTime**: string (ReadOnly): The OutpostResolver creation time
* **CreatorRequestId**: string (ReadOnly): The id of the creator request.
* **Id**: string (ReadOnly, Identifier): Id
* **InstanceCount**: int: The number of OutpostResolvers.
* **ModificationTime**: string (ReadOnly): The OutpostResolver last modified time
* **Name**: string (Required): The OutpostResolver name.
* **OutpostArn**: string (Required): The Outpost ARN.
* **PreferredInstanceType**: string (Required): The OutpostResolver instance type.
* **Status**: string (ReadOnly): The OutpostResolver status, possible values are CREATING, OPERATIONAL, UPDATING, DELETING, ACTION_NEEDED, FAILED_CREATION and FAILED_DELETION.
* **StatusMessage**: string (ReadOnly): The OutpostResolver status message.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Route53Resolver/ResolverConfigProperties
### Properties
* **AutodefinedReverse**: string (ReadOnly): ResolverAutodefinedReverseStatus, possible values are ENABLING, ENABLED, DISABLING AND DISABLED.
* **AutodefinedReverseFlag**: string (Required): Represents the desired status of AutodefinedReverse. The only supported value on creation is DISABLE. Deletion of this resource will return AutodefinedReverse to its default value (ENABLED).
* **Id**: string (ReadOnly): Id
* **OwnerId**: string (ReadOnly): AccountId
* **ResourceId**: string (Required, Identifier): ResourceId

## AWS.Route53Resolver/ResolverDNSSECConfigProperties
### Properties
* **Id**: string (ReadOnly, Identifier): Id
* **OwnerId**: string (ReadOnly): AccountId
* **ResourceId**: string: ResourceId
* **ValidationStatus**: string (ReadOnly): ResolverDNSSECValidationStatus, possible values are ENABLING, ENABLED, DISABLING AND DISABLED.

## AWS.Route53Resolver/ResolverEndpointProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the resolver endpoint, such as arn:aws:route53resolver:us-east-1:123456789012:resolver-endpoint/resolver-endpoint-a1bzhi.
* **Direction**: string (Required): Indicates whether the Resolver endpoint allows inbound or outbound DNS queries:
- INBOUND: allows DNS queries to your VPC from your network 
- OUTBOUND: allows DNS queries from your VPC to your network 
- INBOUND_DELEGATION: allows DNS queries to your VPC from your network with authoritative answers from private hosted zones
* **Dns64Enabled**: bool: Specifies whether DNS64 is enabled for the Inbound Resolver Endpoint. When set to true, if a DNS AAAA query is made for a domain that has only an A (IPv4) record, the resolver automatically synthesizes an AAAA (IPv6) response by embedding the IPv4 address into the well-known prefix 64:ff9b::/96. Default is false.
* **HostVPCId**: string (ReadOnly): The ID of the VPC that you want to create the resolver endpoint in.
* **IpAddressCount**: string (ReadOnly): The number of IP addresses that the resolver endpoint can use for DNS queries.
* **IpAddresses**: [IpAddressRequest](#ipaddressrequest)[] (Required): The subnets and IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). The subnet ID uniquely identifies a VPC.
* **Ipv6InternetAccessEnabled**: bool: Specifies whether IPv6 Internet Gateway access is enabled through the Outbound Resolver Endpoint. When set to true, this property allows your Endpoint ENIs to reach public IPv6 target nameservers through an internet gateway. Default is false.
* **Name**: string: A friendly name that lets you easily find a configuration in the Resolver dashboard in the Route 53 console.
* **OutpostArn**: string: The ARN (Amazon Resource Name) for the Outpost.
* **PreferredInstanceType**: string: The Amazon EC2 instance type.
* **Protocols**: string[]: Protocols used for the endpoint. DoH-FIPS is applicable for inbound endpoints only.
* **ResolverEndpointId**: string (ReadOnly, Identifier): The ID of the resolver endpoint.
* **ResolverEndpointType**: string: The Resolver endpoint IP address type.
* **RniEnhancedMetricsEnabled**: bool: Specifies whether RNI enhanced metrics are enabled for the Resolver Endpoints. When set to true, one-minute granular metrics are published in CloudWatch for each RNI associated with this endpoint. When set to false, metrics are not published. Default is false.
* **SecurityGroupIds**: string[] (Required): The ID of one or more security groups that control access to this VPC. The security group must include one or more inbound rules (for inbound endpoints) or outbound rules (for outbound endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **TargetNameServerMetricsEnabled**: bool: Specifies whether target name server metrics are enabled for the Outbound Resolver Endpoint. When set to true, one-minute granular metrics are published in CloudWatch for each target name server associated with this endpoint. When set to false, metrics are not published. Default is false.

## AWS.Route53Resolver/ResolverQueryLoggingConfigAssociationProperties
### Properties
* **CreationTime**: string (ReadOnly): Rfc3339TimeString
* **Error**: string (ReadOnly): ResolverQueryLogConfigAssociationError
* **ErrorMessage**: string (ReadOnly): ResolverQueryLogConfigAssociationErrorMessage
* **Id**: string (ReadOnly, Identifier): Id
* **ResolverQueryLogConfigId**: string: ResolverQueryLogConfigId
* **ResourceId**: string: ResourceId
* **Status**: string (ReadOnly): ResolverQueryLogConfigAssociationStatus

## AWS.Route53Resolver/ResolverQueryLoggingConfigProperties
### Properties
* **Arn**: string (ReadOnly): Arn
* **AssociationCount**: int (ReadOnly): Count
* **CreationTime**: string (ReadOnly): Rfc3339TimeString
* **CreatorRequestId**: string (ReadOnly): The id of the creator request.
* **DestinationArn**: string: destination arn
* **Id**: string (ReadOnly, Identifier): ResourceId
* **Name**: string: ResolverQueryLogConfigName
* **OwnerId**: string (ReadOnly): AccountId
* **ShareStatus**: string (ReadOnly): ShareStatus, possible values are NOT_SHARED, SHARED_WITH_ME, SHARED_BY_ME.
* **Status**: string (ReadOnly): ResolverQueryLogConfigStatus, possible values are CREATING, CREATED, DELETED AND FAILED.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Route53Resolver/ResolverRuleAssociationProperties
### Properties
* **Name**: string: The name of an association between a Resolver rule and a VPC.
 The name can be up to 64 characters long and can contain letters (a-z, A-Z), numbers (0-9), hyphens (-), underscores (_), and spaces. The name cannot consist of only numbers.
* **ResolverRuleAssociationId**: string (ReadOnly, Identifier)
* **ResolverRuleId**: string (Required): The ID of the Resolver rule that you associated with the VPC that is specified by ``VPCId``.
* **VPCId**: string (Required): The ID of the VPC that you associated the Resolver rule with.

## AWS.Route53Resolver/ResolverRuleProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the resolver rule.
* **DelegationRecord**: string: The name server domain for queries to be delegated to if a query matches the delegation record.
* **DomainName**: string: DNS queries for this domain name are forwarded to the IP addresses that are specified in TargetIps
* **Name**: string: The name for the Resolver rule
* **ResolverEndpointId**: string: The ID of the endpoint that the rule is associated with.
* **ResolverRuleId**: string (ReadOnly, Identifier): The ID of the endpoint that the rule is associated with.
* **RuleType**: string (Required): When you want to forward DNS queries for specified domain name to resolvers on your network, specify FORWARD. When you have a forwarding rule to forward DNS queries for a domain to your network and you want Resolver to process queries for a subdomain of that domain, specify SYSTEM.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **TargetIps**: [TargetAddress](#targetaddress)[]: An array that contains the IP addresses and ports that an outbound endpoint forwards DNS queries to. Typically, these are the IP addresses of DNS resolvers on your network. Specify IPv4 addresses. IPv6 is not supported.

## FirewallAdvancedContentCategoryConfig
### Properties
* **Category**: string (Required): The content category value.

## FirewallAdvancedThreatCategoryConfig
### Properties
* **Category**: string (Required): The threat category value.

## FirewallRule
### Properties
* **Action**: string (Required): Rule Action
* **BlockOverrideDnsType**: string: BlockOverrideDnsType
* **BlockOverrideDomain**: string: BlockOverrideDomain
* **BlockOverrideTtl**: int: BlockOverrideTtl
* **BlockResponse**: string: BlockResponse
* **ConfidenceThreshold**: string: ConfidenceThreshold
* **DnsThreatProtection**: string: DnsThreatProtection
* **FirewallDomainListId**: string: ResourceId
* **FirewallDomainRedirectionAction**: string: FirewallDomainRedirectionAction
* **FirewallRuleType**: [FirewallRuleType](#firewallruletype): Advanced firewall rule type. Mutually exclusive with FirewallDomainListId and DnsThreatProtection/ConfidenceThreshold.
* **FirewallThreatProtectionId**: string (ReadOnly): ResourceId
* **Priority**: int (Required): Rule Priority
* **Qtype**: string: Qtype
* **Status**: string (ReadOnly): The status of the firewall rule.

## FirewallRuleType
### Properties
* **AutoAllowlist**: [AutoAllowlistConfig](#autoallowlistconfig)
* **FirewallAdvancedContentCategory**: [FirewallAdvancedContentCategoryConfig](#firewalladvancedcontentcategoryconfig)
* **FirewallAdvancedThreatCategory**: [FirewallAdvancedThreatCategoryConfig](#firewalladvancedthreatcategoryconfig)
* **PartnerThreatProtection**: [PartnerThreatProtectionConfig](#partnerthreatprotectionconfig)

## IpAddressRequest
### Properties
* **Ip**: string: The IPv4 address that you want to use for DNS queries.
* **Ipv6**: string: The IPv6 address that you want to use for DNS queries.
* **SubnetId**: string (Required): The ID of the subnet that contains the IP address.

## PartnerThreatProtectionConfig
### Properties
* **Partner**: string (Required): The partner identifier value.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The name for the tag. For example, if you want to associate Resolver resources with the account IDs of your customers for billing purposes, the value of Key might be account-id.
* **Value**: string (Required): The value for the tag. For example, if Key is account-id, then Value might be the ID of the customer account that you're creating the resource for.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## TargetAddress
### Properties
* **Ip**: string: One IP address that you want to forward DNS queries to. You can specify only IPv4 addresses. 
* **Ipv6**: string: One IPv6 address that you want to forward DNS queries to. You can specify only IPv6 addresses. 
* **Port**: string: The port at Ip that you want to forward DNS queries to. 
* **Protocol**: string: The protocol that you want to use to forward DNS queries. 
* **ServerNameIndication**: string: The SNI of the target name servers for DoH/DoH-FIPS outbound endpoints

