# AWS.ServiceCatalogAppRegistry @ default

## Resource AWS.ServiceCatalogAppRegistry/Application@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ServiceCatalogAppRegistry/ApplicationProperties](#awsservicecatalogappregistryapplicationproperties) (Required, Identifier): properties of the resource

## Resource AWS.ServiceCatalogAppRegistry/AttributeGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ServiceCatalogAppRegistry/AttributeGroupProperties](#awsservicecatalogappregistryattributegroupproperties) (Required, Identifier): properties of the resource

## Resource AWS.ServiceCatalogAppRegistry/AttributeGroupAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ServiceCatalogAppRegistry/AttributeGroupAssociationProperties](#awsservicecatalogappregistryattributegroupassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.ServiceCatalogAppRegistry/ResourceAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ServiceCatalogAppRegistry/ResourceAssociationProperties](#awsservicecatalogappregistryresourceassociationproperties) (Required, Identifier): properties of the resource

## AttributeGroup_Attributes
### Properties
### Additional Properties
* **Additional Properties Type**: any

## AWS.ServiceCatalogAppRegistry/ApplicationProperties
### Properties
* **ApplicationName**: string (ReadOnly): The name of the application. 
* **ApplicationTagKey**: string (ReadOnly): The key of the AWS application tag, which is awsApplication. Applications created before 11/13/2023 or applications without the AWS application tag resource group return no value.
* **ApplicationTagValue**: string (ReadOnly): The value of the AWS application tag, which is the identifier of an associated resource. Applications created before 11/13/2023 or applications without the AWS application tag resource group return no value. 
* **Arn**: string (ReadOnly)
* **Description**: string: The description of the application. 
* **Id**: string (ReadOnly, Identifier)
* **Name**: string (Required): The name of the application. 
* **Tags**: [Tags](#tags)

## AWS.ServiceCatalogAppRegistry/AttributeGroupAssociationProperties
### Properties
* **Application**: string (Required): The name or the Id of the Application.
* **ApplicationArn**: string (ReadOnly, Identifier)
* **AttributeGroup**: string (Required): The name or the Id of the AttributeGroup.
* **AttributeGroupArn**: string (ReadOnly, Identifier)

## AWS.ServiceCatalogAppRegistry/AttributeGroupProperties
### Properties
* **Arn**: string (ReadOnly)
* **Attributes**: [AttributeGroup_Attributes](#attributegroupattributes) (Required)
* **Description**: string: The description of the attribute group. 
* **Id**: string (ReadOnly, Identifier)
* **Name**: string (Required): The name of the attribute group. 
* **Tags**: [Tags](#tags)

## AWS.ServiceCatalogAppRegistry/ResourceAssociationProperties
### Properties
* **Application**: string (Required): The name or the Id of the Application.
* **ApplicationArn**: string (ReadOnly, Identifier)
* **Resource**: string (Required): The name or the Id of the Resource.
* **ResourceArn**: string (ReadOnly, Identifier)
* **ResourceType**: string (Required, Identifier): The type of the CFN Resource for now it's enum CFN_STACK.

## Tags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Tags
### Properties
### Additional Properties
* **Additional Properties Type**: string

