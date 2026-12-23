# AWS.SNS @ default

## Resource AWS.SNS/PlatformApplication@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.SNS/PlatformApplicationProperties](#awssnsplatformapplicationproperties) (Required, Identifier): properties of the resource

## Resource AWS.SNS/Subscription@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.SNS/SubscriptionProperties](#awssnssubscriptionproperties) (Required, Identifier): properties of the resource

## Resource AWS.SNS/Topic@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.SNS/TopicProperties](#awssnstopicproperties) (Identifier): properties of the resource

## Resource AWS.SNS/TopicInlinePolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.SNS/TopicInlinePolicyProperties](#awssnstopicinlinepolicyproperties) (Required, Identifier): properties of the resource

## AWS.SNS/PlatformApplicationProperties
### Properties
* **AppleCertificateExpirationDate**: string (ReadOnly): When the APNs certificate expires, for APNs certificate credentials.
* **ApplePlatformBundleID**: string: The bundle ID of the iOS app, for APNs token credentials.
* **ApplePlatformTeamID**: string: The Apple developer team ID, for APNs token credentials.
* **AuthenticationMethod**: string (ReadOnly): How the application authenticates with the push notification service: Token or Certificate for APNs, and Token or Key for Firebase Cloud Messaging.
* **Enabled**: string (ReadOnly): Whether Amazon SNS sends to the application's endpoints, true or false. Amazon SNS turns it off when the push notification service rejects the credentials.
* **EventDeliveryFailure**: string: The ARN of the Amazon SNS topic that gets a notification when a direct publish to an endpoint of the application fails permanently.
* **EventEndpointCreated**: string: The ARN of the Amazon SNS topic that gets a notification when an endpoint is added to the application.
* **EventEndpointDeleted**: string: The ARN of the Amazon SNS topic that gets a notification when an endpoint is deleted from the application.
* **EventEndpointUpdated**: string: The ARN of the Amazon SNS topic that gets a notification when an endpoint of the application changes.
* **FailureFeedbackRoleArn**: string: The ARN of the IAM role Amazon SNS uses to log failed deliveries to Amazon CloudWatch Logs.
* **Name**: string (Identifier): The name of the application, unique within a platform in a region. Generated when left out.
* **Platform**: string (Required, Identifier): The push notification service, such as APNS, APNS_SANDBOX, GCM (Firebase Cloud Messaging), or ADM (Amazon Device Messaging).
* **PlatformApplicationArn**: string (ReadOnly): The ARN of the application.
* **PlatformCredential**: string (Required, WriteOnly): The credential from the push notification service, such as the private key of an APNs certificate, the signing key of an APNs token, or the Firebase Cloud Messaging service account key in JSON. A secret: AWS never returns it. It can't be empty, and AWS keeps it until the application is deleted.
* **PlatformPrincipal**: string (WriteOnly): The principal from the push notification service, such as the APNs SSL certificate, or the APNs signing key ID. Firebase Cloud Messaging has none. AWS never returns it. It can't be empty, except on GCM, and AWS keeps it until the application is deleted.
* **SuccessFeedbackRoleArn**: string: The ARN of the IAM role Amazon SNS uses to log successful deliveries to Amazon CloudWatch Logs.
* **SuccessFeedbackSampleRate**: string: The percentage of successful deliveries to log, from 0 to 100. AWS can't clear it once set.

## AWS.SNS/SubscriptionProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): Arn of the subscription
* **DeliveryPolicy**: [Subscription_DeliveryPolicy](#subscriptiondeliverypolicy) | string: The delivery policy JSON assigned to the subscription. Enables the subscriber to define the message delivery retry strategy in the case of an HTTP/S endpoint subscribed to the topic.
* **Endpoint**: string: The subscription's endpoint. The endpoint value depends on the protocol that you specify. 
* **FilterPolicy**: [Subscription_FilterPolicy](#subscriptionfilterpolicy) | string: The filter policy JSON assigned to the subscription. Enables the subscriber to filter out unwanted messages.
* **FilterPolicyScope**: string: This attribute lets you choose the filtering scope by using one of the following string value types: MessageAttributes (default) and MessageBody.
* **Protocol**: string (Required): The subscription's protocol.
* **RawMessageDelivery**: bool: When set to true, enables raw message delivery. Raw messages don't contain any JSON formatting and can be sent to Amazon SQS and HTTP/S endpoints.
* **RedrivePolicy**: [Subscription_RedrivePolicy](#subscriptionredrivepolicy) | string: When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors are held in the dead-letter queue for further analysis or reprocessing.
* **Region**: string (WriteOnly): For cross-region subscriptions, the region in which the topic resides.If no region is specified, AWS CloudFormation uses the region of the caller as the default.
* **ReplayPolicy**: [Subscription_ReplayPolicy](#subscriptionreplaypolicy) | string: Specifies whether Amazon SNS resends the notification to the subscription when a message's attribute changes.
* **SubscriptionRoleArn**: string: This property applies only to Amazon Data Firehose delivery stream subscriptions.
* **TopicArn**: string (Required): The ARN of the topic to subscribe to.

## AWS.SNS/TopicInlinePolicyProperties
### Properties
* **PolicyDocument**: [TopicInlinePolicy_PolicyDocument](#topicinlinepolicypolicydocument) (Required): A policy document that contains permissions to add to the specified SNS topics.
* **TopicArn**: string (Required, Identifier): The Amazon Resource Name (ARN) of the topic to which you want to add the policy.

## AWS.SNS/TopicProperties
### Properties
* **ArchivePolicy**: [Topic_ArchivePolicy](#topicarchivepolicy): The ``ArchivePolicy`` determines the number of days SNS retains messages in FIFO topics. You can set a retention period ranging from 1 to 365 days. This property is only applicable to FIFO topics; attempting to use it with standard topics will result in a creation failure.
* **ContentBasedDeduplication**: bool: ``ContentBasedDeduplication`` enables deduplication of messages based on their content for FIFO topics. By default, this property is set to false. If you create a FIFO topic with ``ContentBasedDeduplication`` set to false, you must provide a ``MessageDeduplicationId`` for each ``Publish`` action. When set to true, SNS automatically generates a ``MessageDeduplicationId`` using a SHA-256 hash of the message body (excluding message attributes). You can optionally override this generated value by specifying a ``MessageDeduplicationId`` in the ``Publish`` action. Note that this property only applies to FIFO topics; using it with standard topics will cause the creation to fail.
* **DataProtectionPolicy**: [Topic_DataProtectionPolicy](#topicdataprotectionpolicy): The body of the policy document you want to use for this topic.
 You can only add one policy per topic.
 The policy must be in JSON string format.
 Length Constraints: Maximum length of 30,720.
* **DeliveryStatusLogging**: [LoggingConfig](#loggingconfig)[]: The ``DeliveryStatusLogging`` configuration enables you to log the delivery status of messages sent from your Amazon SNS topic to subscribed endpoints with the following supported delivery protocols:
  +  HTTP 
  +  Amazon Kinesis Data Firehose
  +  AWS Lambda
  +  Platform application endpoint
  +  Amazon Simple Queue Service
  
 Once configured, log entries are sent to Amazon CloudWatch Logs.
* **DisplayName**: string: The display name to use for an SNS topic with SMS subscriptions. The display name must be maximum 100 characters long, including hyphens (-), underscores (_), spaces, and tabs.
* **FifoThroughputScope**: string: Specifies the throughput quota and deduplication behavior to apply for the FIFO topic. Valid values are ``Topic`` or ``MessageGroup``.
* **FifoTopic**: bool: Set to true to create a FIFO topic.
* **KmsMasterKeyId**: string: The ID of an AWS managed customer master key (CMK) for SNS or a custom CMK. For more information, see [Key terms](https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms). For more examples, see ``KeyId`` in the *API Reference*.
 This property applies only to [server-side-encryption](https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html).
* **MaximumMessageSize**: int: The maximum payload size, in bytes, for messages published to the topic. Valid values are ``1024`` to ``1048576`` (1 MiB). When this property is not specified, the topic uses the default SNS message size of ``262144`` bytes (256 KiB).
 A topic with ``MaximumMessageSize`` above ``262144`` supports a maximum of 100 subscriptions, all of which must use the SQS, AWS Lambda, or Amazon Data Firehose protocols. For more information, see [Publishing large messages with](https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html) in the *Developer Guide*.
* **SignatureVersion**: string: The signature version corresponds to the hashing algorithm used while creating the signature of the notifications, subscription confirmations, or unsubscribe confirmation messages sent by Amazon SNS. By default, ``SignatureVersion`` is set to ``1``.
* **Subscription**: [Subscription](#subscription)[]: The SNS subscriptions (endpoints) for this topic.
  If you specify the ``Subscription`` property in the ``AWS::SNS::Topic`` resource and it creates an associated subscription resource, the associated subscription is not deleted when the ``AWS::SNS::Topic`` resource is deleted.
* **Tags**: [Tag](#tag)[]: The list of tags to add to a new topic.
  To be able to tag a topic on creation, you must have the ``sns:CreateTopic`` and ``sns:TagResource`` permissions.
* **TopicArn**: string (ReadOnly, Identifier)
* **TopicName**: string: The name of the topic you want to create. Topic names must include only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long. FIFO topic names must end with ``.fifo``.
 If you don't specify a name, CFN generates a unique physical ID and uses that ID for the topic name. For more information, see [Name type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).
  If you specify a name, you can't perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.
* **TracingConfig**: string: Tracing mode of an SNS topic. By default ``TracingConfig`` is set to ``PassThrough``, and the topic passes through the tracing header it receives from an SNS publisher to its subscriptions. If set to ``Active``, SNS will vend X-Ray segment data to topic owner account if the sampled flag in the tracing header is true.

## LoggingConfig
### Properties
* **FailureFeedbackRoleArn**: string: The IAM role ARN to be used when logging failed message deliveries in Amazon CloudWatch.
* **Protocol**: string (Required): Indicates one of the supported protocols for the Amazon SNS topic.
  At least one of the other three ``LoggingConfig`` properties is recommend along with ``Protocol``.
* **SuccessFeedbackRoleArn**: string: The IAM role ARN to be used when logging successful message deliveries in Amazon CloudWatch.
* **SuccessFeedbackSampleRate**: string: The percentage of successful message deliveries to be logged in Amazon CloudWatch. Valid percentage values range from 0 to 100.

## Subscription
### Properties
* **Endpoint**: string (Required): The endpoint that receives notifications from the SNS topic. The endpoint value depends on the protocol that you specify. For more information, see the ``Endpoint`` parameter of the ``Subscribe`` action in the *API Reference*.
* **Protocol**: string (Required): The subscription's protocol. For more information, see the ``Protocol`` parameter of the ``Subscribe`` action in the *API Reference*.

## Tag
### Properties
* **Key**: string (Required): The required key portion of the tag.
* **Value**: string (Required): The optional value portion of the tag.

## Topic_ArchivePolicy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## Topic_DataProtectionPolicy
### Properties
### Additional Properties
* **Additional Properties Type**: any

## TopicInlinePolicy_PolicyDocument
### Properties
### Additional Properties
* **Additional Properties Type**: any

