# AWS.Cassandra @ default

## Resource AWS.Cassandra/Keyspace@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Cassandra/KeyspaceProperties](#awscassandrakeyspaceproperties) (Identifier): properties of the resource

## Resource AWS.Cassandra/Stream@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Cassandra/StreamProperties](#awscassandrastreamproperties) (Identifier): properties of the resource

## Resource AWS.Cassandra/Table@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Cassandra/TableProperties](#awscassandratableproperties) (Required, Identifier): properties of the resource

## Resource AWS.Cassandra/Type@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Cassandra/TypeProperties](#awscassandratypeproperties) (Required, Identifier): properties of the resource

## AutoScalingSetting
### Properties
* **AutoScalingDisabled**: bool
* **MaximumUnits**: int
* **MinimumUnits**: int
* **ScalingPolicy**: [ScalingPolicy](#scalingpolicy)

## AutoScalingSpecification
### Properties
* **ReadCapacityAutoScaling**: [AutoScalingSetting](#autoscalingsetting)
* **WriteCapacityAutoScaling**: [AutoScalingSetting](#autoscalingsetting)

## AWS.Cassandra/KeyspaceProperties
### Properties
* **ClientSideTimestampsEnabled**: bool (WriteOnly): Indicates whether client-side timestamps are enabled (true) or disabled (false) for all tables in the keyspace. To add a Region to a single-Region keyspace with at least one table, the value must be set to true. After you enabled client-side timestamps for a table, you can?t disable it again.
* **KeyspaceName**: string (Identifier): Name for Cassandra keyspace
* **ReplicationSpecification**: [ReplicationSpecification](#replicationspecification)
* **Tags**: [Tag](#tag)[]

## AWS.Cassandra/StreamProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) that uniquely identifies the stream.
* **CreationRequestDateTime**: string (ReadOnly): The date and time when the request to create this stream was issued, in ISO 8601 format.
* **KeyspaceName**: string: The name of the keyspace containing the table associated with this stream.
* **StreamLabel**: string (ReadOnly): A timestamp that serves as a unique identifier for this stream.
* **StreamStatus**: string (ReadOnly): The current status of the stream.
* **StreamViewType**: string: The format of the data records in this stream.
* **TableName**: string: The name of the table associated with this stream.

## AWS.Cassandra/TableProperties
### Properties
* **AutoScalingSpecifications**: [AutoScalingSpecification](#autoscalingspecification) (WriteOnly)
* **BillingMode**: [BillingMode](#billingmode)
* **CdcSpecification**: [CdcSpecification](#cdcspecification)
* **ClientSideTimestampsEnabled**: bool: Indicates whether client side timestamps are enabled (true) or disabled (false) on the table. False by default, once it is enabled it cannot be disabled again.
* **ClusteringKeyColumns**: [ClusteringKeyColumn](#clusteringkeycolumn)[]: Clustering key columns of the table
* **DefaultTimeToLive**: int: Default TTL (Time To Live) in seconds, where zero is disabled. If the value is greater than zero, TTL is enabled for the entire table and an expiration timestamp is added to each column.
* **EncryptionSpecification**: [EncryptionSpecification](#encryptionspecification)
* **KeyspaceName**: string (Required, Identifier): Name for Cassandra keyspace
* **PartitionKeyColumns**: [Column](#column)[] (Required): Partition key columns of the table
* **PointInTimeRecoveryEnabled**: bool: Indicates whether point in time recovery is enabled (true) or disabled (false) on the table
* **RegularColumns**: [Column](#column)[]: Non-key columns of the table
* **ReplicaSpecifications**: [ReplicaSpecification](#replicaspecification)[] (WriteOnly)
* **TableName**: string (Identifier): Name for Cassandra table
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource
* **WarmThroughput**: [WarmThroughput](#warmthroughput)

## AWS.Cassandra/TypeProperties
### Properties
* **DirectParentTypes**: string[] (ReadOnly): List of parent User-Defined Types that directly reference the User-Defined Type in their fields.
* **DirectReferringTables**: string[] (ReadOnly): List of Tables that directly reference the User-Defined Type in their columns.
* **Fields**: [Field](#field)[] (Required): Field definitions of the User-Defined Type
* **KeyspaceArn**: string (ReadOnly): ARN of the Keyspace which contains the User-Defined Type.
* **KeyspaceName**: string (Required, Identifier): Name of the Keyspace which contains the User-Defined Type.
* **LastModifiedTimestamp**: int (ReadOnly): Timestamp of the last time the User-Defined Type's meta data was modified.
* **MaxNestingDepth**: int (ReadOnly): Maximum nesting depth of the User-Defined Type across the field types.
* **TypeName**: string (Required, Identifier): Name of the User-Defined Type.

## BillingMode
### Properties
* **Mode**: string (Required)
* **ProvisionedThroughput**: [ProvisionedThroughput](#provisionedthroughput)

## CdcSpecification
### Properties
* **Status**: string (Required)
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to the CDC stream resource
* **ViewType**: string

## ClusteringKeyColumn
### Properties
* **Column**: [Column](#column) (Required)
* **OrderBy**: string

## Column
### Properties
* **ColumnName**: string (Required)
* **ColumnType**: string (Required)

## EncryptionSpecification
### Properties
* **EncryptionType**: string (Required)
* **KmsKeyIdentifier**: string

## Field
### Properties
* **FieldName**: string (Required)
* **FieldType**: string (Required)

## ProvisionedThroughput
### Properties
* **ReadCapacityUnits**: int (Required)
* **WriteCapacityUnits**: int (Required)

## ReplicaSpecification
### Properties
* **ReadCapacityAutoScaling**: [AutoScalingSetting](#autoscalingsetting)
* **ReadCapacityUnits**: int
* **Region**: string (Required)

## ReplicationSpecification
### Properties
* **RegionList**: string[] (WriteOnly)
* **ReplicationStrategy**: string

## ScalingPolicy
### Properties
* **TargetTrackingScalingPolicyConfiguration**: [TargetTrackingScalingPolicyConfiguration](#targettrackingscalingpolicyconfiguration)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## TargetTrackingScalingPolicyConfiguration
### Properties
* **DisableScaleIn**: bool
* **ScaleInCooldown**: int
* **ScaleOutCooldown**: int
* **TargetValue**: int (Required)

## WarmThroughput
### Properties
* **ReadUnitsPerSecond**: int
* **WriteUnitsPerSecond**: int

