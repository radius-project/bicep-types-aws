# AWS.MemoryDB @ default

## Resource AWS.MemoryDB/ACL@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/ACLProperties](#awsmemorydbaclproperties) (Required, Identifier): properties of the resource

## Resource AWS.MemoryDB/Cluster@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/ClusterProperties](#awsmemorydbclusterproperties) (Required, Identifier): properties of the resource

## Resource AWS.MemoryDB/MultiRegionCluster@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/MultiRegionClusterProperties](#awsmemorydbmultiregionclusterproperties) (Required, Identifier): properties of the resource

## Resource AWS.MemoryDB/MultiRegionParameterGroup@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/MultiRegionParameterGroupProperties](#awsmemorydbmultiregionparametergroupproperties) (Identifier): properties of the resource

## Resource AWS.MemoryDB/ParameterGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/ParameterGroupProperties](#awsmemorydbparametergroupproperties) (Required, Identifier): properties of the resource

## Resource AWS.MemoryDB/ReservedNode@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/ReservedNodeProperties](#awsmemorydbreservednodeproperties) (Identifier): properties of the resource

## Resource AWS.MemoryDB/Snapshot@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/SnapshotProperties](#awsmemorydbsnapshotproperties) (Required, Identifier): properties of the resource

## Resource AWS.MemoryDB/SubnetGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/SubnetGroupProperties](#awsmemorydbsubnetgroupproperties) (Required, Identifier): properties of the resource

## Resource AWS.MemoryDB/User@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.MemoryDB/UserProperties](#awsmemorydbuserproperties) (Required, Identifier): properties of the resource

## AWS.MemoryDB/ACLProperties
### Properties
* **ACLName**: string (Required, Identifier): The name of the acl.
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the acl.
* **Status**: string (ReadOnly): Indicates acl status. Can be "creating", "active", "modifying", "deleting".
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this cluster.
* **UserNames**: string[]: List of users associated to this acl.

## AWS.MemoryDB/ClusterProperties
### Properties
* **ACLName**: string (Required): The name of the Access Control List to associate with the cluster.
* **ARN**: string (ReadOnly): The Amazon Resource Name (ARN) of the cluster.
* **AutoMinorVersionUpgrade**: bool: A flag that enables automatic minor version upgrade when set to true.

You cannot modify the value of AutoMinorVersionUpgrade after the cluster is created. To enable AutoMinorVersionUpgrade on a cluster you must set AutoMinorVersionUpgrade to true when you create a cluster.
* **ClusterEndpoint**: [Endpoint](#endpoint): The cluster endpoint.
* **ClusterName**: string (Required, Identifier): The name of the cluster. This value must be unique as it also serves as the cluster identifier.
* **DataTiering**: [Cluster_DataTieringStatus](#clusterdatatieringstatus): Enables data tiering. Data tiering is only supported for clusters using the r6gd node type. This parameter must be set when using r6gd nodes.
* **Description**: string: An optional description of the cluster.
* **Engine**: string: The engine type used by the cluster.
* **EngineVersion**: string: The Redis engine version used by the cluster.
* **FinalSnapshotName**: string (WriteOnly): The user-supplied name of a final cluster snapshot. This is the unique name that identifies the snapshot. MemoryDB creates the snapshot, and then deletes the cluster immediately afterward.
* **IpDiscovery**: [Cluster_SupportedIpDiscoveryTypes](#clustersupportedipdiscoverytypes): For clusters wth dual stack NetworkType, IpDiscovery controls the Ip protocol (ipv4 or ipv6) returned by the engine commands such as `cluster info` and `cluster nodes` which are used by clients to connect to the nodes in the cluster.
* **KmsKeyId**: string: The ID of the KMS key used to encrypt the cluster.
* **MaintenanceWindow**: string: Specifies the weekly time range during which maintenance on the cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period.
* **MultiRegionClusterName**: string (WriteOnly): The name of the Global Datastore, it is generated by MemoryDB adding a prefix to MultiRegionClusterNameSuffix.
* **NetworkType**: [Cluster_SupportedNetworkTypes](#clustersupportednetworktypes): Must be either ipv4 | ipv6 | dual_stack.
* **NodeType**: string (Required): The compute and memory capacity of the nodes in the cluster.
* **NumReplicasPerShard**: int: The number of replicas to apply to each shard. The limit is 5.
* **NumShards**: int: The number of shards the cluster will contain.
* **ParameterGroupName**: string: The name of the parameter group associated with the cluster.
* **ParameterGroupStatus**: string (ReadOnly): The status of the parameter group used by the cluster.
* **Port**: int: The port number on which each member of the cluster accepts connections.
* **SecurityGroupIds**: string[]: One or more Amazon VPC security groups associated with this cluster.
* **SnapshotArns**: string[] (WriteOnly): A list of Amazon Resource Names (ARN) that uniquely identify the RDB snapshot files stored in Amazon S3. The snapshot files are used to populate the new cluster. The Amazon S3 object name in the ARN cannot contain any commas.
* **SnapshotName**: string (WriteOnly): The name of a snapshot from which to restore data into the new cluster. The snapshot status changes to restoring while the new cluster is being created.
* **SnapshotRetentionLimit**: int: The number of days for which MemoryDB retains automatic snapshots before deleting them. For example, if you set SnapshotRetentionLimit to 5, a snapshot that was taken today is retained for 5 days before being deleted.
* **SnapshotWindow**: string: The daily time range (in UTC) during which MemoryDB begins taking a daily snapshot of your cluster.
* **SnsTopicArn**: string: The Amazon Resource Name (ARN) of the Amazon Simple Notification Service (SNS) topic to which notifications are sent.
* **SnsTopicStatus**: string: The status of the Amazon SNS notification topic. Notifications are sent only if the status is enabled.
* **Status**: string (ReadOnly): The status of the cluster. For example, Available, Updating, Creating.
* **SubnetGroupName**: string: The name of the subnet group to be used for the cluster.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this cluster.
* **TLSEnabled**: bool: A flag that enables in-transit encryption when set to true.

You cannot modify the value of TransitEncryptionEnabled after the cluster is created. To enable in-transit encryption on a cluster you must set TransitEncryptionEnabled to true when you create a cluster.

## AWS.MemoryDB/MultiRegionClusterProperties
### Properties
* **ARN**: string (ReadOnly): The Amazon Resource Name (ARN) of the multi region cluster.
* **Description**: string: Description of the multi region cluster.
* **Engine**: string: The engine type used by the multi region cluster.
* **EngineVersion**: string: The Redis engine version used by the multi region cluster.
* **MultiRegionClusterName**: string (ReadOnly, Identifier): The name of the Global Datastore, it is generated by MemoryDB adding a prefix to MultiRegionClusterNameSuffix.
* **MultiRegionClusterNameSuffix**: string (WriteOnly): The name of the Multi Region cluster. This value must be unique as it also serves as the multi region cluster identifier.
* **MultiRegionParameterGroupName**: string: The name of the parameter group associated with the multi region cluster.
* **NodeType**: string (Required): The compute and memory capacity of the nodes in the multi region cluster.
* **NumShards**: int: The number of shards the multi region cluster will contain.
* **Status**: string (ReadOnly): The status of the multi region cluster. For example, Available, Updating, Creating.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this multi region cluster.
* **TLSEnabled**: bool: A flag that enables in-transit encryption when set to true.

You cannot modify the value of TransitEncryptionEnabled after the cluster is created. To enable in-transit encryption on a cluster you must set TransitEncryptionEnabled to true when you create a cluster.
* **UpdateStrategy**: string (WriteOnly): An enum string value that determines the update strategy for scaling. Possible values are 'COORDINATED' and 'UNCOORDINATED'. Default is 'COORDINATED'.

## AWS.MemoryDB/MultiRegionParameterGroupProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the multi-region parameter group.
* **Description**: string (ReadOnly): A description of the multi-region parameter group.
* **Family**: string (ReadOnly): The name of the parameter group family that this multi-region parameter group is compatible with.
* **MultiRegionParameterGroupName**: string (ReadOnly): The name of the multi-region parameter group.

## AWS.MemoryDB/ParameterGroupProperties
### Properties
* **ARN**: string (ReadOnly): The Amazon Resource Name (ARN) of the parameter group.
* **Description**: string: A description of the parameter group.
* **Family**: string (Required): The name of the parameter group family that this parameter group is compatible with.
* **ParameterGroupName**: string (Required, Identifier): The name of the parameter group.
* **Parameters**: [ParameterGroup_Parameters](#parametergroupparameters) (WriteOnly): An map of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this parameter group.

## AWS.MemoryDB/ReservedNodeProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the reserved node.
* **Duration**: int (ReadOnly): The duration of the reservation in seconds.
* **FixedPrice**: int (ReadOnly): The fixed price charged for this reserved node.
* **NodeCount**: int (ReadOnly): The number of nodes that have been reserved.
* **NodeType**: string (ReadOnly): The node type for the reserved nodes.
* **OfferingType**: string (ReadOnly): The offering type of this reserved node.
* **RecurringCharges**: [RecurringCharge](#recurringcharge)[] (ReadOnly): The recurring price charged to run this reserved node.
* **ReservationId**: string (ReadOnly): A customer-specified identifier to track this reservation.
* **ReservedNodesOfferingId**: string (ReadOnly): The ID of the reserved node offering to purchase.
* **StartTime**: string (ReadOnly): The time the reservation started.
* **State**: string (ReadOnly): The state of the reserved node.
* **Tags**: [Tag](#tag)[] (ReadOnly): A list of tags to be added to this resource.

## AWS.MemoryDB/SnapshotProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The ARN (Amazon Resource Name) of the snapshot.
* **ClusterConfiguration**: [ClusterConfiguration](#clusterconfiguration) (ReadOnly): The configuration of the cluster from which the snapshot was taken.
* **ClusterName**: string (Required): The name of the cluster from which the snapshot was taken.
* **DataTiering**: string (ReadOnly): Enables data tiering. Data tiering is only supported for clusters using the r6gd node type.
* **KmsKeyId**: string: The ID of the KMS key used to encrypt the snapshot.
* **SnapshotName**: string (Required): The name of the snapshot.
* **Source**: string (ReadOnly): Indicates whether the snapshot is from an automatic backup (automated) or was created manually (manual).
* **Status**: string (ReadOnly): The status of the snapshot. Valid values: creating | available | restoring | copying | deleting.
* **Tags**: [Tag](#tag)[]: A list of tags to be added to this resource.

## AWS.MemoryDB/SubnetGroupProperties
### Properties
* **ARN**: string (ReadOnly): The Amazon Resource Name (ARN) of the subnet group.
* **Description**: string: An optional description of the subnet group.
* **SubnetGroupName**: string (Required, Identifier): The name of the subnet group. This value must be unique as it also serves as the subnet group identifier.
* **SubnetIds**: string[] (Required): A list of VPC subnet IDs for the subnet group.
* **SupportedNetworkTypes**: string[] (ReadOnly): Supported network types would be a list of network types supported by subnet group and can be either [ipv4] or [ipv4, dual_stack] or [ipv6].
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this subnet group.

## AWS.MemoryDB/UserProperties
### Properties
* **AccessString**: string (WriteOnly): Access permissions string used for this user account.
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the user account.
* **AuthenticationMode**: [User_AuthenticationMode](#userauthenticationmode) (WriteOnly)
* **Status**: string (ReadOnly): Indicates the user status. Can be "active", "modifying" or "deleting".
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this user.
* **UserName**: string (Required, Identifier): The name of the user.

## Cluster_DataTieringStatus
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Cluster_SupportedIpDiscoveryTypes
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Cluster_SupportedNetworkTypes
### Properties
### Additional Properties
* **Additional Properties Type**: any

## ClusterConfiguration
### Properties
* **Description**: string: The description of the cluster configuration.
* **Engine**: string: The name of the engine used by the cluster configuration.
* **EngineVersion**: string: The Redis OSS engine version used by the cluster.
* **MaintenanceWindow**: string: The specified maintenance window for the cluster.
* **Name**: string: The name of the cluster.
* **NodeType**: string: The node type used for the cluster.
* **NumShards**: int: The number of shards in the cluster.
* **ParameterGroupName**: string: The name of parameter group used by the cluster.
* **Port**: int: The port used by the cluster.
* **SnapshotRetentionLimit**: int: The snapshot retention limit set by the cluster.
* **SnapshotWindow**: string: The snapshot window set by the cluster.
* **SubnetGroupName**: string: The name of the subnet group used by the cluster.
* **TopicArn**: string: The Amazon Resource Name (ARN) of the SNS notification topic for the cluster.
* **VpcId**: string: The ID of the VPC the cluster belongs to.

## Endpoint
### Properties
* **Address**: string (ReadOnly): The DNS address of the primary read-write node.
* **Port**: int (ReadOnly): The port number that the engine is listening on. 

## ParameterGroup_Parameters
### Properties
### Additional Properties
* **Additional Properties Type**: any

## RecurringCharge
### Properties
* **RecurringChargeAmount**: int: The amount of the recurring charge.
* **RecurringChargeFrequency**: string: The frequency of the recurring charge.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with 'aws:'. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key for the tag. May not be null.
* **Value**: string (Required): The tag's value. May be null.

## Tag
### Properties
* **Key**: string (Required): The key for the tag. May not be null.
* **Value**: string (Required): The tag's value. May be null.

## Tag
### Properties
* **Key**: string (Required): The key for the tag. May not be null.
* **Value**: string (Required): The tag's value. May be null.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

## Tag
### Properties
* **Key**: string (Required): The key for the tag. May not be null.
* **Value**: string (Required): The tag's value. May be null.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with 'aws:'. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## User_AuthenticationMode
### Properties
* **Passwords**: string[]: Passwords used for this user account. You can create up to two passwords for each user.
* **Type**: string: Type of authentication strategy for this user.

