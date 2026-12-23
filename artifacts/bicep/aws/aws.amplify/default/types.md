# AWS.Amplify @ default

## Resource AWS.Amplify/App@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Amplify/AppProperties](#awsamplifyappproperties) (Required, Identifier): properties of the resource

## Resource AWS.Amplify/BackendEnvironment@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Amplify/BackendEnvironmentProperties](#awsamplifybackendenvironmentproperties) (Required, Identifier): properties of the resource

## Resource AWS.Amplify/Branch@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Amplify/BranchProperties](#awsamplifybranchproperties) (Required, Identifier): properties of the resource

## Resource AWS.Amplify/Domain@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Amplify/DomainProperties](#awsamplifydomainproperties) (Required, Identifier): properties of the resource

## Resource AWS.Amplify/Jobs@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Amplify/JobsProperties](#awsamplifyjobsproperties) (Required, Identifier): properties of the resource

## Resource AWS.Amplify/Webhook@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Amplify/WebhookProperties](#awsamplifywebhookproperties) (Required, Identifier): properties of the resource

## AutoBranchCreationConfig
### Properties
* **AutoBranchCreationPatterns**: string[]
* **BasicAuthConfig**: [BasicAuthConfig](#basicauthconfig)
* **BuildSpec**: string
* **EnableAutoBranchCreation**: bool
* **EnableAutoBuild**: bool
* **EnablePerformanceMode**: bool
* **EnablePullRequestPreview**: bool
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]
* **Framework**: string
* **PullRequestEnvironmentName**: string
* **Stage**: string

## AWS.Amplify/AppProperties
### Properties
* **AccessToken**: string (WriteOnly)
* **AppId**: string (ReadOnly)
* **AppName**: string (ReadOnly)
* **Arn**: string (ReadOnly, Identifier)
* **AutoBranchCreationConfig**: [AutoBranchCreationConfig](#autobranchcreationconfig) (WriteOnly)
* **BasicAuthConfig**: [BasicAuthConfig](#basicauthconfig) (WriteOnly)
* **BuildSpec**: string
* **CacheConfig**: [CacheConfig](#cacheconfig)
* **ComputeRoleArn**: string
* **CustomHeaders**: string
* **CustomRules**: [CustomRule](#customrule)[]
* **DefaultDomain**: string (ReadOnly)
* **Description**: string
* **EnableBranchAutoDeletion**: bool
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]
* **IAMServiceRole**: string
* **JobConfig**: [JobConfig](#jobconfig)
* **Name**: string (Required)
* **OauthToken**: string (WriteOnly)
* **Platform**: string
* **Repository**: string
* **Tags**: [Tag](#tag)[]

## AWS.Amplify/BackendEnvironmentProperties
### Properties
* **AppId**: string (Required, Identifier): The ID of the Amplify app.
* **BackendEnvironmentArn**: string (ReadOnly): The ARN of the backend environment.
* **DeploymentArtifacts**: string: The name of the deployment artifacts.
* **EnvironmentName**: string (Required, Identifier): The name of the backend environment.
* **StackName**: string: The name of the AWS CloudFormation stack of the backend environment.

## AWS.Amplify/BranchProperties
### Properties
* **AppId**: string (Required)
* **Arn**: string (ReadOnly, Identifier)
* **Backend**: [Backend](#backend)
* **BasicAuthConfig**: [BasicAuthConfig](#basicauthconfig) (WriteOnly)
* **BranchName**: string (Required)
* **BuildSpec**: string
* **ComputeRoleArn**: string
* **Description**: string
* **EnableAutoBuild**: bool
* **EnablePerformanceMode**: bool
* **EnablePullRequestPreview**: bool
* **EnableSkewProtection**: bool
* **EnvironmentVariables**: [EnvironmentVariable](#environmentvariable)[]
* **Framework**: string
* **PullRequestEnvironmentName**: string
* **Stage**: string
* **Tags**: [Tag](#tag)[]

## AWS.Amplify/DomainProperties
### Properties
* **AppId**: string (Required)
* **Arn**: string (ReadOnly, Identifier)
* **AutoSubDomainCreationPatterns**: string[]
* **AutoSubDomainIAMRole**: string
* **Certificate**: [Certificate](#certificate) (ReadOnly)
* **CertificateRecord**: string (ReadOnly)
* **CertificateSettings**: [CertificateSettings](#certificatesettings) (WriteOnly)
* **DomainName**: string (Required)
* **DomainStatus**: string (ReadOnly)
* **EnableAutoSubDomain**: bool
* **StatusReason**: string (ReadOnly)
* **SubDomainSettings**: [SubDomainSetting](#subdomainsetting)[] (Required)
* **UpdateStatus**: string (ReadOnly)

## AWS.Amplify/JobsProperties
### Properties
* **AppId**: string (Required): The unique ID for an Amplify app.
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) for the job.
* **BranchName**: string (Required): The name of the branch to use for the job.
* **CommitId**: string (ReadOnly): The commit ID from a third-party repository provider for the job.
* **CommitTime**: string (ReadOnly): The commit date and time for the job.
* **JobId**: string (ReadOnly): The unique ID for the job.
* **StartTime**: string (ReadOnly): The start date and time for the job.
* **Status**: string (ReadOnly): The current status for the job.

## AWS.Amplify/WebhookProperties
### Properties
* **AppId**: string (WriteOnly): The unique ID for an Amplify app.
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) for the webhook.
* **BranchName**: string (Required): The name for a branch that is part of an Amplify app.
* **Description**: string: The description for a webhook.
* **Tags**: [Tag](#tag)[]: Tags for the webhook.
* **WebhookId**: string (ReadOnly): The unique ID for a webhook.
* **WebhookUrl**: string (ReadOnly): The URL of the webhook.

## Backend
### Properties
* **StackArn**: string

## BasicAuthConfig
### Properties
* **EnableBasicAuth**: bool
* **Password**: string
* **Username**: string

## BasicAuthConfig
### Properties
* **EnableBasicAuth**: bool
* **Password**: string (Required)
* **Username**: string (Required)

## CacheConfig
### Properties
* **Type**: string

## Certificate
### Properties
* **CertificateArn**: string
* **CertificateType**: string
* **CertificateVerificationDNSRecord**: string

## CertificateSettings
### Properties
* **CertificateType**: string
* **CustomCertificateArn**: string

## CustomRule
### Properties
* **Condition**: string
* **Source**: string (Required)
* **Status**: string
* **Target**: string (Required)

## EnvironmentVariable
### Properties
* **Name**: string (Required)
* **Value**: string (Required)

## EnvironmentVariable
### Properties
* **Name**: string (Required)
* **Value**: string (Required)

## JobConfig
### Properties
* **BuildComputeType**: string (Required)

## SubDomainSetting
### Properties
* **BranchName**: string (Required)
* **Prefix**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

## Tag
### Properties
* **Key**: string (Required)
* **Value**: string (Required)

