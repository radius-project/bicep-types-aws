# AWS.DSQL @ default

## Resource AWS.DSQL/Cluster@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DSQL/ClusterProperties](#awsdsqlclusterproperties) (Identifier): properties of the resource

## Resource AWS.DSQL/Stream@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DSQL/StreamProperties](#awsdsqlstreamproperties) (Required, Identifier): properties of the resource

## AWS.DSQL/ClusterProperties
### Properties
* **CreationTime**: string (ReadOnly): The time of when the cluster was created in ISO-8601 format.
* **DeletionProtectionEnabled**: bool: Whether deletion protection is enabled in this cluster.
* **EncryptionDetails**: [Cluster_EncryptionDetails](#clusterencryptiondetails) (ReadOnly): The encryption configuration details for the cluster.
* **Endpoint**: string (ReadOnly): The DSQL cluster endpoint.
* **Identifier**: string (ReadOnly, Identifier): The ID of the created cluster.
* **KmsEncryptionKey**: string (WriteOnly): The KMS key that encrypts data on the cluster.
* **MetricGroups**: [MetricGroup](#metricgroup)[]: The Advanced monitoring metric groups to enable on the cluster. Omit to enable none.
* **MultiRegionProperties**: [Cluster_MultiRegionProperties](#clustermultiregionproperties): The Multi-region properties associated to this cluster.
* **PolicyDocument**: string: The IAM policy applied to the cluster resource.
* **PolicyVersion**: string (ReadOnly): The version number of the cluster's resource based policy
* **RecoveryPeriodInDays**: int: The number of days the cluster can be recovered back to, from 0 to 35. 0 turns point-in-time recovery off. If omitted on create, the service default applies; a cluster created from Source gets 0. Removing the property sets it to 0, which turns point-in-time recovery off.
* **ResourceArn**: string (ReadOnly): The Amazon Resource Name (ARN) for the cluster.
* **Source**: [Cluster_Source](#clustersource) (WriteOnly): Creates this cluster from another cluster's data. Keep this property in the template for the life of the cluster: changing or removing it replaces the cluster with a new one, and CloudFormation deletes this cluster unless UpdateReplacePolicy is Retain.
* **Status**: string (ReadOnly): The status of the cluster.
* **Tags**: [Tag](#tag)[]
* **VpcEndpoint**: string (ReadOnly): The DSQL cluster VPC endpoint.
* **VpcEndpointServiceName**: string (ReadOnly): The VPC endpoint service name.

## AWS.DSQL/StreamProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the stream.
* **ClusterIdentifier**: string (Required): The ID of the cluster for which to create the stream.
* **CreationTime**: string (ReadOnly): The timestamp when the stream was created.
* **Format**: string (Required): The format of the stream records.
* **Ordering**: string (Required): The ordering mode for the stream. Determines how change events are ordered when delivered to the target.
* **Status**: string (ReadOnly): The current status of the stream.
* **StreamIdentifier**: string (ReadOnly): The ID of the stream.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this stream.
* **TargetDefinition**: [TargetDefinition](#targetdefinition) (Required): The target for the stream's change data capture records. The target is an Amazon Kinesis data stream.

## Cluster_EncryptionDetails
### Properties
* **EncryptionStatus**: string: The status of encryption for the cluster.
* **EncryptionType**: string: The type of encryption that protects data in the cluster.
* **KmsKeyArn**: string: The Amazon Resource Name (ARN) of the KMS key that encrypts data in the cluster.

## Cluster_MultiRegionProperties
### Properties
* **Clusters**: string[]
* **MultiRegionEnabled**: bool (WriteOnly): Set to true to create a multi-Region cluster.
* **WitnessRegion**: string: The witness region in a multi-region cluster.

## Cluster_Source
### Properties
* **PointInTime**: [PointInTimeSource](#pointintimesource) (Required)

## KinesisTargetDefinition
### Properties
* **RoleArn**: string (Required): The ARN of the IAM role that grants permission to write to the Kinesis stream. This can be a standard role (arn:aws:iam::account-id:role/role-name) or a role with a path prefix (arn:aws:iam::account-id:role/service-role/role-name), such as roles auto-created by the console.
* **StreamArn**: string (Required): The ARN of the Kinesis stream.

## MetricGroup
### Properties
* **MetricGroup**: string (Required): The name of the metric group. Valid values: STATEMENT_STATISTICS.

## PointInTimeSource
### Properties
* **SourceClusterIdentifier**: string (Required): The ID or ARN of the source cluster, in the same account and Region. A deleted cluster that is still inside its recovery window can be a source.
* **Target**: [PointInTimeTarget](#pointintimetarget) (Required)

## PointInTimeTarget
### Properties
* **Timespec**: [Timespec](#timespec)
* **Timestamp**: string: An instant in RFC 3339 format, for example 2026-06-13T18:30:00Z. Fractional seconds are kept to the millisecond.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): Unique tag key, maximum 128 Unicode characters in UTF-8.
* **Value**: string (Required): Tag value, maximum 256 Unicode characters in UTF-8.

## TargetDefinition
### Properties
* **Kinesis**: [KinesisTargetDefinition](#kinesistargetdefinition) (Required): The Amazon Kinesis Data Streams target: the ARN of the Kinesis data stream and the ARN of the IAM role that Aurora DSQL assumes to write to it.

## Timespec
### Properties
* **Nanoseconds**: int: Nanoseconds added to Seconds, from 0 to 999999999. Defaults to 0.
* **Seconds**: int (Required): Whole seconds since 1970-01-01T00:00:00Z.

