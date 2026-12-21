# AWS.AppIntegrations @ default

## Resource AWS.AppIntegrations/Application@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AppIntegrations/ApplicationProperties](#awsappintegrationsapplicationproperties) (Required, Identifier): properties of the resource

## Resource AWS.AppIntegrations/DataIntegration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AppIntegrations/DataIntegrationProperties](#awsappintegrationsdataintegrationproperties) (Required, Identifier): properties of the resource

## Resource AWS.AppIntegrations/EventIntegration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AppIntegrations/EventIntegrationProperties](#awsappintegrationseventintegrationproperties) (Required, Identifier): properties of the resource

## Application_ApplicationSourceConfig
### Properties
* **ExternalUrlConfig**: [ExternalUrlConfig](#externalurlconfig)

## ApplicationConfig
### Properties
* **ContactHandling**: [ContactHandling](#contacthandling)

## AuthConfig
### Properties
* **AudienceOverride**: string: The value that Connect Customer uses as the audience (aud) claim of the JSON Web Token (JWT) that it issues. You can specify it only when AuthType is CONNECT_JWT. If you don't specify it, the audience is the AccessUrl of the application. The value can't contain connect.amazonaws.com.
* **AuthType**: string (Required): The type of authentication that Connect Customer uses to call the external application endpoint. Required for A2A_SERVER applications. API_KEY uses the AWS Secrets Manager secret in CredentialProviderIdentifier. CONNECT_JWT issues a short-lived, signed JSON Web Token (JWT) and doesn't need a stored credential.
* **CredentialProviderIdentifier**: string: The ARN of the AWS Secrets Manager secret that stores the credentials. The secret must be accessible to Connect Customer. Required when AuthType is API_KEY. Don't specify it when AuthType is CONNECT_JWT.

## AWS.AppIntegrations/ApplicationProperties
### Properties
* **ApplicationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the application.
* **ApplicationConfig**: [ApplicationConfig](#applicationconfig): The configuration settings for the application. Can't be used when IsService is true.
* **ApplicationSourceConfig**: [Application_ApplicationSourceConfig](#applicationapplicationsourceconfig) (Required): The configuration for where the application should be loaded from.
* **ApplicationType**: string: The type of application.
* **AuthConfig**: [AuthConfig](#authconfig): The authentication settings that Connect Customer uses to call the external application endpoint. Required when ApplicationType is A2A_SERVER.
* **Description**: string: The description of the application.
* **Id**: string (ReadOnly): A unique identifier for the application.
* **IframeConfig**: [IframeConfig](#iframeconfig): The iframe configuration for the application.
* **InitializationTimeout**: int: The maximum time in milliseconds allowed to establish a connection with the workspace. Required when IsService is true.
* **IsService**: bool: Indicates whether the application is a service.
* **LastModifiedRegion**: string (ReadOnly): The region in which the application was last modified.
* **LastModifiedTime**: string (ReadOnly): The last modified time of the application.
* **Name**: string (Required): The name of the application.
* **Namespace**: string (Required): The namespace of the application.
* **Permissions**: string[]: The configuration of events or requests that the application has access to.
* **Tags**: [Tag](#tag)[]: The tags used to organize, track, or control access for this resource.

## AWS.AppIntegrations/DataIntegrationProperties
### Properties
* **DataIntegrationArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the data integration.
* **Description**: string: The data integration description.
* **FileConfiguration**: [FileConfiguration](#fileconfiguration): The configuration for what files should be pulled from the source.
* **Id**: string (ReadOnly, Identifier): The unique identifer of the data integration.
* **KmsKey**: string (Required): The KMS key of the data integration.
* **Name**: string (Required): The name of the data integration.
* **ObjectConfiguration**: [ObjectConfiguration](#objectconfiguration): The configuration for what data should be pulled from the source.
* **ScheduleConfig**: [ScheduleConfig](#scheduleconfig): The name of the data and how often it should be pulled from the source.
* **SourceURI**: string (Required): The URI of the data source.
* **Tags**: [Tag](#tag)[]: The tags (keys and values) associated with the data integration.

## AWS.AppIntegrations/EventIntegrationProperties
### Properties
* **Description**: string: The event integration description.
* **EventBridgeBus**: string (Required): The Amazon Eventbridge bus for the event integration.
* **EventFilter**: [EventFilter](#eventfilter) (Required): The EventFilter (source) associated with the event integration.
* **EventIntegrationArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the event integration.
* **Name**: string (Required, Identifier): The name of the event integration.
* **Tags**: [Tag](#tag)[]: The tags (keys and values) associated with the event integration.

## ContactHandling
### Properties
* **Scope**: string: Indicates whether the application refreshes for each contact or refreshes only with each new browser session.

## DataIntegration_additionalProperties
### Properties
### Additional Properties
* **Additional Properties Type**: string[]

## DataIntegration_Filters
### Properties
### Additional Properties
* **Additional Properties Type**: string[]

## EventFilter
### Properties
* **Source**: string (Required): The source of the events.

## ExternalUrlConfig
### Properties
* **AccessUrl**: string (Required): The URL to access the application.
* **ApprovedOrigins**: string[]: Additional URLs to allow list if different than the access URL.

## FileConfiguration
### Properties
* **Filters**: [DataIntegration_Filters](#dataintegrationfilters): Restrictions for what files should be pulled from the source.
* **Folders**: string[] (Required): Identifiers for the source folders to pull all files from recursively.

## IframeConfig
### Properties
* **Allow**: string[]: The list of features that are allowed in the iframe.
* **Sandbox**: string[]: The list of sandbox attributes for the iframe.

## ObjectConfiguration
### Properties
### Additional Properties
* **Additional Properties Type**: [DataIntegration_additionalProperties](#dataintegrationadditionalproperties)

## ScheduleConfig
### Properties
* **FirstExecutionFrom**: string: The start date for objects to import in the first flow run. Epoch or ISO timestamp format is supported.
* **Object**: string: The name of the object to pull from the data source.
* **ScheduleExpression**: string (Required): How often the data should be pulled from data source.

## Tag
### Properties
* **Key**: string (Required): A key to identify the tag.
* **Value**: string (Required): Corresponding tag value for the key.

## Tag
### Properties
* **Key**: string (Required): A key to identify the tag.
* **Value**: string (Required): Corresponding tag value for the key.

## Tag
### Properties
* **Key**: string (Required): A key to identify the tag.
* **Value**: string (Required): Corresponding tag value for the key.

