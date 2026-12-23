# AWS.Transfer @ default

## Resource AWS.Transfer/Access@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/AccessProperties](#awstransferaccessproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/Agreement@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/AgreementProperties](#awstransferagreementproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/Certificate@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/CertificateProperties](#awstransfercertificateproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/Connector@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/ConnectorProperties](#awstransferconnectorproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/HostKey@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/HostKeyProperties](#awstransferhostkeyproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/Profile@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/ProfileProperties](#awstransferprofileproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/Server@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/ServerProperties](#awstransferserverproperties) (Identifier): properties of the resource

## Resource AWS.Transfer/User@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/UserProperties](#awstransferuserproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/WebApp@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/WebAppProperties](#awstransferwebappproperties) (Required, Identifier): properties of the resource

## Resource AWS.Transfer/Workflow@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Transfer/WorkflowProperties](#awstransferworkflowproperties) (Required, Identifier): properties of the resource

## Agreement_CustomDirectories
### Properties
* **FailedFilesDirectory**: string (Required): Specifies a location to store the failed files for an AS2 message.
* **MdnFilesDirectory**: string (Required): Specifies a location to store the MDN file for an AS2 message.
* **PayloadFilesDirectory**: string (Required): Specifies a location to store the payload file for an AS2 message.
* **StatusFilesDirectory**: string (Required): Specifies a location to store the status file for an AS2 message.
* **TemporaryFilesDirectory**: string (Required): Specifies a location to store the temporary processing file for an AS2 message.

## AWS.Transfer/AccessProperties
### Properties
* **ExternalId**: string (Required, Identifier): The security identifier (SID) of the directory group, such as S-1-1-12-1234567890-123456789-1234567890-1234.
* **HomeDirectory**: string: The directory the users land in when they sign in, such as /bucket_name/home/mydirectory.
* **HomeDirectoryMappings**: [HomeDirectoryMapEntry](#homedirectorymapentry)[]: The paths the users see, when HomeDirectoryType is LOGICAL.
* **HomeDirectoryType**: string: PATH, AWS's default, to show the users Amazon S3 or Amazon EFS paths as they are, or LOGICAL to show them HomeDirectoryMappings.
* **Policy**: string: A session policy, as JSON, that scopes down the role's access for the users. Amazon EFS doesn't use it.
* **PosixProfile**: [PosixProfile](#posixprofile)
* **Role**: string (Required, WriteOnly): The ARN of the IAM role that gives the group's users access to the Amazon S3 bucket or Amazon EFS file system. It is write-only, because DescribeAccess may leave it out.
* **ServerId**: string (Required, Identifier): The ID of the server.

## AWS.Transfer/AgreementProperties
### Properties
* **AccessRole**: string (Required): Specifies the access role for the agreement.
* **AgreementId**: string (ReadOnly, Identifier): A unique identifier for the agreement.
* **Arn**: string (ReadOnly): Specifies the unique Amazon Resource Name (ARN) for the agreement.
* **BaseDirectory**: string: Specifies the base directory for the agreement.
* **CustomDirectories**: [Agreement_CustomDirectories](#agreementcustomdirectories): Specifies a separate directory for each type of file to store for an AS2 message.
* **Description**: string: A textual description for the agreement.
* **EnforceMessageSigning**: string: Specifies whether to enforce an AS2 message is signed for this agreement.
* **LocalProfileId**: string (Required): A unique identifier for the local profile.
* **PartnerProfileId**: string (Required): A unique identifier for the partner profile.
* **PreserveFilename**: string: Specifies whether to preserve the filename received for this agreement.
* **ServerId**: string (Required, Identifier): A unique identifier for the server.
* **Status**: string: Specifies the status of the agreement.
* **Tags**: [Tag](#tag)[]: Key-value pairs that can be used to group and search for agreements. Tags are metadata attached to agreements for any purpose.

## AWS.Transfer/CertificateProperties
### Properties
* **ActiveDate**: string: Specifies the active date for the certificate.
* **Arn**: string (ReadOnly): Specifies the unique Amazon Resource Name (ARN) for the agreement.
* **Certificate**: string (Required): Specifies the certificate body to be imported.
* **CertificateChain**: string: Specifies the certificate chain to be imported.
* **CertificateId**: string (ReadOnly, Identifier): A unique identifier for the certificate.
* **Description**: string: A textual description for the certificate.
* **InactiveDate**: string: Specifies the inactive date for the certificate.
* **NotAfterDate**: string (ReadOnly): Specifies the not after date for the certificate.
* **NotBeforeDate**: string (ReadOnly): Specifies the not before date for the certificate.
* **PrivateKey**: string (WriteOnly): Specifies the private key for the certificate.
* **Serial**: string (ReadOnly): Specifies Certificate's serial.
* **Status**: string (ReadOnly): A status description for the certificate.
* **Tags**: [Tag](#tag)[]: Key-value pairs that can be used to group and search for certificates. Tags are metadata attached to certificates for any purpose.
* **Type**: string (ReadOnly): Describing the type of certificate. With or without a private key.
* **Usage**: string (Required): Specifies the usage type for the certificate.

## AWS.Transfer/ConnectorProperties
### Properties
* **AccessRole**: string (Required): Specifies the access role for the connector.
* **Arn**: string (ReadOnly): Specifies the unique Amazon Resource Name (ARN) for the connector.
* **As2Config**: [Connector_As2Config](#connectoras2config): Configuration for an AS2 connector.
* **ConnectorId**: string (ReadOnly, Identifier): A unique identifier for the connector.
* **EgressConfig**: [ConnectorEgressConfig](#connectoregressconfig): Egress configuration for the connector.
* **EgressType**: string: Specifies the egress type for the connector.
* **ErrorMessage**: string (ReadOnly): Detailed error message when Connector in ERRORED status
* **IpAddressType**: string
* **LoggingRole**: string: Specifies the logging role for the connector.
* **SecurityPolicyName**: string: Security policy for SFTP Connector
* **ServiceManagedEgressIpAddresses**: string[] (ReadOnly): The list of egress IP addresses of this connector. These IP addresses are assigned automatically when you create the connector.
* **SftpConfig**: [Connector_SftpConfig](#connectorsftpconfig): Configuration for an SFTP connector.
* **Status**: string (ReadOnly)
* **Tags**: [Tag](#tag)[]: Key-value pairs that can be used to group and search for connectors. Tags are metadata attached to connectors for any purpose.
* **Url**: string: URL for Connector

## AWS.Transfer/HostKeyProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The unique Amazon Resource Name (ARN) for the host key.
* **DateImported**: string (ReadOnly): The date on which the host key was added to the server.
* **Description**: string: The text description for this host key.
* **HostKeyBody**: string (WriteOnly): The private key portion of an SSH key pair. Transfer Family accepts RSA, ECDSA, and ED25519 keys.
* **HostKeyFingerprint**: string (ReadOnly): The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.
* **HostKeyId**: string (ReadOnly): A unique identifier for the host key.
* **KmsKey**: string (WriteOnly): The Amazon Resource Name (ARN) of a customer managed key used to encrypt the Secrets Manager secret that holds the host key. Applies only when StorageType is SECRETS_MANAGER. If omitted, the AWS managed key is used.
* **SecretId**: string (ReadOnly): The Amazon Resource Name (ARN) of the Secrets Manager secret that holds the host key. Returned only when StorageType is SECRETS_MANAGER.
* **ServerId**: string (Required): The identifier of the server that contains the host key.
* **StorageType**: string: The type of storage used for the host key. SERVICE_MANAGED keys are stored within the Transfer Family service. SECRETS_MANAGER keys are stored in an AWS Secrets Manager secret in your account.
* **Tags**: [Tag](#tag)[]: Key-value pairs that can be used to group and search for host keys.
* **Type**: string (ReadOnly): The encryption algorithm that is used for the host key.

## AWS.Transfer/ProfileProperties
### Properties
* **Arn**: string (ReadOnly): Specifies the unique Amazon Resource Name (ARN) for the profile.
* **As2Id**: string (Required): AS2 identifier agreed with a trading partner.
* **CertificateIds**: string[]: List of the certificate IDs associated with this profile to be used for encryption and signing of AS2 messages.
* **ProfileId**: string (ReadOnly, Identifier): A unique identifier for the profile
* **ProfileType**: string (Required): Enum specifying whether the profile is local or associated with a trading partner.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Transfer/ServerProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **As2ServiceManagedEgressIpAddresses**: string[] (ReadOnly): The list of egress IP addresses of this server. These IP addresses are only relevant for servers that use the AS2 protocol. They are used for sending asynchronous MDNs. These IP addresses are assigned automatically when you create an AS2 server. Additionally, if you update an existing server and add the AS2 protocol, static IP addresses are assigned as well.
* **Certificate**: string
* **CreateWithHostKey**: bool (WriteOnly): When this property is `true`, AWS Transfer Family will generate an initial host key for your server, making it immediately available to SFTP clients. When set to `false`, clients will not be able to establish an SFTP session until you import one or more host keys (see AWS::Transfer::HostKey). This property cannot be changed after resource creation. Default: `true`.
* **Domain**: string
* **EndpointDetails**: [EndpointDetails](#endpointdetails)
* **EndpointType**: string
* **IdentityProviderDetails**: [IdentityProviderDetails](#identityproviderdetails)
* **IdentityProviderType**: string
* **IpAddressType**: string
* **LoggingRole**: string
* **PostAuthenticationLoginBanner**: string
* **PreAuthenticationLoginBanner**: string
* **ProtocolDetails**: [ProtocolDetails](#protocoldetails)
* **Protocols**: string[]
* **S3StorageOptions**: [S3StorageOptions](#s3storageoptions)
* **SecurityPolicyName**: string
* **ServerId**: string (ReadOnly)
* **State**: string (ReadOnly)
* **StructuredLogDestinations**: string[]
* **Tags**: [Tag](#tag)[]
* **WorkflowDetails**: [WorkflowDetails](#workflowdetails)

## AWS.Transfer/UserProperties
### Properties
* **Arn**: string (ReadOnly, Identifier)
* **HomeDirectory**: string
* **HomeDirectoryMappings**: [HomeDirectoryMapEntry](#homedirectorymapentry)[]
* **HomeDirectoryType**: string
* **Policy**: string
* **PosixProfile**: [PosixProfile](#posixprofile)
* **Role**: string (Required)
* **ServerId**: string (Required)
* **SshPublicKeys**: string[]: This represents the SSH User Public Keys for CloudFormation resource
* **Tags**: [Tag](#tag)[]
* **UserName**: string (Required)

## AWS.Transfer/WebAppProperties
### Properties
* **AccessEndpoint**: string: The AccessEndpoint is the URL that you provide to your users for them to interact with the Transfer Family web app. You can specify a custom URL or use the default value.
* **Arn**: string (ReadOnly, Identifier): Specifies the unique Amazon Resource Name (ARN) for the web app.
* **EndpointDetails**: [EndpointDetails](#endpointdetails)
* **IdentityProviderDetails**: [IdentityProviderDetails](#identityproviderdetails) (Required)
* **Tags**: [Tag](#tag)[]: Key-value pairs that can be used to group and search for web apps.
* **VpcEndpointId**: string (ReadOnly)
* **WebAppCustomization**: [WebAppCustomization](#webappcustomization)
* **WebAppEndpointPolicy**: string
* **WebAppId**: string (ReadOnly): A unique identifier for the web app.
* **WebAppUnits**: [WebAppUnits](#webappunits)

## AWS.Transfer/WorkflowProperties
### Properties
* **Arn**: string (ReadOnly): Specifies the unique Amazon Resource Name (ARN) for the workflow.
* **Description**: string: A textual description for the workflow.
* **OnExceptionSteps**: [WorkflowStep](#workflowstep)[]: Specifies the steps (actions) to take if any errors are encountered during execution of the workflow.
* **Steps**: [WorkflowStep](#workflowstep)[] (Required): Specifies the details for the steps that are in the specified workflow.
* **StructuredLogDestinations**: string[]: Specifies the log destinations for the workflow.
* **Tags**: [Tag](#tag)[]: Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.
* **WorkflowId**: string (ReadOnly, Identifier): A unique identifier for the workflow.

## Connector_As2Config
### Properties
* **AsyncMdnConfig**: [ConnectorAsyncMdnConfig](#connectorasyncmdnconfig): Configuration for an AS2 connector with ASYNC MDN Response
* **BasicAuthSecretId**: string: ARN or name of the secret in AWS Secrets Manager which contains the credentials for Basic authentication. If empty, Basic authentication is disabled for the AS2 connector
* **Compression**: string: Compression setting for this AS2 connector configuration.
* **EncryptionAlgorithm**: string: Encryption algorithm for this AS2 connector configuration.
* **LocalProfileId**: string: A unique identifier for the local profile.
* **MdnResponse**: string: MDN Response setting for this AS2 connector configuration.
* **MdnSigningAlgorithm**: string: MDN Signing algorithm for this AS2 connector configuration.
* **MessageSubject**: string: The message subject for this AS2 connector configuration.
* **PartnerProfileId**: string: A unique identifier for the partner profile.
* **PreserveContentType**: string: Specifies whether to use the AWS S3 object content-type as the content-type for the AS2 message.
* **SigningAlgorithm**: string: Signing algorithm for this AS2 connector configuration.

## Connector_SftpConfig
### Properties
* **MaxConcurrentConnections**: int: Specifies the number of active connections that your connector can establish with the remote server at the same time.
* **OrderedUserSecretVersionStages**: string[]: Specifies the order in which the connector attempts to use secret versions during authentication. This enables fallback to alternative credentials if the primary version fails.
* **TrustedHostKeys**: string[]: List of public host keys, for the external server to which you are connecting.
* **UserSecretId**: string: ARN or name of the secret in AWS Secrets Manager which contains the SFTP user's private keys or passwords.

## ConnectorAsyncMdnConfig
### Properties
* **ServerIds**: string[] (Required)
* **Url**: string (Required): URL of the server to receive the MDN response on

## ConnectorEgressConfig
### Properties
* **VpcLattice**: [ConnectorVpcLatticeEgressConfig](#connectorvpclatticeegressconfig) (Required)

## ConnectorVpcLatticeEgressConfig
### Properties
* **PortNumber**: int: Port to connect to on the target VPC Lattice resource
* **ResourceConfigurationArn**: string (Required): ARN of the VPC Lattice resource configuration

## EfsInputFileLocation
### Properties
* **FileSystemId**: string: Specifies the EFS filesystem that contains the file.
* **Path**: string: The name assigned to the file when it was created in EFS. You use the object path to retrieve the object.

## EndpointDetails
### Properties
* **AddressAllocationIds**: string[]
* **SecurityGroupIds**: string[]
* **SubnetIds**: string[]
* **VpcEndpointId**: string
* **VpcId**: string

## EndpointDetails
### Properties
* **Vpc**: [Vpc](#vpc)

## HomeDirectoryMapEntry
### Properties
* **Entry**: string (Required): The path the users see.
* **Target**: string (Required): The Amazon S3 or Amazon EFS path the entry shows.
* **Type**: string: FILE for a target that is a file, or DIRECTORY, AWS's default, for a directory.

## HomeDirectoryMapEntry
### Properties
* **Entry**: string (Required)
* **Target**: string (Required)
* **Type**: string

## IdentityProviderDetails
### Properties
* **DirectoryId**: string
* **Function**: string
* **InvocationRole**: string
* **SftpAuthenticationMethods**: string
* **Url**: string

## IdentityProviderDetails
### Properties
* **ApplicationArn**: string (ReadOnly)
* **InstanceArn**: string: The Amazon Resource Name (ARN) for the IAM Identity Center used for the web app.
* **Role**: string: The IAM role in IAM Identity Center used for the web app.

## InputFileLocation
### Properties
* **EfsFileLocation**: [EfsInputFileLocation](#efsinputfilelocation)
* **S3FileLocation**: [S3InputFileLocation](#s3inputfilelocation)

## PosixProfile
### Properties
* **Gid**: int (Required): The POSIX group ID.
* **SecondaryGids**: int[]: The secondary POSIX group IDs.
* **Uid**: int (Required): The POSIX user ID.

## PosixProfile
### Properties
* **Gid**: int (Required)
* **SecondaryGids**: int[]
* **Uid**: int (Required)

## ProtocolDetails
### Properties
* **As2Transports**: string[]
* **PassiveIp**: string
* **ProxyConfig**: [ProxyConfig](#proxyconfig)
* **SetStatOption**: string
* **SftpPorts**: [SftpPortWithOptions](#sftpportwithoptions)[]
* **TlsSessionResumptionMode**: string

## ProxyConfig
### Properties
* **SftpMode**: string

## S3FileLocation
### Properties
* **S3FileLocation**: [S3InputFileLocation](#s3inputfilelocation)

## S3InputFileLocation
### Properties
* **Bucket**: string: Specifies the S3 bucket that contains the file.
* **Key**: string: The name assigned to the file when it was created in S3. You use the object key to retrieve the object.

## S3StorageOptions
### Properties
* **DirectoryListingOptimization**: string

## S3Tag
### Properties
* **Key**: string (Required): The name assigned to the tag that you create.
* **Value**: string (Required): The value that corresponds to the key.

## SftpPortWithOptions
### Properties
* **CommunicationMode**: string
* **SftpPort**: int (Required)

## Tag
### Properties
* **Key**: string (Required): The name assigned to the tag that you create.
* **Value**: string (Required): Contains one or more values that you assigned to the key name you create.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The name assigned to the tag that you create.
* **Value**: string (Required): Contains one or more values that you assigned to the key name you create.

## Tag
### Properties
* **Key**: string (Required): The name assigned to the tag that you create.
* **Value**: string (Required): Contains one or more values that you assigned to the key name you create.

## Tag
### Properties
* **Key**: string (Required): The name assigned to the tag that you create.
* **Value**: string (Required): Contains one or more values that you assigned to the key name you create.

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

## Tag
### Properties
* **Key**: string (Required): The name assigned to the tag that you create.
* **Value**: string (Required): Contains one or more values that you assigned to the key name you create.

## Vpc
### Properties
* **IpAddressType**: string (WriteOnly): The IP address type for the VPC endpoint used by the web app.
* **SecurityGroupIds**: string[] (WriteOnly)
* **SubnetIds**: string[]
* **VpcId**: string

## WebAppCustomization
### Properties
* **FaviconFile**: string: Specifies a favicon to display in the browser tab.
* **LogoFile**: string: Specifies a logo to display on the web app.
* **Title**: string: Specifies a title to display on the web app.

## WebAppUnits
### Properties

## Workflow_CopyStepDetails
### Properties
* **DestinationFileLocation**: [S3FileLocation](#s3filelocation)
* **Name**: string: The name of the step, used as an identifier.
* **OverwriteExisting**: string: A flag that indicates whether or not to overwrite an existing file of the same name. The default is FALSE.
* **SourceFileLocation**: string: Specifies which file to use as input to the workflow step.

## Workflow_CustomStepDetails
### Properties
* **Name**: string: The name of the step, used as an identifier.
* **SourceFileLocation**: string: Specifies which file to use as input to the workflow step.
* **Target**: string: The ARN for the lambda function that is being called.
* **TimeoutSeconds**: int: Timeout, in seconds, for the step.

## Workflow_DecryptStepDetails
### Properties
* **DestinationFileLocation**: [InputFileLocation](#inputfilelocation) (Required)
* **Name**: string: The name of the step, used as an identifier.
* **OverwriteExisting**: string: A flag that indicates whether or not to overwrite an existing file of the same name. The default is FALSE.
* **SourceFileLocation**: string: Specifies which file to use as input to the workflow step.
* **Type**: string (Required): Specifies which encryption method to use.

## Workflow_DeleteStepDetails
### Properties
* **Name**: string: The name of the step, used as an identifier.
* **SourceFileLocation**: string: Specifies which file to use as input to the workflow step.

## Workflow_TagStepDetails
### Properties
* **Name**: string: The name of the step, used as an identifier.
* **SourceFileLocation**: string: Specifies which file to use as input to the workflow step.
* **Tags**: [S3Tag](#s3tag)[]: Array that contains from 1 to 10 key/value pairs.

## WorkflowDetail
### Properties
* **ExecutionRole**: string (Required)
* **WorkflowId**: string (Required)

## WorkflowDetails
### Properties
* **OnPartialUpload**: [WorkflowDetail](#workflowdetail)[]
* **OnUpload**: [WorkflowDetail](#workflowdetail)[]

## WorkflowStep
### Properties
* **CopyStepDetails**: [Workflow_CopyStepDetails](#workflowcopystepdetails): Details for a step that performs a file copy.
* **CustomStepDetails**: [Workflow_CustomStepDetails](#workflowcustomstepdetails): Details for a step that invokes a lambda function.
* **DecryptStepDetails**: [Workflow_DecryptStepDetails](#workflowdecryptstepdetails): Details for a step that performs a file decryption.
* **DeleteStepDetails**: [Workflow_DeleteStepDetails](#workflowdeletestepdetails): Details for a step that deletes the file.
* **TagStepDetails**: [Workflow_TagStepDetails](#workflowtagstepdetails): Details for a step that creates one or more tags.
* **Type**: string

