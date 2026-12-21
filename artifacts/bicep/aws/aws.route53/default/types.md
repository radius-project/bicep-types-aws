# AWS.Route53 @ default

## Resource AWS.Route53/CidrCollection@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/CidrCollectionProperties](#awsroute53cidrcollectionproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/DelegationSet@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/DelegationSetProperties](#awsroute53delegationsetproperties) (Identifier): properties of the resource

## Resource AWS.Route53/DNSSEC@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/DNSSECProperties](#awsroute53dnssecproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/HealthCheck@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/HealthCheckProperties](#awsroute53healthcheckproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/HealthCheckSource@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/HealthCheckSourceProperties](#awsroute53healthchecksourceproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/HostedZone@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/HostedZoneProperties](#awsroute53hostedzoneproperties) (Identifier): properties of the resource

## Resource AWS.Route53/KeySigningKey@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/KeySigningKeyProperties](#awsroute53keysigningkeyproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/QueryLoggingConfig@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/QueryLoggingConfigProperties](#awsroute53queryloggingconfigproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/RecordSet@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/RecordSetProperties](#awsroute53recordsetproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/RecordSetProtection@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/RecordSetProtectionProperties](#awsroute53recordsetprotectionproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/TrafficPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/TrafficPolicyProperties](#awsroute53trafficpolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.Route53/TrafficPolicyInstance@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Route53/TrafficPolicyInstanceProperties](#awsroute53trafficpolicyinstanceproperties) (Required, Identifier): properties of the resource

## AlarmIdentifier
### Properties
* **Name**: string (Required): The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.
* **Region**: string (Required): For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.

## AliasTarget
### Properties
* **DNSName**: string (Required): The value that you specify depends on where you want to route queries.
* **EvaluateTargetHealth**: bool: When EvaluateTargetHealth is true, an alias resource record set inherits the health of the referenced AWS resource, such as an ELB load balancer or another resource record set in the hosted zone.
* **HostedZoneId**: string (Required, Identifier): The value used depends on where you want to route traffic.

## AWS.Route53/CidrCollectionProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon resource name (ARN) to uniquely identify the AWS resource.
* **Id**: string (ReadOnly, Identifier): UUID of the CIDR collection.
* **Locations**: [Location](#location)[]: A complex type that contains information about the list of CIDR locations.
* **Name**: string (Required): A unique name for the CIDR collection.

## AWS.Route53/DelegationSetProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the delegation set.
* **CallerReference**: string (ReadOnly): A unique string that identifies the request and allows retrying failed CreateReusableDelegationSet requests without risk of executing the operation twice.
* **Id**: string (ReadOnly): The ID that Amazon Route 53 assigns to a reusable delegation set.
* **NameServers**: string[] (ReadOnly): A list of the authoritative name servers for the delegation set.

## AWS.Route53/DNSSECProperties
### Properties
* **HostedZoneId**: string (Required, Identifier): The unique string (ID) used to identify a hosted zone.

## AWS.Route53/HealthCheckProperties
### Properties
* **HealthCheckConfig**: [HealthCheck_HealthCheckConfig](#healthcheckhealthcheckconfig) (Required): A complex type that contains information about the health check.
* **HealthCheckId**: string (ReadOnly, Identifier)
* **HealthCheckTags**: [HealthCheckTag](#healthchecktag)[]: An array of key-value pairs to apply to this resource.

## AWS.Route53/HealthCheckSourceProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the resource.
* **HealthCheckSourceConfig**: [HealthCheckSourceConfig](#healthchecksourceconfig) (Required): <p>The VPC, subnets, and security groups for the health check source.</p>
* **HealthCheckSourceId**: string (ReadOnly): <p>The ID of the health check source. Route 53 assigns this ID when it creates the source.</p>
* **HealthCheckSourceStatus**: string (ReadOnly): <p>The current status of the health check source. The health check source status can have one of the following values:</p>
         <dl>
            <dt>CREATE_PENDING, CREATE_IN_PROGRESS</dt>
            <dd>
               <p>Route 53 is creating the source. Health checks that reference the source don't send requests yet.</p>
            </dd>
            <dt>CREATE_COMPLETED</dt>
            <dd>
               <p>The source is ready to use.</p>
            </dd>
            <dt>CREATE_FAILED</dt>
            <dd>
               <p>Route 53 couldn't create the source. <code>StatusReasonCode</code> and <code>StatusReason</code> explain why.</p>
            </dd>
            <dt>DELETE_PENDING, DELETE_IN_PROGRESS</dt>
            <dd>
               <p>Route 53 is deleting the source.</p>
            </dd>
            <dt>DELETE_COMPLETED</dt>
            <dd>
               <p>Route 53 has deleted the source.</p>
            </dd>
            <dt>DELETE_FAILED</dt>
            <dd>
               <p>Route 53 couldn't delete the source. <code>StatusReasonCode</code> and <code>StatusReason</code> explain why.</p>
            </dd>
         </dl>
         <p>If the status is <code>CREATE_FAILED</code>, delete the source and create a new one. If the status is <code>DELETE_FAILED</code>, retry the <code>DeleteHealthCheckSource</code> request.</p>
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Route53/HostedZoneProperties
### Properties
* **DelegationSetId**: string: If you want to associate a reusable delegation set with this hosted zone, the ID that Amazon Route 53 assigned to the reusable delegation set when you created it. For more information about reusable delegation sets, see [CreateReusableDelegationSet](https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateReusableDelegationSet.html).
 If you are using a reusable delegation set to create a public hosted zone for a subdomain, make sure that the parent hosted zone doesn't use one or more of the same name servers. If you have overlapping nameservers, the operation will cause a ``ConflictingDomainsExist`` error.
* **HostedZoneConfig**: [HostedZoneConfig](#hostedzoneconfig): A complex type that contains an optional comment about the hosted zone and the hosted zone's service tier.
 If you don't want to specify a comment or a service tier, omit the ``HostedZoneConfig`` element and its child elements.
* **HostedZoneFeatures**: [HostedZoneFeatures](#hostedzonefeatures): The features configuration for the hosted zone, including accelerated recovery settings and status information.
* **HostedZoneTags**: [HostedZoneTag](#hostedzonetag)[]: Adds, edits, or deletes tags for a health check or a hosted zone.
 For information about using tags for cost allocation, see [Using Cost Allocation Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html) in the *User Guide*.
* **Id**: string (ReadOnly, Identifier)
* **Name**: string: The name of the domain. Specify a fully qualified domain name, for example, *www.example.com*. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats *www.example.com* (without a trailing dot) and *www.example.com.* (with a trailing dot) as identical.
 If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of ``NameServers`` that are returned by the ``Fn::GetAtt`` intrinsic function.
* **NameServers**: string[] (ReadOnly)
* **QueryLoggingConfig**: [QueryLoggingConfig](#queryloggingconfig): Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group.
 DNS query logs contain information about the queries that Route 53 receives for a specified public hosted zone, such as the following:
  +  Route 53 edge location that responded to the DNS query
  +  Domain or subdomain that was requested
  +  DNS record type, such as A or AAAA
  +  DNS response code, such as ``NoError`` or ``ServFail``
  
  + Log Group and Resource Policy Before you create a query logging configuration, perform the following operations. If you create a query logging configuration using the Route 53 console, Route 53 performs these operations automatically. Create a CloudWatch Logs log group, and make note of the ARN, which you specify when you create a query logging configuration. Note the following: You must create the log group in the us-east-1 region. You must use the same to create the log group and the hosted zone that you want to configure query logging for. When you create log groups for query logging, we recommend that you use a consistent prefix, for example: /aws/route53/hosted zone name In the next step, you'll create a resource policy, which controls access to one or more log groups and the associated resources, such as Route 53 hosted zones. There's a limit on the number of resource policies that you can create, so we recommend that you use a consistent prefix so you can use the same resource policy for all the log groups that you create for query logging. Create a CloudWatch Logs resource policy, and give it the permissions that Route 53 needs to create log streams and to send query logs to log streams. You must create the CloudWatch Logs resource policy in the us-east-1 region. For the value of Resource, specify the ARN for the log group that you created in the previous step. To use the same resource policy for all the CloudWatch Logs log groups that you created for query logging configurations, replace the hosted zone name with *, for example: arn:aws:logs:us-east-1:123412341234:log-group:/aws/route53/* To avoid the confused deputy problem, a security issue where an entity without a permission for an action can coerce a more-privileged entity to perform it, you can optionally limit the permissions that a service has to a resource in a resource-based policy by supplying the following values: For aws:SourceArn, supply the hosted zone ARN used in creating the query logging configuration. For example, aws:SourceArn: arn:aws:route53:::hostedzone/hosted zone ID. For aws:SourceAccount, supply the account ID for the account that creates the query logging configuration. For example, aws:SourceAccount:111111111111. For more information, see The confused deputy problem in the IAM User Guide. You can't use the CloudWatch console to create or edit a resource policy. You must use the CloudWatch API, one of the SDKs, or the . + Log Streams and Edge Locations When Route 53 finishes creating the configuration for DNS query logging, it does the following: Creates a log stream for an edge location the first time that the edge location responds to DNS queries for the specified hosted zone. That log stream is used to log all queries that Route 53 responds to for that edge location. Begins to send query logs to the applicable log stream. The name of each log stream is in the following format: hosted zone ID/edge location code The edge location code is a three-letter code and an arbitrarily assigned number, for example, DFW3. The three-letter code typically corresponds with the International Air Transport Association airport code for an airport near the edge location. (These abbreviations might change in the future.) For a list of edge locations, see "The Route 53 Global Network" on the Route 53 Product Details page. + Queries That Are Logged Query logs contain only the queries that DNS resolvers forward to Route 53. If a DNS resolver has already cached the response to a query (such as the IP address for a load balancer for example.com), the resolver will continue to return the cached response. It doesn't forward another query to Route 53 until the TTL for the corresponding resource record set expires. Depending on how many DNS queries are submitted for a resource record set, and depending on the TTL for that resource record set, query logs might contain information about only one query out of every several thousand queries that are submitted to DNS. For more information about how DNS works, see Routing Internet Traffic to Your Website or Web Application in the Amazon Route 53 Developer Guide. + Log File Format For a list of the values in each query log and the format of each value, see Logging DNS Queries in the Amazon Route 53 Developer Guide. + Pricing For information about charges for query logs, see Amazon CloudWatch Pricing. + How to Stop Logging If you want Route 53 to stop sending query logs to CloudWatch Logs, delete the query logging configuration. For more information, see DeleteQueryLoggingConfig.
* **VPCs**: [VPC](#vpc)[]: *Private hosted zones:* A complex type that contains information about the VPCs that are associated with the specified hosted zone.
  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.

## AWS.Route53/KeySigningKeyProperties
### Properties
* **HostedZoneId**: string (Required, Identifier): The unique string (ID) used to identify a hosted zone.
* **KeyManagementServiceArn**: string (Required): The Amazon resource name (ARN) for a customer managed key (CMK) in AWS Key Management Service (KMS). The KeyManagementServiceArn must be unique for each key signing key (KSK) in a single hosted zone.
* **Name**: string (Required, Identifier): An alphanumeric string used to identify a key signing key (KSK). Name must be unique for each key signing key in the same hosted zone.
* **Status**: string (Required): A string specifying the initial status of the key signing key (KSK). You can set the value to ACTIVE or INACTIVE.

## AWS.Route53/QueryLoggingConfigProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the query logging configuration.
* **CloudWatchLogsLogGroupArn**: string (Required): The Amazon Resource Name (ARN) of the CloudWatch Logs log group in us-east-1 that Amazon Route 53 publishes query logs to.
* **HostedZoneId**: string (Required): The ID of the public hosted zone that Amazon Route 53 logs queries for.
* **Id**: string (ReadOnly): The ID that Amazon Route 53 assigns to the configuration for DNS query logging.

## AWS.Route53/RecordSetProperties
### Properties
* **AliasTarget**: [AliasTarget](#aliastarget): Alias resource record sets only: Information about the AWS resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to.
* **AZAffinity**: [AZAffinity](#azaffinity): AZ affinity resource record sets only: the source location (Availability Zone, Availability Zone group, Region, partition, or global) of the DNS queries that this record set's answers apply to.
* **CidrRoutingConfig**: [CidrRoutingConfig](#cidrroutingconfig): The object that is specified in resource record set object when you are linking a resource record set to a CIDR location.
* **Comment**: string (WriteOnly): Optional: Any comments you want to include about a change batch request.
* **Failover**: string: To configure failover, you add the Failover element to two resource record sets. For one resource record set, you specify PRIMARY as the value for Failover; for the other resource record set, you specify SECONDARY. In addition, you include the HealthCheckId element and specify the health check that you want Amazon Route 53 to perform for each resource record set.
* **GeoLocation**: [GeoLocation](#geolocation): A complex type that lets you control how Amazon Route 53 responds to DNS queries based on the geographic origin of the query.
* **HealthCheckId**: string: If you want Amazon Route 53 to return this resource record set in response to a DNS query only when the status of a health check is healthy, include the HealthCheckId element and specify the ID of the applicable health check.
* **HostedZoneId**: string (Identifier): The ID of the hosted zone that you want to create records in.
* **HostedZoneName**: string (WriteOnly): The name of the hosted zone that you want to create records in. You must include a trailing dot (for example, www.example.com.) as part of the HostedZoneName.
* **MultiValueAnswer**: bool: To route traffic approximately randomly to multiple resources, such as web servers, create one multivalue answer record for each resource and specify true for MultiValueAnswer.
* **Name**: string (Required, Identifier): The name of the record that you want to create, update, or delete.
* **Region**: string: The Amazon EC2 Region where you created the resource that this resource record set refers to.
* **ResourceRecords**: string[]: One or more values that correspond with the value that you specified for the Type property.
* **SetIdentifier**: string (Identifier): An identifier that differentiates among multiple resource record sets that have the same combination of name and type.
* **TTL**: string: The resource record cache time to live (TTL), in seconds.
* **Type**: string (Required, Identifier): The DNS record type.
* **Weight**: int: Among resource record sets that have the same combination of DNS name and type, a value that determines the proportion of DNS queries that Amazon Route 53 responds to using the current resource record set. Route 53 calculates the sum of the weights for the resource record sets that have the same combination of DNS name and type. Route 53 then responds to queries based on the ratio of a resource's weight to the total.

## AWS.Route53/RecordSetProtectionProperties
### Properties
* **Comment**: string: A comment that describes the protection.
* **HostedZoneId**: string (Required, Identifier): The ID of the hosted zone that contains the record set to protect.
* **RecordName**: string (Required, Identifier): The name of the record set to protect.
* **RecordType**: string (Required, Identifier): The DNS record type of the record set to protect.

## AWS.Route53/TrafficPolicyInstanceProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the traffic policy instance.
* **HostedZoneId**: string (Required): The ID of the hosted zone that Amazon Route 53 creates the resource record sets in. The bare ID as Route 53 returns it, without a /hostedzone/ prefix.
* **Id**: string (ReadOnly): The ID that Amazon Route 53 assigned to the traffic policy instance when it was created.
* **Name**: string (Required): The domain name, or subdomain name, for which Amazon Route 53 answers DNS queries by using the resource record sets it creates for this traffic policy instance. Must be lower-case and end with a trailing dot, which is the form Route 53 returns: Route 53 normalizes DNS names, so admitting another form would neither round-trip through Read nor guarantee that a change to this property changes the resource's identity.
* **State**: string (ReadOnly): The current state of the traffic policy instance. A steady-state instance is Applied.
* **TrafficPolicyId**: string (Required): The ID of the traffic policy that Amazon Route 53 uses to create resource record sets in the specified hosted zone. Lower-case, as Route 53 returns it.
* **TrafficPolicyType**: string (ReadOnly): The DNS type that Amazon Route 53 assigned to all of the resource record sets that it created for this traffic policy instance. Route 53 derives it from the referenced traffic policy.
* **TrafficPolicyVersion**: int (Required): The version of the traffic policy that Amazon Route 53 uses to create resource record sets in the specified hosted zone.
* **TTL**: int (Required): The TTL that Amazon Route 53 assigns to all of the resource record sets that it creates in the specified hosted zone.

## AWS.Route53/TrafficPolicyProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the traffic policy.
* **Comment**: string: Any comments to include about the traffic policy.
* **Document**: string (Required): The definition of the traffic policy in JSON format.
* **Id**: string (ReadOnly): The ID that Amazon Route 53 assigned to the traffic policy when it was created.
* **Name**: string (Required): The name of the traffic policy.
* **Type**: string (ReadOnly): The DNS type of the resource record sets that Amazon Route 53 creates when the traffic policy is used to create a traffic policy instance.
* **Version**: int (ReadOnly): The version number that Amazon Route 53 assigned to the traffic policy.

## AZAffinity
### Properties
* **LocationId**: string (Required): The ID of the location, for example an Availability Zone ID such as use1-az1, or a Region such as us-east-1.
* **LocationType**: string (Required): The type of the source location that the record set's answers apply to.

## ChangeGuardrail
### Properties
* **Name**: string (Required): The name of the Change Guardrail. Valid values are ``NS_OCCLUSION_CHECK``, ``ALIAS_TARGET_CHECK``, ``ACTIVE_RECORD_CHECK``, and ``ACTIVE_DELEGATION_CHECK``. ``NS_OCCLUSION_CHECK`` is available on both the standard and advanced tiers; the other values are available only on the advanced tier.
* **Status**: string (Required): The status of the Change Guardrail. ``ENABLED`` makes Route 53 block the corresponding change; ``DISABLED`` turns the guardrail off.

## ChangeHistory
### Properties
* **RetentionStartsAt**: string: The earliest time the hosted zone's change history can be read from, as an ISO 8601 timestamp. Present only when ``Status`` is ``ENABLED``.
* **Status**: string: Whether change history is enabled for the hosted zone. Valid values are ``ENABLED`` and ``DISABLED``.

## CidrRoutingConfig
### Properties
* **CollectionId**: string (Required): The CIDR collection ID.
* **LocationName**: string (Required): The CIDR collection location name.

## GeoLocation
### Properties
* **ContinentCode**: string: For geolocation resource record sets, a two-letter abbreviation that identifies a continent.
* **CountryCode**: string: For geolocation resource record sets, the two-letter code for a country.
* **SubdivisionCode**: string: For geolocation resource record sets, the two-letter code for a state of the United States.

## HealthCheck_HealthCheckConfig
### Properties
* **AlarmIdentifier**: [AlarmIdentifier](#alarmidentifier)
* **ChildHealthChecks**: string[]
* **EnableSNI**: bool
* **EndpointType**: string: Whether the health check targets a public endpoint or a private endpoint inside a VPC. Defaults to PUBLIC. Adding this property to an existing health check's template replaces the health check; leave it unset for existing public health checks.
* **FailureThreshold**: int
* **FullyQualifiedDomainName**: string
* **HealthCheckSourceId**: string: The ID or the Amazon Resource Name (ARN) of the health check source that Route 53 uses to reach a private endpoint. Required when EndpointType is PRIVATE.
* **HealthThreshold**: int
* **InsufficientDataHealthStatus**: string
* **Inverted**: bool
* **IPAddress**: string
* **MeasureLatency**: bool
* **Port**: int
* **Regions**: string[]
* **RequestInterval**: int
* **ResourcePath**: string
* **RoutingControlArn**: string
* **SearchString**: string
* **Type**: string (Required)

## HealthCheckSourceConfig
### Properties
* **SubnetConfigurationList**: [SubnetConfiguration](#subnetconfiguration)[] (Required): <p>A complex type that contains one <code>SubnetConfiguration</code> element for each Availability Zone that Route 53 uses for private endpoint health checks in the Amazon Web Services Region. Each element must be in a different Availability Zone. Most Regions require three elements. Regions that have only two such Availability Zones, such as US West (N. California), require two elements. Route 53 creates network interfaces in each subnet and sends health check requests from all of them.</p>
* **VpcId**: string (Required): <p>The ID of the VPC that contains the subnets for the health check source. All subnets in <code>SubnetConfigurationList</code> must belong to this VPC.</p>

## HealthCheckTag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## HostedZoneConfig
### Properties
* **Comment**: string: Any comments that you want to include about the hosted zone.
* **HostedZoneTier**: string: The service tier of the hosted zone. Specify ``ADVANCED`` for the advanced tier; specify ``STANDARD`` or omit the property for the standard tier.

## HostedZoneFeatures
### Properties
* **ChangeGuardrails**: [ChangeGuardrail](#changeguardrail)[]: The Change Guardrail settings for the hosted zone. When a guardrail is enabled, Route 53 blocks the corresponding change. ``NS_OCCLUSION_CHECK`` is available on both the standard and advanced tiers; the other guardrails are available only on the advanced tier.
* **ChangeHistory**: [ChangeHistory](#changehistory) (ReadOnly): The change history setting for the hosted zone. This property is read-only and reports whether change history is enabled for the hosted zone.
* **EnableAcceleratedRecovery**: bool
* **EnablePublicDNSFallback**: bool: Enables public DNS fallback for a private hosted zone. When a query for a name in the private hosted zone matches no existing name, Route 53 falls back to public DNS instead of returning a negative response. Fallback does not occur when the name exists but has no record of the requested type.
 Supported on private hosted zones only, and only when the hosted zone is on the advanced tier.

## HostedZoneTag
### Properties
* **Key**: string (Required): The value of ``Key`` depends on the operation that you want to perform:
  +  *Add a tag to a health check or hosted zone*: ``Key`` is the name that you want to give the new tag.
  +  *Edit a tag*: ``Key`` is the name of the tag that you want to change the ``Value`` for.
  +  *Delete a key*: ``Key`` is the name of the tag you want to remove.
  +  *Give a name to a health check*: Edit the default ``Name`` tag. In the Amazon Route 53 console, the list of your health checks includes a *Name* column that lets you see the name that you've given to each health check.
* **Value**: string (Required): The value of ``Value`` depends on the operation that you want to perform:
  +  *Add a tag to a health check or hosted zone*: ``Value`` is the value that you want to give the new tag.
  +  *Edit a tag*: ``Value`` is the new value that you want to assign the tag.

## Location
### Properties
* **CidrList**: string[] (Required): A list of CIDR blocks.
* **LocationName**: string (Required): The name of the location that is associated with the CIDR collection.

## QueryLoggingConfig
### Properties
* **CloudWatchLogsLogGroupArn**: string (Required): The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.

## SubnetConfiguration
### Properties
* **AvailabilityZoneId**: string (Required): <p>The ID of the Availability Zone that contains the subnet, for example <code>use1-az1</code>. Specify the Availability Zone ID, not the Availability Zone name. Each subnet in a health check source must be in a different Availability Zone.</p>
* **SecurityGroupIdList**: string[] (Required): <p>The IDs of one to ten security groups in the same VPC to associate with the network interfaces that Route 53 creates in this subnet. The security groups must allow outbound traffic to the endpoints that the health checks monitor.</p>
* **SubnetId**: string (Required): <p>The ID of the subnet. The subnet must have free IP addresses for the network interfaces that Route 53 creates.</p>

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## VPC
### Properties
* **VPCId**: string (Required): *Private hosted zones only:* The ID of an Amazon VPC.
  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.
* **VPCRegion**: string (Required): *Private hosted zones only:* The region that an Amazon VPC was created in.
  For public hosted zones, omit ``VPCs``, ``VPCId``, and ``VPCRegion``.

