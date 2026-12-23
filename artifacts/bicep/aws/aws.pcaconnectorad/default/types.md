# AWS.PCAConnectorAD @ default

## Resource AWS.PCAConnectorAD/Connector@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.PCAConnectorAD/ConnectorProperties](#awspcaconnectoradconnectorproperties) (Required, Identifier): properties of the resource

## Resource AWS.PCAConnectorAD/DirectoryRegistration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.PCAConnectorAD/DirectoryRegistrationProperties](#awspcaconnectoraddirectoryregistrationproperties) (Required, Identifier): properties of the resource

## Resource AWS.PCAConnectorAD/ServicePrincipalName@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.PCAConnectorAD/ServicePrincipalNameProperties](#awspcaconnectoradserviceprincipalnameproperties) (Required, Identifier): properties of the resource

## Resource AWS.PCAConnectorAD/Template@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.PCAConnectorAD/TemplateProperties](#awspcaconnectoradtemplateproperties) (Required, Identifier): properties of the resource

## Resource AWS.PCAConnectorAD/TemplateGroupAccessControlEntry@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.PCAConnectorAD/TemplateGroupAccessControlEntryProperties](#awspcaconnectoradtemplategroupaccesscontrolentryproperties) (Required, Identifier): properties of the resource

## AccessRights
### Properties
* **AutoEnroll**: string
* **Enroll**: string

## AWS.PCAConnectorAD/ConnectorProperties
### Properties
* **CertificateAuthorityArn**: string (Required)
* **ConnectorArn**: string (ReadOnly, Identifier)
* **DirectoryId**: string (Required)
* **Tags**: [Tags](#tags)
* **VpcInformation**: [VpcInformation](#vpcinformation) (Required)

## AWS.PCAConnectorAD/DirectoryRegistrationProperties
### Properties
* **DirectoryId**: string (Required)
* **DirectoryRegistrationArn**: string (ReadOnly, Identifier)
* **Tags**: [Tags](#tags)

## AWS.PCAConnectorAD/ServicePrincipalNameProperties
### Properties
* **ConnectorArn**: string (Required, Identifier)
* **DirectoryRegistrationArn**: string (Required, Identifier)

## AWS.PCAConnectorAD/TemplateGroupAccessControlEntryProperties
### Properties
* **AccessRights**: [AccessRights](#accessrights) (Required, WriteOnly)
* **GroupDisplayName**: string (Required, WriteOnly)
* **GroupSecurityIdentifier**: string (Required, Identifier)
* **TemplateArn**: string (Required, Identifier)

## AWS.PCAConnectorAD/TemplateProperties
### Properties
* **ConnectorArn**: string (Required)
* **Definition**: [TemplateDefinition](#templatedefinition) (Required)
* **Name**: string (Required)
* **ReenrollAllCertificateHolders**: bool (WriteOnly)
* **Tags**: [Tags](#tags)
* **TemplateArn**: string (ReadOnly, Identifier)

## Tags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Tags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Tags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TemplateDefinition
### Properties

## VpcInformation
### Properties
* **IpAddressType**: string
* **SecurityGroupIds**: string[] (Required)

