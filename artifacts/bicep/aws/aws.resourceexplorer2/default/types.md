# AWS.ResourceExplorer2 @ default

## Resource AWS.ResourceExplorer2/DefaultViewAssociation@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResourceExplorer2/DefaultViewAssociationProperties](#awsresourceexplorer2defaultviewassociationproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResourceExplorer2/Index@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResourceExplorer2/IndexProperties](#awsresourceexplorer2indexproperties) (Required, Identifier): properties of the resource

## Resource AWS.ResourceExplorer2/View@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.ResourceExplorer2/ViewProperties](#awsresourceexplorer2viewproperties) (Required, Identifier): properties of the resource

## AWS.ResourceExplorer2/DefaultViewAssociationProperties
### Properties
* **AssociatedAwsPrincipal**: string (ReadOnly, Identifier): The AWS principal that the default view is associated with, used as the unique identifier for this resource.
* **ViewArn**: string (Required)

## AWS.ResourceExplorer2/IndexProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **IndexState**: string (ReadOnly)
* **Tags**: [TagMap](#tagmap)
* **Type**: string (Required)

## AWS.ResourceExplorer2/ViewProperties
### Properties
* **Filters**: [SearchFilter](#searchfilter)
* **IncludedProperties**: [IncludedProperty](#includedproperty)[]
* **Scope**: string
* **Tags**: [TagMap](#tagmap)
* **ViewArn**: string (ReadOnly, Identifier)
* **ViewName**: string (Required)

## IncludedProperty
### Properties
* **Name**: string (Required)

## SearchFilter
### Properties
* **FilterString**: string (Required)

## TagMap
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TagMap
### Properties
### Additional Properties
* **Additional Properties Type**: string

