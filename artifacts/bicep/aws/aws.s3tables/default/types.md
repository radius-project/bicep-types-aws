# AWS.S3Tables @ default

## Resource AWS.S3Tables/Namespace@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/NamespaceProperties](#awss3tablesnamespaceproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Tables/StorageLens@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/StorageLensProperties](#awss3tablesstoragelensproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Tables/Table@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/TableProperties](#awss3tablestableproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Tables/TableBucket@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/TableBucketProperties](#awss3tablestablebucketproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Tables/TableBucketPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/TableBucketPolicyProperties](#awss3tablestablebucketpolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Tables/TablePolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/TablePolicyProperties](#awss3tablestablepolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Tables/TableReplication@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Tables/TableReplicationProperties](#awss3tablestablereplicationproperties) (Required, Identifier): properties of the resource

## AWS.S3Tables/NamespaceProperties
### Properties
* **Namespace**: string (Required, Identifier)
* **TableBucketARN**: string (Required, Identifier)

## AWS.S3Tables/StorageLensProperties
### Properties
* **AdvancedMetricsCategories**: string[] (Required): The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.
* **AwsOrg**: [AwsOrg](#awsorg)
* **DataExport**: [DataExport](#dataexport)
* **Exclude**: [StorageLensScope](#storagelensscope)
* **Include**: [StorageLensScope](#storagelensscope)
* **IsEnabled**: bool (Required): Indicates whether the Storage Lens configuration is enabled.
* **StorageLensArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Storage Lens configuration.
* **StorageLensConfigurationId**: string (Required): The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.
* **Tags**: [Tag](#tag)[]: User tags (key-value pairs) to associate with the Storage Lens configuration.

## AWS.S3Tables/TableBucketPolicyProperties
### Properties
* **ResourcePolicy**: [TableBucketPolicy_ResourcePolicy](#tablebucketpolicyresourcepolicy) | string (Required)
* **TableBucketARN**: string (Required, Identifier)

## AWS.S3Tables/TableBucketProperties
### Properties
* **EncryptionConfiguration**: [EncryptionConfiguration](#encryptionconfiguration)
* **LoggingConfiguration**: [LoggingConfiguration](#loggingconfiguration)
* **MetricsConfiguration**: [MetricsConfiguration](#metricsconfiguration)
* **ReplicationConfiguration**: [ReplicationConfiguration](#replicationconfiguration)
* **StorageClassConfiguration**: [StorageClassConfiguration](#storageclassconfiguration)
* **TableBucketARN**: string (ReadOnly, Identifier)
* **TableBucketName**: string (Required)
* **Tags**: [Tag](#tag)[]: User tags (key-value pairs) to associate with the table bucket.
* **UnreferencedFileRemoval**: [UnreferencedFileRemoval](#unreferencedfileremoval)

## AWS.S3Tables/TablePolicyProperties
### Properties
* **Namespace**: string (ReadOnly)
* **ResourcePolicy**: [TablePolicy_ResourcePolicy](#tablepolicyresourcepolicy) | string (Required)
* **TableARN**: string (Required, Identifier)
* **TableBucketARN**: string (ReadOnly)
* **TableName**: string (ReadOnly)

## AWS.S3Tables/TableProperties
### Properties
* **Compaction**: [Compaction](#compaction)
* **IcebergMetadata**: [IcebergMetadata](#icebergmetadata) (WriteOnly)
* **Namespace**: string (Required)
* **OpenTableFormat**: string (Required)
* **SnapshotManagement**: [SnapshotManagement](#snapshotmanagement)
* **StorageClassConfiguration**: [StorageClassConfiguration](#storageclassconfiguration)
* **TableARN**: string (ReadOnly, Identifier)
* **TableBucketARN**: string (Required)
* **TableName**: string (Required)
* **Tags**: [Tag](#tag)[]: User tags (key-value pairs) to associate with the table.
* **VersionToken**: string (ReadOnly)
* **WarehouseLocation**: string (ReadOnly)
* **WithoutMetadata**: string (WriteOnly)

## AWS.S3Tables/TableReplicationProperties
### Properties
* **Configuration**: [TableReplicationConfiguration](#tablereplicationconfiguration) (Required)
* **TableArn**: string (Required, Identifier): The ARN of the source table.

## AwsOrg
### Properties
* **Arn**: string (Required): The ARN of the AWS Organization.

## CloudWatchMetrics
### Properties
* **IsEnabled**: bool (Required): Indicates whether CloudWatch publishing is enabled.

## Compaction
### Properties
* **Status**: string: Indicates whether the Compaction maintenance action is enabled.
* **TargetFileSizeMB**: int: The target file size for the table in MB.

## DataExport
### Properties
* **CloudWatchMetrics**: [CloudWatchMetrics](#cloudwatchmetrics)
* **S3BucketDestination**: [S3BucketDestination](#s3bucketdestination)
* **StorageLensTableDestination**: [StorageLensTableDestination](#storagelenstabledestination)

## EncryptionConfiguration
### Properties
* **KMSKeyArn**: string: ARN of the KMS key to use for encryption
* **SSEAlgorithm**: string (Required): Server-side encryption algorithm

## EncryptionConfiguration
### Properties
* **KMSKeyArn**: string: ARN of the KMS key to use for encryption
* **SSEAlgorithm**: string: Server-side encryption algorithm

## IcebergMetadata
### Properties
* **IcebergPartitionSpec**: [IcebergPartitionSpec](#icebergpartitionspec)
* **IcebergSchema**: [IcebergSchema](#icebergschema): Schema definition for flat tables with primitive types only. Mutually exclusive with IcebergSchemaV2.
* **IcebergSchemaV2**: [IcebergSchemaV2](#icebergschemav2): Schema definition that supports Apache Iceberg nested types (struct, list, map) and primitive types. Mutually exclusive with IcebergSchema.
* **IcebergSortOrder**: [IcebergSortOrder](#icebergsortorder)
* **TableProperties**: [TableProperties](#tableproperties)

## IcebergPartitionField
### Properties
* **FieldId**: int: The partition field ID (auto-assigned starting from 1000 if not specified)
* **Name**: string (Required): The name of the partition field
* **SourceId**: int (Required): The source column ID to partition on
* **Transform**: string (Required): The partition transform function (identity, bucket[N], truncate[N], year, month, day, hour)

## IcebergPartitionSpec
### Properties
* **Fields**: [IcebergPartitionField](#icebergpartitionfield)[] (Required): List of partition fields
* **SpecId**: int: The partition spec ID (defaults to 0 if not specified)

## IcebergSchema
### Properties
* **SchemaFieldList**: [SchemaField](#schemafield)[] (Required)

## IcebergSchemaV2
### Properties
* **IdentifierFieldIds**: int[]: A list of field IDs that are used as the identifier fields for the table. Identifier fields uniquely identify a row in the table.
* **SchemaId**: int: An optional unique identifier for the schema
* **SchemaV2FieldList**: [SchemaV2Field](#schemav2field)[] (Required): The schema fields for the table
* **SchemaV2FieldType**: string (Required): The type of the top-level schema, which is always 'struct'

## IcebergSortField
### Properties
* **Direction**: string (Required): Sort direction (asc or desc)
* **NullOrder**: string (Required): Null value ordering (nulls-first or nulls-last)
* **SourceId**: int (Required): The source column ID to sort on
* **Transform**: string (Required): The sort transform function

## IcebergSortOrder
### Properties
* **Fields**: [IcebergSortField](#icebergsortfield)[] (Required): List of sort fields
* **OrderId**: int: The sort order ID (defaults to 1 if not specified, 0 is reserved for unsorted)

## LoggingConfiguration
### Properties
* **TargetBucket**: string (Required): The name of the general purpose bucket that logs are delivered to. The bucket must be in the same AWS Region and owned by the same AWS account as the table bucket. The bucket can't use SSE-KMS or DSSE-KMS default encryption, can't have S3 Object Lock enabled, and can't have Requester Pays enabled. You can deliver logs from multiple table buckets to the same target bucket. In this case, choose a different TargetPrefix for each table bucket so that you can tell their log objects apart.
* **TargetObjectKeyFormat**: [TargetObjectKeyFormat](#targetobjectkeyformat) (Required)
* **TargetPrefix**: string (Required): The prefix for the keys of the log objects that are delivered to the target bucket.

## MetricsConfiguration
### Properties
* **Status**: string: Indicates whether Metrics are enabled.

## PartitionedPrefix
### Properties
* **PartitionDateSource**: string (Required): The date to use for the log object key partitions. Valid values are EventTime, the time that the requests in the log were made, and DeliveryTime, the time that the log was delivered.

## ReplicationConfiguration
### Properties
* **Role**: string (Required): The ARN of the IAM role to use for replication
* **Rules**: [ReplicationRule](#replicationrule)[] (Required): List of replication rules

## ReplicationDestination
### Properties
* **DestinationTableBucketARN**: string (Required): The ARN of the destination table bucket
* **Metrics**: [ReplicationMetrics](#replicationmetrics): The replication metrics configuration for the destination. If you don't specify Metrics, Amazon S3 Tables doesn't publish replication metrics for the destination.

## ReplicationDestination
### Properties
* **DestinationTableBucketARN**: string (Required): The ARN of the destination table bucket.

## ReplicationMetrics
### Properties
* **Status**: string (Required): The status of the replication metrics configuration.

## ReplicationRule
### Properties
* **Destinations**: [ReplicationDestination](#replicationdestination)[] (Required): List of replication destinations

## S3BucketDestination
### Properties
* **AccountId**: string (Required): The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.
* **Arn**: string (Required): The ARN of the destination bucket.
* **Encryption**: [EncryptionConfiguration](#encryptionconfiguration)
* **Format**: string (Required): The export format.
* **OutputSchemaVersion**: string (Required): The schema version of the export file.
* **Prefix**: string: The prefix under which the export is written.

## SchemaField
### Properties
* **Id**: int: The unique identifier for the field
* **Name**: string (Required): The name of the field
* **Required**: bool: A Boolean value that specifies whether values are required for each row in this field
* **Type**: string (Required): The field type

## SchemaV2Field
### Properties
* **Doc**: string: Optional documentation for the field
* **Id**: int (Required): The unique identifier for the field
* **Name**: string (Required): The name of the field
* **Required**: bool (Required): A Boolean value that specifies whether values are required for each row in this field
* **Type**: [Table_Type](#tabletype) (Required): The field type. For primitive types, use a string (e.g., 'int', 'string', 'long'). For nested types, use an object (e.g., {'type': 'struct', 'fields': [...]} for struct, {'type': 'list', 'element-id': N, 'element': 'type'} for list, {'type': 'map', 'key-id': N, 'key': 'type', 'value-id': N, 'value': 'type'} for map).

## SnapshotManagement
### Properties
* **MaxSnapshotAgeHours**: int: The maximum age of a snapshot before it can be expired.
* **MinSnapshotsToKeep**: int: The minimum number of snapshots to keep.
* **Status**: string: Indicates whether the SnapshotManagement maintenance action is enabled.

## StorageClassConfiguration
### Properties
* **StorageClass**: string: The storage class for the table

## StorageClassConfiguration
### Properties
* **StorageClass**: string: The storage class for the table bucket

## StorageLensScope
### Properties
* **Regions**: string[]: The list of AWS Regions.
* **TableBuckets**: string[]: The list of table bucket ARNs.

## StorageLensTableDestination
### Properties
* **Encryption**: [EncryptionConfiguration](#encryptionconfiguration)
* **IsEnabled**: bool (Required): Indicates whether the S3 Tables export is enabled.

## Table_Type
### Properties

## TableProperties
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TableReplicationConfiguration
### Properties
* **Role**: string (Required): The ARN of the IAM role S3 Tables assumes to replicate the table.
* **Rules**: [TableReplicationRule](#tablereplicationrule)[] (Required): The replication rules. AWS takes exactly one.

## TableReplicationRule
### Properties
* **Destinations**: [ReplicationDestination](#replicationdestination)[] (Required): The table buckets to replicate the table to.

## Tag
### Properties
* **Key**: string (Required): Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
* **Value**: string (Required): Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.

## Tag
### Properties
* **Key**: string (Required): Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
* **Value**: string (Required): Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.

## Tag
### Properties
* **Key**: string (Required): Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
* **Value**: string (Required): Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.

## TargetObjectKeyFormat
### Properties
* **PartitionedPrefix**: [PartitionedPrefix](#partitionedprefix) (Required)

## UnreferencedFileRemoval
### Properties
* **NoncurrentDays**: int: S3 permanently deletes noncurrent objects after the number of days specified by the NoncurrentDays property.
* **Status**: string: Indicates whether the Unreferenced File Removal maintenance action is enabled.
* **UnreferencedDays**: int: For any object not referenced by your table and older than the UnreferencedDays property, S3 creates a delete marker and marks the object version as noncurrent.

