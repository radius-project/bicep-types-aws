# AWS.HealthImaging @ default

## Resource AWS.HealthImaging/Datastore@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.HealthImaging/DatastoreProperties](#awshealthimagingdatastoreproperties) (Identifier): properties of the resource

## AWS.HealthImaging/DatastoreProperties
### Properties
* **CreatedAt**: string (ReadOnly)
* **DatastoreArn**: string (ReadOnly)
* **DatastoreId**: string (ReadOnly, Identifier)
* **DatastoreName**: string
* **DatastoreStatus**: string (ReadOnly)
* **KmsKeyArn**: string
* **Tags**: [Tags](#tags)
* **UpdatedAt**: string (ReadOnly)

## Tags
### Properties
### Additional Properties
* **Additional Properties Type**: string

