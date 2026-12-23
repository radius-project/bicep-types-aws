# AWS.Events @ default

## Resource AWS.Events/ApiDestination@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/ApiDestinationProperties](#awseventsapidestinationproperties) (Required, Identifier): properties of the resource

## Resource AWS.Events/Archive@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/ArchiveProperties](#awseventsarchiveproperties) (Required, Identifier): properties of the resource

## Resource AWS.Events/Connection@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/ConnectionProperties](#awseventsconnectionproperties) (Identifier): properties of the resource

## Resource AWS.Events/Endpoint@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/EndpointProperties](#awseventsendpointproperties) (Required, Identifier): properties of the resource

## Resource AWS.Events/EventBus@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/EventBusProperties](#awseventseventbusproperties) (Required, Identifier): properties of the resource

## Resource AWS.Events/EventBusPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/EventBusPolicyProperties](#awseventseventbuspolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.Events/EventSource@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/EventSourceProperties](#awseventseventsourceproperties) (Identifier): properties of the resource

## Resource AWS.Events/Replay@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/ReplayProperties](#awseventsreplayproperties) (Required, Identifier): properties of the resource

## Resource AWS.Events/Rule@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Events/RuleProperties](#awseventsruleproperties) (Identifier): properties of the resource

## ApiKeyAuthParameters
### Properties
* **ApiKeyName**: string (Required)
* **ApiKeyValue**: string (Required, WriteOnly)

## AppSyncParameters
### Properties
* **GraphQLOperation**: string (Required)

## Archive_EventPattern
### Properties
### Additional Properties
* **Additional Properties Type**: any

## AuthParameters
### Properties
* **ApiKeyAuthParameters**: [ApiKeyAuthParameters](#apikeyauthparameters)
* **BasicAuthParameters**: [BasicAuthParameters](#basicauthparameters)
* **ConnectivityParameters**: [ConnectivityParameters](#connectivityparameters)
* **InvocationHttpParameters**: [ConnectionHttpParameters](#connectionhttpparameters) (WriteOnly)
* **OAuthParameters**: [OAuthParameters](#oauthparameters)

## AWS.Events/ApiDestinationProperties
### Properties
* **Arn**: string (ReadOnly): The arn of the api destination.
* **ArnForPolicy**: string (ReadOnly): The arn of the api destination to be used in IAM policies.
* **ConnectionArn**: string (Required): The arn of the connection.
* **Description**: string
* **HttpMethod**: string (Required)
* **InvocationEndpoint**: string (Required): Url endpoint to invoke.
* **InvocationRateLimitPerSecond**: int
* **Name**: string (Identifier): Name of the apiDestination.

## AWS.Events/ArchiveProperties
### Properties
* **ArchiveName**: string (Identifier)
* **Arn**: string (ReadOnly)
* **Description**: string
* **EventPattern**: [Archive_EventPattern](#archiveeventpattern)
* **KmsKeyIdentifier**: string
* **RetentionDays**: int
* **SourceArn**: string (Required)

## AWS.Events/ConnectionProperties
### Properties
* **Arn**: string (ReadOnly): The arn of the connection resource.
* **ArnForPolicy**: string (ReadOnly): The arn of the connection resource to be used in IAM policies.
* **AuthorizationType**: string
* **AuthParameters**: [AuthParameters](#authparameters)
* **Description**: string: Description of the connection.
* **InvocationConnectivityParameters**: [Connection_InvocationConnectivityParameters](#connectioninvocationconnectivityparameters): The private resource the HTTP request will be sent to.
* **KmsKeyIdentifier**: string
* **Name**: string (Identifier): Name of the connection.
* **SecretArn**: string (ReadOnly): The arn of the secrets manager secret created in the customer account.

## AWS.Events/EndpointProperties
### Properties
* **Arn**: string (ReadOnly)
* **Description**: string
* **EndpointId**: string (ReadOnly)
* **EndpointUrl**: string (ReadOnly)
* **EventBuses**: [EndpointEventBus](#endpointeventbus)[] (Required)
* **Name**: string (Identifier)
* **ReplicationConfig**: [ReplicationConfig](#replicationconfig)
* **RoleArn**: string
* **RoutingConfig**: [RoutingConfig](#routingconfig) (Required)
* **State**: string (ReadOnly)
* **StateReason**: string (ReadOnly)

## AWS.Events/EventBusPolicyProperties
### Properties
* **Action**: string (WriteOnly): The action that you are enabling the other account to perform.
* **Condition**: [Condition](#condition) (WriteOnly)
* **EventBusName**: string (Identifier): The name of the event bus associated with the rule. If you omit this, the default event bus is used.
* **Principal**: string (WriteOnly): The 12-digit AWS account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.
* **Statement**: [EventBusPolicy_Statement](#eventbuspolicystatement): A JSON string that describes the permission policy statement. You can include a Policy parameter in the request instead of using the StatementId, Action, Principal, or Condition parameters.
* **StatementId**: string (Required, Identifier): An identifier string for the external account that you are granting permissions to

## AWS.Events/EventBusProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) for the event bus.
* **DeadLetterConfig**: [EventBus_DeadLetterConfig](#eventbusdeadletterconfig): Dead Letter Queue for the event bus.
* **Description**: string: The description of the event bus.
* **EventSourceName**: string (WriteOnly): If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.
* **KmsKeyIdentifier**: string: Kms Key Identifier used to encrypt events at rest in the event bus.
* **LogConfig**: [EventBus_LogConfig](#eventbuslogconfig): The logging configuration settings for vended logs.
* **Name**: string (Required, Identifier): The name of the event bus.
* **Policy**: [EventBus_Policy](#eventbuspolicy) | string: A JSON string that describes the permission policy statement for the event bus.
* **Tags**: [Tag](#tag)[]: Any tags assigned to the event bus.

## AWS.Events/EventSourceProperties
### Properties
* **Arn**: string (Identifier): The ARN of the partner event source.
* **CreatedBy**: string (ReadOnly): The name of the SaaS partner that created the event source.
* **CreationTime**: string (ReadOnly): The date and time that the event source was created.
* **ExpirationTime**: string (ReadOnly): The date and time that the event source will expire if you do not create a matching event bus.
* **Name**: string: The name of the partner event source.
* **State**: string (ReadOnly): The state of the event source.

## AWS.Events/ReplayProperties
### Properties
* **Destination**: [Replay_Destination](#replaydestination) (Required): A ReplayDestination object that includes details about the destination for the replay.
* **EventEndTime**: string (Required): A time stamp for the time to stop replaying events.
* **EventSourceArn**: string (Required): The ARN of the archive to replay events from.
* **EventStartTime**: string (Required): A time stamp for the time to start replaying events.
* **ReplayArn**: string (Identifier): The ARN of the replay.
* **ReplayName**: string (Required): The name of the replay.
* **ReplayStartTime**: string (ReadOnly): A time stamp for the time that the replay started.
* **State**: string (ReadOnly): The current state of the replay.

## AWS.Events/RuleProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The ARN of the rule, such as arn:aws:events:us-east-2:123456789012:rule/example.
* **Description**: string: The description of the rule.
* **EventBusName**: string: The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.
* **EventPattern**: [Rule_EventPattern](#ruleeventpattern) | string: The event pattern of the rule. For more information, see Events and Event Patterns in the Amazon EventBridge User Guide.
* **Name**: string: The name of the rule.
* **RoleArn**: string: The Amazon Resource Name (ARN) of the role that is used for target invocation.
* **RuleName**: string (ReadOnly): The name of the rule, exposed as a read-only attribute for use with Fn::GetAtt.
* **ScheduleExpression**: string: The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see Creating an Amazon EventBridge rule that runs on a schedule.
* **State**: string: The state of the rule.
* **Tags**: [Tag](#tag)[]: Any tags assigned to the event rule.
* **Targets**: [Target](#target)[]: Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule.
Targets are the resources that are invoked when a rule is triggered.

## AwsVpcConfiguration
### Properties
* **AssignPublicIp**: string
* **SecurityGroups**: string[]
* **Subnets**: string[] (Required)

## BasicAuthParameters
### Properties
* **Password**: string (Required, WriteOnly)
* **Username**: string (Required)

## BatchArrayProperties
### Properties
* **Size**: int

## BatchParameters
### Properties
* **ArrayProperties**: [BatchArrayProperties](#batcharrayproperties)
* **JobDefinition**: string (Required)
* **JobName**: string (Required)
* **RetryStrategy**: [BatchRetryStrategy](#batchretrystrategy)

## BatchRetryStrategy
### Properties
* **Attempts**: int

## CapacityProviderStrategyItem
### Properties
* **Base**: int
* **CapacityProvider**: string (Required)
* **Weight**: int

## ClientParameters
### Properties
* **ClientID**: string (Required)
* **ClientSecret**: string (Required, WriteOnly)

## Condition
### Properties
* **Key**: string: Specifies the value for the key. Currently, this must be the ID of the organization.
* **Type**: string: Specifies the type of condition. Currently the only supported value is StringEquals.
* **Value**: string: Specifies the key for the condition. Currently the only supported key is aws:PrincipalOrgID.

## Connection_InvocationConnectivityParameters
### Properties
* **ResourceParameters**: [ResourceParameters](#resourceparameters) (Required)

## ConnectionHttpParameters
### Properties
* **BodyParameters**: [Parameter](#parameter)[]
* **HeaderParameters**: [Parameter](#parameter)[]
* **QueryStringParameters**: [Parameter](#parameter)[]

## ConnectionHttpParameters
### Properties
* **BodyParameters**: [Parameter](#parameter)[] (WriteOnly)
* **HeaderParameters**: [Parameter](#parameter)[] (WriteOnly)
* **QueryStringParameters**: [Parameter](#parameter)[] (WriteOnly)

## ConnectivityParameters
### Properties
* **ResourceParameters**: [ResourceParameters](#resourceparameters) (Required)

## DeadLetterConfig
### Properties
* **Arn**: string (Identifier)

## EcsParameters
### Properties
* **CapacityProviderStrategy**: [CapacityProviderStrategyItem](#capacityproviderstrategyitem)[]
* **EnableECSManagedTags**: bool
* **EnableExecuteCommand**: bool
* **Group**: string
* **LaunchType**: string
* **NetworkConfiguration**: [NetworkConfiguration](#networkconfiguration)
* **PlacementConstraints**: [PlacementConstraint](#placementconstraint)[]
* **PlacementStrategies**: [PlacementStrategy](#placementstrategy)[]
* **PlatformVersion**: string
* **PropagateTags**: string
* **ReferenceId**: string
* **TagList**: [Tag](#tag)[]
* **TaskCount**: int
* **TaskDefinitionArn**: string (Required)

## EndpointEventBus
### Properties
* **EventBusArn**: string (Required)

## EventBus_DeadLetterConfig
### Properties
* **Arn**: string

## EventBus_LogConfig
### Properties
* **IncludeDetail**: string: Configures whether or not to include event detail, input transformer details, target properties, and target input in the applicable log messages.
* **Level**: string: Configures the log level of the EventBus and determines which log messages are sent to Ingestion Hub for delivery.

## EventBusPolicy_Statement
### Properties
### Additional Properties
* **Additional Properties Type**: any

## FailoverConfig
### Properties
* **Primary**: [Primary](#primary) (Required)
* **Secondary**: [Secondary](#secondary) (Required)

## HttpParameters
### Properties
* **HeaderParameters**: [Rule_HeaderParameters](#ruleheaderparameters)
* **PathParameterValues**: string[]
* **QueryStringParameters**: [Rule_QueryStringParameters](#rulequerystringparameters)

## InputTransformer
### Properties
* **InputPathsMap**: [Rule_InputPathsMap](#ruleinputpathsmap)
* **InputTemplate**: string (Required)

## KinesisParameters
### Properties
* **PartitionKeyPath**: string (Required)

## NetworkConfiguration
### Properties
* **AwsVpcConfiguration**: [AwsVpcConfiguration](#awsvpcconfiguration)

## OAuthParameters
### Properties
* **AuthorizationEndpoint**: string (Required)
* **ClientParameters**: [ClientParameters](#clientparameters) (Required)
* **HttpMethod**: string (Required)
* **OAuthHttpParameters**: [ConnectionHttpParameters](#connectionhttpparameters)

## Parameter
### Properties
* **IsValueSecret**: bool
* **Key**: string (Required)
* **Value**: string (Required)

## PlacementConstraint
### Properties
* **Expression**: string
* **Type**: string

## PlacementStrategy
### Properties
* **Field**: string
* **Type**: string

## Primary
### Properties
* **HealthCheck**: string (Required)

## RedshiftDataParameters
### Properties
* **Database**: string (Required)
* **DbUser**: string
* **SecretManagerArn**: string
* **Sql**: string
* **Sqls**: string[]
* **StatementName**: string
* **WithEvent**: bool

## Replay_Destination
### Properties
* **Arn**: string (Required): The ARN of the event bus to replay events to.

## ReplicationConfig
### Properties
* **State**: string (Required)

## ResourceParameters
### Properties
* **ResourceAssociationArn**: string (ReadOnly)
* **ResourceConfigurationArn**: string (Required)

## ResourceParameters
### Properties
* **ResourceAssociationArn**: string (ReadOnly)
* **ResourceConfigurationArn**: string (Required)

## RetryPolicy
### Properties
* **MaximumEventAgeInSeconds**: int
* **MaximumRetryAttempts**: int

## RoutingConfig
### Properties
* **FailoverConfig**: [FailoverConfig](#failoverconfig) (Required)

## Rule_HeaderParameters
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Rule_InputPathsMap
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Rule_QueryStringParameters
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RunCommandParameters
### Properties
* **RunCommandTargets**: [RunCommandTarget](#runcommandtarget)[] (Required)

## RunCommandTarget
### Properties
* **Key**: string (Required)
* **Values**: string[] (Required)

## SageMakerPipelineParameter
### Properties
* **Name**: string (Required)
* **Value**: string (Required)

## SageMakerPipelineParameters
### Properties
* **PipelineParameterList**: [SageMakerPipelineParameter](#sagemakerpipelineparameter)[]

## Secondary
### Properties
* **Route**: string (Required)

## SqsParameters
### Properties
* **MessageGroupId**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string
* **Value**: string

## Target
### Properties
* **AppSyncParameters**: [AppSyncParameters](#appsyncparameters)
* **Arn**: string (Required, Identifier)
* **BatchParameters**: [BatchParameters](#batchparameters)
* **DeadLetterConfig**: [DeadLetterConfig](#deadletterconfig)
* **EcsParameters**: [EcsParameters](#ecsparameters)
* **HttpParameters**: [HttpParameters](#httpparameters)
* **Id**: string (Required)
* **Input**: string
* **InputPath**: string
* **InputTransformer**: [InputTransformer](#inputtransformer)
* **KinesisParameters**: [KinesisParameters](#kinesisparameters)
* **RedshiftDataParameters**: [RedshiftDataParameters](#redshiftdataparameters)
* **RetryPolicy**: [RetryPolicy](#retrypolicy)
* **RoleArn**: string
* **RunCommandParameters**: [RunCommandParameters](#runcommandparameters)
* **SageMakerPipelineParameters**: [SageMakerPipelineParameters](#sagemakerpipelineparameters)
* **SqsParameters**: [SqsParameters](#sqsparameters)

