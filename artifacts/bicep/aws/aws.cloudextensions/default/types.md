# AWS.CloudExtensions @ default

## Resource AWS.CloudExtensions/Profile@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.CloudExtensions/ProfileProperties](#awscloudextensionsprofileproperties) (Required, Identifier): properties of the resource

## Resource AWS.CloudExtensions/ProfileEntry@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.CloudExtensions/ProfileEntryProperties](#awscloudextensionsprofileentryproperties) (Required, Identifier): properties of the resource

## Authentication
### Properties
* **ExtensionKey**: [Profile_ExtensionKey](#profileextensionkey): Clients sign their requests with SigV4 using a key the service issues for the interface.
* **None**: bool: Whether clients may interact with the extension interface without authenticating.
* **RuntimeCredentials**: [Profile_RuntimeCredentials](#profileruntimecredentials): Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

## Authentication
### Properties
* **ExtensionKey**: [ProfileEntry_ExtensionKey](#profileentryextensionkey): Clients sign their requests with SigV4 using a key the service issues for the interface.
* **None**: bool: Whether clients may interact with the extension interface without authenticating.
* **RuntimeCredentials**: [ProfileEntry_RuntimeCredentials](#profileentryruntimecredentials): Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

## AWS.CloudExtensions/ProfileEntryProperties
### Properties
* **Approve**: string[]: The capability paths to approve. Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.
* **Approved**: [ProfileEntry_Approved](#profileentryapproved) (ReadOnly): A map of capability paths to their approved specifications.
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the profile entry.
* **Description**: string: A description of the entry.
* **EffectiveSettings**: [ProfileEntry_EffectiveSettings](#profileentryeffectivesettings) (ReadOnly): The setting values in effect for this extension, including any default values applied by the service.
* **ExecutionRole**: string: The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.
* **ExtensionDisplayName**: string (ReadOnly): The display name of the extension this entry references.
* **ExtensionId**: string (Required): The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.
* **Id**: string (ReadOnly): The service-generated profile entry identifier.
* **Inherited**: [ProfileEntry_Inherited](#profileentryinherited) (ReadOnly): The defaults the entry inherits from its profile.
* **Interfaces**: [Interface](#interface)[]: Options for the interfaces the extension declares, one item per interface id.
* **LatestVersion**: string (ReadOnly): The latest released version of the extension.
* **Name**: string: The name of the entry, unique within its profile. Defaults to the name of the extension.
* **ProfileId**: string (Required): The identifier of the profile this entry belongs to.
* **ProfileName**: string (ReadOnly): The name of the profile this entry belongs to.
* **ResolvedVersion**: string (ReadOnly): The extension version the version policy selects.
* **Settings**: [ProfileEntry_Settings](#profileentrysettings) (WriteOnly): The setting values to use for this extension, as free-form JSON. Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.
* **Tags**: [Tag](#tag)[]: Tags to assign to the profile entry.
* **VersionPolicy**: [ProfileEntry_VersionPolicy](#profileentryversionpolicy): Controls which extension version this entry tracks and how it adopts new releases.

## AWS.CloudExtensions/ProfileProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the profile.
* **Description**: string: A human-readable description of the profile's purpose or target environment.
* **EntryCount**: int (ReadOnly): The number of entries in the profile.
* **ExtensionDefaults**: [Profile_ExtensionDefaults](#profileextensiondefaults): Defaults for the entries in this profile. An entry inherits each default it does not set.
* **Id**: string (ReadOnly): The service-generated profile identifier.
* **Name**: string (Required): The profile name, unique in the account and Region.
* **Tags**: [Tag](#tag)[]: Tags to assign to the profile.

## CapabilityDefinition
### Properties
* **Aws**: [ProfileEntry_Aws](#profileentryaws): Permission to call AWS service APIs.
* **Exec**: [ProfileEntry_Exec](#profileentryexec): Permission to execute a host command.
* **Filesystem**: [ProfileEntry_Filesystem](#profileentryfilesystem): Access to the host filesystem.

## InheritedAuthentication
### Properties
* **ExtensionKey**: [InheritedExtensionKey](#inheritedextensionkey): Clients sign their requests with SigV4 using a key the service issued for the profile. The secret key is never returned.
* **None**: bool: Whether clients may interact with the extension interface without authenticating.
* **RuntimeCredentials**: [ProfileEntry_RuntimeCredentials](#profileentryruntimecredentials): Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

## InheritedExtensionKey
### Properties
* **AccessKeyId**: string: The service-generated access key id.

## InheritedHttp
### Properties
* **Authentication**: [InheritedAuthentication](#inheritedauthentication): The authentication inherited for HTTP interfaces.

## Interface
### Properties
* **Http**: [ProfileEntry_Http](#profileentryhttp) (Required): Options for an HTTP interface.
* **InterfaceId**: string (Required): The id of an interface the extension declares.

## Profile_ExtensionDefaults
### Properties
* **ExecutionRole**: string: The IAM role an extension assumes when calling AWS services.
* **InterfaceDefaults**: [Profile_ExtensionDefaults_InterfaceDefaults](#profileextensiondefaultsinterfacedefaults): Defaults for the interfaces of the profile's entries, by interface type.

## Profile_ExtensionDefaults_InterfaceDefaults
### Properties
* **Http**: [Profile_ExtensionDefaults_InterfaceDefaults_Http](#profileextensiondefaultsinterfacedefaultshttp): Defaults for HTTP interfaces.

## Profile_ExtensionDefaults_InterfaceDefaults_Http
### Properties
* **Authentication**: [Authentication](#authentication): How clients authenticate to HTTP interfaces. When omitted, clients sign with the runtime's AWS credentials (RuntimeCredentials).

## Profile_ExtensionKey
### Properties
* **AccessKeyId**: string (ReadOnly): The service-generated access key id.
* **SecretKey**: [Profile_ExtensionKey_SecretKey](#profileextensionkeysecretkey): The secret key, supplied inline or by reference to a Secrets Manager secret. Omit it to have the service generate one.

## Profile_ExtensionKey_SecretKey
### Properties
* **Literal**: string (WriteOnly): The secret key value supplied inline.
* **Reference**: string: The ARN of a Secrets Manager secret holding the secret key.

## Profile_RuntimeCredentials
### Properties

## ProfileEntry_Approved
### Properties
### Additional Properties
* **Additional Properties Type**: [CapabilityDefinition](#capabilitydefinition)

## ProfileEntry_Aws
### Properties
* **Services**: [ProfileEntry_Aws_Services](#profileentryawsservices) (Required): A map of AWS service names to the list of API operations the extension is allowed to invoke.

## ProfileEntry_Aws_Services
### Properties
### Additional Properties
* **Additional Properties Type**: string[]

## ProfileEntry_EffectiveSettings
### Properties
### Additional Properties
* **Additional Properties Type**: any

## ProfileEntry_Exec
### Properties
* **Args**: string[]: Arguments passed to the command.
* **Command**: string (Required): The command to execute.
* **TimeoutInSeconds**: int: Maximum time in seconds the command is allowed to run before being terminated.

## ProfileEntry_ExtensionKey
### Properties
* **AccessKeyId**: string (ReadOnly): The service-generated access key id.
* **SecretKey**: [ProfileEntry_ExtensionKey_SecretKey](#profileentryextensionkeysecretkey): The secret key, supplied inline or by reference to a Secrets Manager secret. Omit it to have the service generate one.

## ProfileEntry_ExtensionKey_SecretKey
### Properties
* **Literal**: string (WriteOnly): The secret key value supplied inline.
* **Reference**: string: The ARN of a Secrets Manager secret holding the secret key.

## ProfileEntry_Filesystem
### Properties
* **AccessMode**: string (Required): The level of filesystem access requested.
* **CreateMode**: string: Controls the visibility of files created by the extension. Required when AccessMode is READ_WRITE.
* **Directory**: string: A base directory path. If provided, grants access to this directory and its contents.
* **Paths**: string[]: Specific file paths to grant access to.

## ProfileEntry_Http
### Properties
* **Authentication**: [Authentication](#authentication): How clients authenticate to the interface. When omitted, the interface uses the profile default.
* **BasePath**: string (ReadOnly): The base path the service serves the interface under, one path segment without a slash.

## ProfileEntry_Inherited
### Properties
* **ExecutionRole**: string: The execution role inherited from the profile.
* **InterfaceDefaults**: [ProfileEntry_Inherited_InterfaceDefaults](#profileentryinheritedinterfacedefaults): The interface defaults inherited from the profile.

## ProfileEntry_Inherited_InterfaceDefaults
### Properties
* **Http**: [InheritedHttp](#inheritedhttp): The defaults for HTTP interfaces.

## ProfileEntry_RuntimeCredentials
### Properties

## ProfileEntry_RuntimeCredentials
### Properties

## ProfileEntry_Settings
### Properties
### Additional Properties
* **Additional Properties Type**: any

## ProfileEntry_VersionPolicy
### Properties
* **UpdateStrategy**: string: The update strategy to use when a new extension version is available.
* **VersionSelector**: string: An optional version selector that constrains which extension versions are eligible.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

