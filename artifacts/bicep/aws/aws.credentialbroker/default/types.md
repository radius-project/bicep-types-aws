# AWS.CredentialBroker @ default

## Resource AWS.CredentialBroker/CredentialProvider@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.CredentialBroker/CredentialProviderProperties](#awscredentialbrokercredentialproviderproperties) (Required, Identifier): properties of the resource

## Resource AWS.CredentialBroker/CredentialProviderPool@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.CredentialBroker/CredentialProviderPoolProperties](#awscredentialbrokercredentialproviderpoolproperties) (Required, Identifier): properties of the resource

## AWS.CredentialBroker/CredentialProviderPoolProperties
### Properties
* **CreatedAt**: string (ReadOnly)
* **CredentialProviderPoolArn**: string (ReadOnly, Identifier): Amazon Resource Name of a credential provider pool. Service-generated and stable for the life
of the pool. Use it in IAM policies and anywhere an operation accepts a pool identifier.
* **CredentialProviderPoolIdentifier**: string (ReadOnly): Service-generated identifier of a credential provider pool. Opaque and stable for the life of
the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.
* **EncryptionConfiguration**: [EncryptionConfiguration](#encryptionconfiguration)
* **IdentityCenterApplicationArn**: string (ReadOnly)
* **IdentityCenterConfiguration**: [IdentityCenterConfiguration](#identitycenterconfiguration)
* **Name**: string (Required): The name of a credential provider pool. Must be unique among the pools that currently exist in
your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
pool's name becomes available for reuse.
* **Status**: string (ReadOnly): Lifecycle status of a resource. Create, update, and delete are asynchronous: the operation
returns immediately with a transitional status, and the resource reaches `READY` or `FAILED`
on its own. Poll with the matching `Get` operation to observe the transition. New values may
be added over time, so treat an unrecognized value as "still settling" rather than an error.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource. You can specify up to 50 tags.
* **UpdatedAt**: string (ReadOnly)

## AWS.CredentialBroker/CredentialProviderProperties
### Properties
* **CreatedAt**: string (ReadOnly)
* **CredentialProviderArn**: string (ReadOnly, Identifier): Amazon Resource Name of a credential provider. Service-generated and stable for the life of
the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
credential provider identifier.
* **CredentialProviderIdentifier**: string (ReadOnly): Service-generated identifier of a credential provider. Opaque and stable for the life of the
provider, and unique within its parent pool. Accepted anywhere an operation takes a provider
identifier, in place of the provider's ARN.
* **CredentialProviderPoolIdentifier**: string (Required): Service-generated identifier of a credential provider pool. Opaque and stable for the life of
the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.
* **Name**: string (Required): The name of a credential provider. Must be unique among the providers that currently exist in
the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted
provider's name becomes available for reuse.
* **ProviderConfiguration**: [CredentialProviderConfigurationOutput](#credentialproviderconfigurationoutput) (ReadOnly)
* **ProviderConfigurationInput**: [CredentialProviderConfigurationInput](#credentialproviderconfigurationinput) (Required, WriteOnly)
* **ProviderType**: string (ReadOnly): The kind of credential a provider obtains and the configuration it requires. Fixed when the
provider is created and cannot be changed by a later update. New values may be added over
time.
* **Status**: string (ReadOnly): Lifecycle status of a credential provider. Create, update, and delete are asynchronous: the
operation returns immediately with a transitional status, and the provider reaches `READY` or
`FAILED` on its own. Poll `GetCredentialProvider` to observe the transition. New values may be
added over time, so treat an unrecognized value as "still settling" rather than an error.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource. You can specify up to 50 tags.
* **UpdatedAt**: string (ReadOnly)

## CredentialProviderConfigurationInput
### Properties

## CredentialProviderConfigurationOutput
### Properties

## EncryptionConfiguration
### Properties

## IdentityCenterConfiguration
### Properties
* **IdcInstanceArn**: string (Required)

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

