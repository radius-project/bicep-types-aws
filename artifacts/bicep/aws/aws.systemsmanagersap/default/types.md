# AWS.SystemsManagerSAP @ default

## Resource AWS.SystemsManagerSAP/Application@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.SystemsManagerSAP/ApplicationProperties](#awssystemsmanagersapapplicationproperties) (Required, Identifier): properties of the resource

## AWS.SystemsManagerSAP/ApplicationProperties
### Properties
* **ApplicationId**: string (Required)
* **ApplicationType**: string (Required)
* **Arn**: string (ReadOnly, Identifier): The ARN of the SSM-SAP application
* **ComponentsInfo**: [ComponentInfo](#componentinfo)[] (WriteOnly): This is an optional parameter for component details to which the SAP ABAP application is attached, such as Web Dispatcher.
* **Credentials**: [Credential](#credential)[] (WriteOnly)
* **DatabaseArn**: string (WriteOnly): The ARN of the SAP HANA database
* **Instances**: string[] (WriteOnly)
* **SapInstanceNumber**: string (WriteOnly)
* **Sid**: string (WriteOnly)
* **Tags**: [Tag](#tag)[]: The tags of a SystemsManagerSAP application.

## ComponentInfo
### Properties
* **ComponentType**: string
* **Ec2InstanceId**: string
* **Sid**: string

## Credential
### Properties
* **CredentialType**: string
* **DatabaseName**: string
* **SecretId**: string

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
* **Value**: string (Required): The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 

