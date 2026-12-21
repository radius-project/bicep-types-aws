# AWS.S3Vectors @ default

## Resource AWS.S3Vectors/Index@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Vectors/IndexProperties](#awss3vectorsindexproperties) (Required, Identifier): properties of the resource

## Resource AWS.S3Vectors/VectorBucket@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Vectors/VectorBucketProperties](#awss3vectorsvectorbucketproperties) (Identifier): properties of the resource

## Resource AWS.S3Vectors/VectorBucketPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.S3Vectors/VectorBucketPolicyProperties](#awss3vectorsvectorbucketpolicyproperties) (Required, Identifier): properties of the resource

## AWS.S3Vectors/IndexProperties
### Properties
* **CreationTime**: string (ReadOnly)
* **DataType**: string (Required)
* **Dimension**: int (Required)
* **DistanceMetric**: string (Required)
* **EncryptionConfiguration**: [EncryptionConfiguration](#encryptionconfiguration)
* **IndexArn**: string (ReadOnly, Identifier)
* **IndexName**: string
* **MetadataConfiguration**: [MetadataConfiguration](#metadataconfiguration)
* **Tags**: [Tag](#tag)[]: User tags (key-value pairs) to associate with the index.
* **VectorBucketArn**: string
* **VectorBucketName**: string

## AWS.S3Vectors/VectorBucketPolicyProperties
### Properties
* **Policy**: [VectorBucketPolicy_Policy](#vectorbucketpolicypolicy) | string (Required)
* **VectorBucketArn**: string (Identifier)
* **VectorBucketName**: string (WriteOnly)

## AWS.S3Vectors/VectorBucketProperties
### Properties
* **CreationTime**: string (ReadOnly)
* **EncryptionConfiguration**: [EncryptionConfiguration](#encryptionconfiguration)
* **LoggingConfiguration**: [LoggingConfiguration](#loggingconfiguration)
* **Tags**: [Tag](#tag)[]: User tags (key-value pairs) to associate with the vector bucket.
* **VectorBucketArn**: string (ReadOnly, Identifier)
* **VectorBucketName**: string

## EncryptionConfiguration
### Properties
* **KmsKeyArn**: string: AWS Key Management Service (KMS) customer managed key ID to use for the encryption configuration. This parameter is allowed if and only if sseType is set to aws:kms
* **SseType**: string: Defines the server-side encryption type for index encryption configuration. Defaults to the parent vector bucket's encryption settings when unspecified.

## EncryptionConfiguration
### Properties
* **KmsKeyArn**: string: AWS Key Management Service (KMS) customer managed key ID to use for the encryption configuration. This parameter is allowed if and only if sseType is set to aws:kms
* **SseType**: string: The server-side encryption type to use for the encryption configuration of the vector bucket. By default, if you don't specify, all new vectors in Amazon S3 vector buckets use server-side encryption with Amazon S3 managed keys (SSE-S3), specifically AES256.

## LoggingConfiguration
### Properties
* **TargetBucket**: string (Required): The name of the general purpose bucket that logs are delivered to. The bucket must be in the same AWS Region and owned by the same AWS account as the vector bucket. The bucket can't use SSE-KMS or DSSE-KMS default encryption, can't have S3 Object Lock enabled, and can't have Requester Pays enabled. You can deliver logs from multiple vector buckets to the same target bucket. In this case, choose a different TargetPrefix for each vector bucket so that you can tell their log objects apart.
* **TargetObjectKeyFormat**: [TargetObjectKeyFormat](#targetobjectkeyformat) (Required)
* **TargetPrefix**: string (Required): The prefix for the keys of the log objects that are delivered to the target bucket.

## MetadataConfiguration
### Properties
* **NonFilterableMetadataKeys**: string[]: Non-filterable metadata keys allow you to enrich vectors with additional context during storage and retrieval. Unlike default metadata keys, these keys cannot be used as query filters. Non-filterable metadata keys can be retrieved but cannot be searched, queried, or filtered. You can access non-filterable metadata keys of your vectors after finding the vectors.
* **TextSearchConfigurations**: [TextSearchConfiguration](#textsearchconfiguration)[]

## PartitionedPrefix
### Properties
* **PartitionDateSource**: string (Required): The date to use for the log object key partitions. Valid values are EventTime, the time that the requests in the log were made, and DeliveryTime, the time that the log was delivered.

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

## TextSearchConfiguration
### Properties
* **Language**: string
* **MetadataKey**: string (Required)

