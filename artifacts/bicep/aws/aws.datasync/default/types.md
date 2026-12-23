# AWS.DataSync @ default

## Resource AWS.DataSync/Agent@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/AgentProperties](#awsdatasyncagentproperties) (Identifier): properties of the resource

## Resource AWS.DataSync/LocationAzureBlob@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationAzureBlobProperties](#awsdatasynclocationazureblobproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationEFS@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationEFSProperties](#awsdatasynclocationefsproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationFSxLustre@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationFSxLustreProperties](#awsdatasynclocationfsxlustreproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationFSxONTAP@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationFSxONTAPProperties](#awsdatasynclocationfsxontapproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationFSxOpenZFS@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationFSxOpenZFSProperties](#awsdatasynclocationfsxopenzfsproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationFSxWindows@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationFSxWindowsProperties](#awsdatasynclocationfsxwindowsproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationHDFS@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationHDFSProperties](#awsdatasynclocationhdfsproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationNFS@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationNFSProperties](#awsdatasynclocationnfsproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationObjectStorage@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationObjectStorageProperties](#awsdatasynclocationobjectstorageproperties) (Identifier): properties of the resource

## Resource AWS.DataSync/LocationS3@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationS3Properties](#awsdatasynclocations3properties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/LocationSMB@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/LocationSMBProperties](#awsdatasynclocationsmbproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/Task@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/TaskProperties](#awsdatasynctaskproperties) (Required, Identifier): properties of the resource

## Resource AWS.DataSync/TaskExecution@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.DataSync/TaskExecutionProperties](#awsdatasynctaskexecutionproperties) (Identifier): properties of the resource

## AWS.DataSync/AgentProperties
### Properties
* **ActivationKey**: string (WriteOnly): Activation key of the Agent.
* **AgentArn**: string (ReadOnly, Identifier): The DataSync Agent ARN.
* **AgentName**: string: The name configured for the agent. Text reference used to identify the agent in the console.
* **EndpointType**: string (ReadOnly): The service endpoints that the agent will connect to.
* **SecurityGroupArns**: string[]: The ARNs of the security group used to protect your data transfer task subnets.
* **SubnetArns**: string[]: The ARNs of the subnets in which DataSync will create elastic network interfaces for each data transfer task.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **VpcEndpointId**: string: The ID of the VPC endpoint that the agent has access to.

## AWS.DataSync/LocationAzureBlobProperties
### Properties
* **AgentArns**: string[]: Specifies the Amazon Resource Name (ARN) of the DataSync agent that can connect with your Azure Blob Storage container. If you are setting up an agentless cross-cloud transfer, you do not need to specify a value for this parameter.
* **AzureAccessTier**: string: Specifies an access tier for the objects you're transferring into your Azure Blob Storage container.
* **AzureBlobAuthenticationType**: string (Required): The specific authentication type that you want DataSync to use to access your Azure Blob Container.
* **AzureBlobContainerUrl**: string (WriteOnly): The URL of the Azure Blob container that was described.
* **AzureBlobSasConfiguration**: [AzureBlobSasConfiguration](#azureblobsasconfiguration) (WriteOnly)
* **AzureBlobType**: string: Specifies a blob type for the objects you're transferring into your Azure Blob Storage container.
* **CmkSecretConfig**: [CmkSecretConfig](#cmksecretconfig)
* **CustomSecretConfig**: [CustomSecretConfig](#customsecretconfig)
* **FederatedIdentity**: [AzureFederatedIdentityConfig](#azurefederatedidentityconfig)
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Azure Blob Location that is created.
* **LocationUri**: string (ReadOnly): The URL of the Azure Blob Location that was described.
* **ManagedSecretConfig**: [ManagedSecretConfig](#managedsecretconfig) (ReadOnly)
* **Subdirectory**: string (WriteOnly): The subdirectory in the Azure Blob Container that is used to read data from the Azure Blob Source Location.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationEFSProperties
### Properties
* **AccessPointArn**: string: The Amazon Resource Name (ARN) for the Amazon EFS Access point that DataSync uses when accessing the EFS file system.
* **Ec2Config**: [Ec2Config](#ec2config) (Required)
* **EfsFilesystemArn**: string (WriteOnly): The Amazon Resource Name (ARN) for the Amazon EFS file system.
* **FileSystemAccessRoleArn**: string: The Amazon Resource Name (ARN) of the AWS IAM role that the DataSync will assume when mounting the EFS file system.
* **InTransitEncryption**: string: Protocol that is used for encrypting the traffic exchanged between the DataSync Agent and the EFS file system.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Amazon EFS file system location that is created.
* **LocationUri**: string (ReadOnly): The URL of the EFS location that was described.
* **Subdirectory**: string (WriteOnly): A subdirectory in the location's path. This subdirectory in the EFS file system is used to read data from the EFS source location or write data to the EFS destination.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationFSxLustreProperties
### Properties
* **FsxFilesystemArn**: string (WriteOnly): The Amazon Resource Name (ARN) for the FSx for Lustre file system.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Amazon FSx for Lustre file system location that is created.
* **LocationUri**: string (ReadOnly): The URL of the FSx for Lustre location that was described.
* **SecurityGroupArns**: string[] (Required): The ARNs of the security groups that are to use to configure the FSx for Lustre file system.
* **Subdirectory**: string (WriteOnly): A subdirectory in the location's path.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationFSxONTAPProperties
### Properties
* **FsxFilesystemArn**: string (ReadOnly): The Amazon Resource Name (ARN) for the FSx ONAP file system.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Amazon FSx ONTAP file system location that is created.
* **LocationUri**: string (ReadOnly): The URL of the FSx ONTAP file system that was described.
* **Protocol**: [Protocol](#protocol)
* **SecurityGroupArns**: string[] (Required): The ARNs of the security groups that are to use to configure the FSx ONTAP file system.
* **StorageVirtualMachineArn**: string (Required): The Amazon Resource Name (ARN) for the FSx ONTAP SVM.
* **Subdirectory**: string (WriteOnly): A subdirectory in the location's path.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationFSxOpenZFSProperties
### Properties
* **FsxFilesystemArn**: string (WriteOnly): The Amazon Resource Name (ARN) for the FSx OpenZFS file system.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Amazon FSx OpenZFS file system location that is created.
* **LocationUri**: string (ReadOnly): The URL of the FSx OpenZFS that was described.
* **Protocol**: [Protocol](#protocol) (Required)
* **SecurityGroupArns**: string[] (Required): The ARNs of the security groups that are to use to configure the FSx OpenZFS file system.
* **Subdirectory**: string (WriteOnly): A subdirectory in the location's path.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationFSxWindowsProperties
### Properties
* **CmkSecretConfig**: [CmkSecretConfig](#cmksecretconfig)
* **CustomSecretConfig**: [CustomSecretConfig](#customsecretconfig)
* **Domain**: string: The name of the Windows domain that the FSx for Windows server belongs to.
* **FsxFilesystemArn**: string (WriteOnly): The Amazon Resource Name (ARN) for the FSx for Windows file system.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Amazon FSx for Windows file system location that is created.
* **LocationUri**: string (ReadOnly): The URL of the FSx for Windows location that was described.
* **ManagedSecretConfig**: [ManagedSecretConfig](#managedsecretconfig) (ReadOnly)
* **Password**: string (WriteOnly): The password of the user who has the permissions to access files and folders in the FSx for Windows file system.
* **SecurityGroupArns**: string[] (Required): The ARNs of the security groups that are to use to configure the FSx for Windows file system.
* **Subdirectory**: string (WriteOnly): A subdirectory in the location's path.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **User**: string (Required): The user who has the permissions to access files and folders in the FSx for Windows file system.

## AWS.DataSync/LocationHDFSProperties
### Properties
* **AgentArns**: string[] (Required): ARN(s) of the agent(s) to use for an HDFS location.
* **AuthenticationType**: string (Required): The authentication mode used to determine identity of user.
* **BlockSize**: int: Size of chunks (blocks) in bytes that the data is divided into when stored in the HDFS cluster.
* **CmkSecretConfig**: [CmkSecretConfig](#cmksecretconfig)
* **CustomSecretConfig**: [CustomSecretConfig](#customsecretconfig)
* **KerberosKeytab**: string (WriteOnly): The Base64 string representation of the Keytab file.
* **KerberosKrb5Conf**: string (WriteOnly): The string representation of the Krb5Conf file, or the presigned URL to access the Krb5.conf file within an S3 bucket.
* **KerberosPrincipal**: string: The unique identity, or principal, to which Kerberos can assign tickets.
* **KmsKeyProviderUri**: string: The identifier for the Key Management Server where the encryption keys that encrypt data inside HDFS clusters are stored.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the HDFS location.
* **LocationUri**: string (ReadOnly): The URL of the HDFS location that was described.
* **ManagedSecretConfig**: [ManagedSecretConfig](#managedsecretconfig) (ReadOnly)
* **NameNodes**: [NameNode](#namenode)[] (Required): An array of Name Node(s) of the HDFS location.
* **QopConfiguration**: [QopConfiguration](#qopconfiguration)
* **ReplicationFactor**: int: Number of copies of each block that exists inside the HDFS cluster.
* **SimpleUser**: string: The user name that has read and write permissions on the specified HDFS cluster.
* **Subdirectory**: string (WriteOnly): The subdirectory in HDFS that is used to read data from the HDFS source location or write data to the HDFS destination.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationNFSProperties
### Properties
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the NFS location.
* **LocationUri**: string (ReadOnly): The URL of the NFS location that was described.
* **MountOptions**: [MountOptions](#mountoptions)
* **OnPremConfig**: [OnPremConfig](#onpremconfig) (Required)
* **ServerHostname**: string (WriteOnly): The name of the NFS server. This value is the IP address or DNS name of the NFS server.
* **Subdirectory**: string (WriteOnly): The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationObjectStorageProperties
### Properties
* **AccessKey**: string: Optional. The access key is used if credentials are required to access the self-managed object storage server.
* **AgentArns**: string[]: Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can connect with your object storage system. If you are setting up an agentless cross-cloud transfer, you do not need to specify a value for this parameter.
* **BucketName**: string (WriteOnly): The name of the bucket on the self-managed object storage server.
* **CmkSecretConfig**: [CmkSecretConfig](#cmksecretconfig)
* **CustomSecretConfig**: [CustomSecretConfig](#customsecretconfig)
* **FederatedIdentity**: [ObjectStorageFederatedIdentityConfig](#objectstoragefederatedidentityconfig)
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the location that is created.
* **LocationUri**: string (ReadOnly): The URL of the object storage location that was described.
* **ManagedSecretConfig**: [ManagedSecretConfig](#managedsecretconfig) (ReadOnly)
* **SecretKey**: string (WriteOnly): Optional. The secret key is used if credentials are required to access the self-managed object storage server.
* **ServerCertificate**: string: X.509 PEM content containing a certificate authority or chain to trust.
* **ServerHostname**: string (WriteOnly): The name of the self-managed object storage server. This value is the IP address or Domain Name Service (DNS) name of the object storage server.
* **ServerPort**: int: The port that your self-managed server accepts inbound network traffic on.
* **ServerProtocol**: string: The protocol that the object storage server uses to communicate.
* **Subdirectory**: string (WriteOnly): The subdirectory in the self-managed object storage server that is used to read data from.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationS3Properties
### Properties
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the Amazon S3 bucket location.
* **LocationUri**: string (ReadOnly): The URL of the S3 location that was described.
* **S3BucketArn**: string (WriteOnly): The Amazon Resource Name (ARN) of the Amazon S3 bucket.
* **S3Config**: [S3Config](#s3config) (Required)
* **S3StorageClass**: string: The Amazon S3 storage class you want to store your files in when this location is used as a task destination.
* **Subdirectory**: string (WriteOnly): A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.DataSync/LocationSMBProperties
### Properties
* **AgentArns**: string[] (Required): The Amazon Resource Names (ARNs) of agents to use for a Simple Message Block (SMB) location.
* **AuthenticationType**: string: The authentication mode used to determine identity of user.
* **CmkSecretConfig**: [CmkSecretConfig](#cmksecretconfig)
* **CustomSecretConfig**: [CustomSecretConfig](#customsecretconfig)
* **DnsIpAddresses**: string[]: Specifies the IPv4 addresses for the DNS servers that your SMB file server belongs to. This parameter applies only if AuthenticationType is set to KERBEROS. If you have multiple domains in your environment, configuring this parameter makes sure that DataSync connects to the right SMB file server.
* **Domain**: string: The name of the Windows domain that the SMB server belongs to.
* **KerberosKeytab**: string (WriteOnly): The Base64 string representation of the Keytab file. Specifies your Kerberos key table (keytab) file, which includes mappings between your service principal name (SPN) and encryption keys. To avoid task execution errors, make sure that the SPN in the keytab file matches exactly what you specify for KerberosPrincipal and in your krb5.conf file.
* **KerberosKrb5Conf**: string (WriteOnly): The string representation of the Krb5Conf file, or the presigned URL to access the Krb5.conf file within an S3 bucket. Specifies a Kerberos configuration file (krb5.conf) that defines your Kerberos realm configuration. To avoid task execution errors, make sure that the service principal name (SPN) in the krb5.conf file matches exactly what you specify for KerberosPrincipal and in your keytab file.
* **KerberosPrincipal**: string: Specifies a service principal name (SPN), which is an identity in your Kerberos realm that has permission to access the files, folders, and file metadata in your SMB file server. SPNs are case sensitive and must include a prepended cifs/. For example, an SPN might look like cifs/kerberosuser@EXAMPLE.COM. Your task execution will fail if the SPN that you provide for this parameter doesn't match exactly what's in your keytab or krb5.conf files.
* **LocationArn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the SMB location that is created.
* **LocationUri**: string (ReadOnly): The URL of the SMB location that was described.
* **ManagedSecretConfig**: [ManagedSecretConfig](#managedsecretconfig) (ReadOnly)
* **MountOptions**: [MountOptions](#mountoptions)
* **Password**: string (WriteOnly): The password of the user who can mount the share and has the permissions to access files and folders in the SMB share.
* **ServerHostname**: string (WriteOnly): The name of the SMB server. This value is the IP address or Domain Name Service (DNS) name of the SMB server.
* **Subdirectory**: string (WriteOnly): The subdirectory in the SMB file system that is used to read data from the SMB source location or write data to the SMB destination
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **User**: string: The user who can mount the share, has the permissions to access files and folders in the SMB share.

## AWS.DataSync/TaskExecutionProperties
### Properties
* **BytesCompressed**: int (ReadOnly): The number of physical bytes transferred over the network after compression.
* **BytesTransferred**: int (ReadOnly): The number of bytes sent to the network before compression.
* **BytesWritten**: int (ReadOnly): The number of logical bytes written to the destination.
* **EstimatedBytesToTransfer**: int (ReadOnly): The estimated number of bytes to transfer.
* **EstimatedFilesToDelete**: int (ReadOnly): The estimated number of files to delete at the destination.
* **EstimatedFilesToTransfer**: int (ReadOnly): The estimated number of files to transfer.
* **FilesDeleted**: int (ReadOnly): The number of files deleted at the destination.
* **FilesPrepared**: int (ReadOnly): The number of files prepared.
* **FilesSkipped**: int (ReadOnly): The number of files skipped.
* **FilesTransferred**: int (ReadOnly): The number of files transferred.
* **FilesVerified**: int (ReadOnly): The number of files verified.
* **OverrideOptions**: [Options](#options) (ReadOnly)
* **StartTime**: string (ReadOnly): The time the task execution started.
* **Status**: string (ReadOnly): The status of the task execution.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **TaskArn**: string: The ARN of the task that was executed.
* **TaskExecutionArn**: string (Identifier): The ARN of the task execution.
* **TaskMode**: string (ReadOnly): The task mode used for the execution.

## AWS.DataSync/TaskProperties
### Properties
* **CloudWatchLogGroupArn**: string: The ARN of the Amazon CloudWatch log group that is used to monitor and log events in the task.
* **DestinationLocationArn**: string (Required): The ARN of an AWS storage resource's location.
* **DestinationNetworkInterfaceArns**: string[] (ReadOnly)
* **Excludes**: [FilterRule](#filterrule)[]
* **Includes**: [FilterRule](#filterrule)[]
* **ManifestConfig**: [ManifestConfig](#manifestconfig)
* **Name**: string: The name of a task. This value is a text reference that is used to identify the task in the console.
* **Options**: [Options](#options)
* **Schedule**: [TaskSchedule](#taskschedule)
* **SourceLocationArn**: string (Required): The ARN of the source location for the task.
* **SourceNetworkInterfaceArns**: string[] (ReadOnly)
* **Status**: string (ReadOnly): The status of the task that was described.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **TaskArn**: string (ReadOnly, Identifier): The ARN of the task.
* **TaskMode**: string: Specifies the task mode for the task.
* **TaskReportConfig**: [TaskReportConfig](#taskreportconfig)

## AzureBlobSasConfiguration
### Properties
* **AzureBlobSasToken**: string (Required): Specifies the shared access signature (SAS) token, which indicates the permissions DataSync needs to access your Azure Blob Storage container.

## AzureFederatedIdentityConfig
### Properties
* **AwsIamRole**: string: Specifies the ARN of the AWS Identity and Access Management (IAM) role that DataSync assumes to mint the OIDC token used to authenticate with the identity provider.
* **AzureOidc**: [AzureOidcConfig](#azureoidcconfig)

## AzureOidcConfig
### Properties
* **ClientId**: string (Required): Specifies the client ID of the Microsoft Entra (Azure AD) identity that DataSync uses to obtain an access token.
* **TenantId**: string (Required): Specifies the Microsoft Entra (Azure AD) tenant ID that the identity belongs to.

## CmkSecretConfig
### Properties
* **KmsKeyArn**: string: Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.
* **SecretArn**: string (ReadOnly): Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.

## CmkSecretConfig
### Properties
* **KmsKeyArn**: string: Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.
* **SecretArn**: string (ReadOnly): Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.

## CmkSecretConfig
### Properties
* **KmsKeyArn**: string: Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.
* **SecretArn**: string (ReadOnly): Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.

## CmkSecretConfig
### Properties
* **KmsKeyArn**: string: Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.
* **SecretArn**: string (ReadOnly): Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.

## CmkSecretConfig
### Properties
* **KmsKeyArn**: string: Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.
* **SecretArn**: string (ReadOnly): Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.

## CmkSecretConfig
### Properties
* **KmsKeyArn**: string: Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.
* **SecretArn**: string (ReadOnly): Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.

## CustomSecretConfig
### Properties
* **SecretAccessRoleArn**: string (Required): Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.
* **SecretArn**: string (Required): Specifies the ARN for a customer created AWS Secrets Manager secret.

## CustomSecretConfig
### Properties
* **SecretAccessRoleArn**: string (Required): Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.
* **SecretArn**: string (Required): Specifies the ARN for a customer created AWS Secrets Manager secret.

## CustomSecretConfig
### Properties
* **SecretAccessRoleArn**: string (Required): Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.
* **SecretArn**: string (Required): Specifies the ARN for a customer created AWS Secrets Manager secret.

## CustomSecretConfig
### Properties
* **SecretAccessRoleArn**: string (Required): Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.
* **SecretArn**: string (Required): Specifies the ARN for a customer created AWS Secrets Manager secret.

## CustomSecretConfig
### Properties
* **SecretAccessRoleArn**: string (Required): Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.
* **SecretArn**: string (Required): Specifies the ARN for a customer created AWS Secrets Manager secret.

## CustomSecretConfig
### Properties
* **SecretAccessRoleArn**: string (Required): Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.
* **SecretArn**: string (Required): Specifies the ARN for a customer created AWS Secrets Manager secret.

## Ec2Config
### Properties
* **SecurityGroupArns**: string[] (Required): The Amazon Resource Names (ARNs) of the security groups that are configured for the Amazon EC2 resource.
* **SubnetArn**: string (Required): The ARN of the subnet that DataSync uses to access the target EFS file system.

## FilterRule
### Properties
* **FilterType**: string: The type of filter rule to apply. AWS DataSync only supports the SIMPLE_PATTERN rule type.
* **Value**: string: A single filter string that consists of the patterns to include or exclude. The patterns are delimited by "|".

## GoogleOidcConfig
### Properties
* **IdentityPoolName**: string (Required): The name of the Google Cloud workload identity pool that DataSync federates with.
* **IdentityProviderName**: string (Required): The name of the OIDC identity provider configured in the Google Cloud workload identity pool.
* **ProjectName**: string (Required): The human-readable Google Cloud project name.
* **ProjectNumber**: string (Required): The numeric Google Cloud project ID, as a string.

## ManagedSecretConfig
### Properties
* **SecretArn**: string (Required): Specifies the ARN for an AWS Secrets Manager secret.

## ManagedSecretConfig
### Properties
* **SecretArn**: string (Required): Specifies the ARN for an AWS Secrets Manager secret.

## ManagedSecretConfig
### Properties
* **SecretArn**: string (Required): Specifies the ARN for an AWS Secrets Manager secret.

## ManagedSecretConfig
### Properties
* **SecretArn**: string (Required): Specifies the ARN for an AWS Secrets Manager secret.

## ManagedSecretConfig
### Properties
* **SecretArn**: string (Required): Specifies the ARN for an AWS Secrets Manager secret.

## ManagedSecretConfig
### Properties
* **SecretArn**: string (Required): Specifies the ARN for an AWS Secrets Manager secret.

## ManifestConfig
### Properties
* **Action**: string: Specifies what DataSync uses the manifest for.
* **Format**: string: Specifies the file format of your manifest.
* **Source**: [Task_Source](#tasksource) (Required): Specifies the manifest that you want DataSync to use and where it's hosted.

## ManifestConfigSourceS3
### Properties
* **BucketAccessRoleArn**: string: Specifies the AWS Identity and Access Management (IAM) role that allows DataSync to access your manifest.
* **ManifestObjectPath**: string: Specifies the Amazon S3 object key of your manifest.
* **ManifestObjectVersionId**: string: Specifies the object version ID of the manifest that you want DataSync to use.
* **S3BucketArn**: string: Specifies the Amazon Resource Name (ARN) of the S3 bucket where you're hosting your manifest.

## MountOptions
### Properties
* **Version**: string: The specific NFS version that you want DataSync to use to mount your NFS share.

## MountOptions
### Properties
* **Version**: string: The specific NFS version that you want DataSync to use to mount your NFS share.

## MountOptions
### Properties
* **Version**: string: The specific SMB version that you want DataSync to use to mount your SMB share.

## NameNode
### Properties
* **Hostname**: string (Required): The DNS name or IP address of the Name Node in the customer's on premises HDFS cluster.
* **Port**: int (Required): The port on which the Name Node is listening on for client requests.

## NFS
### Properties
* **MountOptions**: [NfsMountOptions](#nfsmountoptions) (Required)

## NFS
### Properties
* **MountOptions**: [MountOptions](#mountoptions) (Required)

## NfsMountOptions
### Properties
* **Version**: string: The specific NFS version that you want DataSync to use to mount your NFS share.

## ObjectStorageExternalIdentityConfig
### Properties
* **GoogleOidc**: [GoogleOidcConfig](#googleoidcconfig)

## ObjectStorageFederatedIdentityConfig
### Properties
* **AwsIamRole**: string: Specifies the ARN of the AWS Identity and Access Management (IAM) role that DataSync assumes to mint the OIDC token used to authenticate with the identity provider.
* **ExternalIdentity**: [ObjectStorageExternalIdentityConfig](#objectstorageexternalidentityconfig)

## OnPremConfig
### Properties
* **AgentArns**: string[] (Required): ARN(s) of the agent(s) to use for an NFS location.

## Options
### Properties
* **Atime**: string: A file metadata value that shows the last time a file was accessed (that is, when the file was read or written to).
* **BytesPerSecond**: int: A value that limits the bandwidth used by AWS DataSync.
* **Gid**: string: The group ID (GID) of the file's owners.
* **LogLevel**: string: A value that determines the types of logs that DataSync publishes to a log stream in the Amazon CloudWatch log group that you provide.
* **Mtime**: string: A value that indicates the last time that a file was modified (that is, a file was written to) before the PREPARING phase.
* **ObjectMetadata**: string: A value that determines whether source object metadata should be copied to the destination. PRESERVE copies metadata; NONE copies only file-mtime.
* **ObjectTags**: string: A value that determines whether object tags should be read from the source object store and written to the destination object store.
* **OverwriteMode**: string: A value that determines whether files at the destination should be overwritten or preserved when copying files.
* **PosixPermissions**: string: A value that determines which users or groups can access a file for a specific purpose such as reading, writing, or execution of the file.
* **PreserveDeletedFiles**: string: A value that specifies whether files in the destination that don't exist in the source file system should be preserved.
* **PreserveDevices**: string: A value that determines whether AWS DataSync should preserve the metadata of block and character devices in the source file system, and recreate the files with that device name and metadata on the destination.
* **SecurityDescriptorCopyFlags**: string: A value that determines which components of the SMB security descriptor are copied during transfer.
* **TaskQueueing**: string: A value that determines whether tasks should be queued before executing the tasks.
* **TransferMode**: string: A value that determines whether DataSync transfers only the data and metadata that differ between the source and the destination location, or whether DataSync transfers all the content from the source, without comparing to the destination location.
* **Uid**: string: The user ID (UID) of the file's owner.
* **VerifyMode**: string: A value that determines whether a data integrity verification should be performed at the end of a task execution after all data and metadata have been transferred.

## Options
### Properties
* **Atime**: string: Specifies whether to preserve file access time.
* **BytesPerSecond**: int: Limits the bandwidth used by a DataSync task.
* **Gid**: string: Specifies the group ID (GID) handling.
* **LogLevel**: string: Specifies the level of log detail.
* **Mtime**: string: Specifies whether to preserve file modification time.
* **ObjectTags**: string: Specifies whether to preserve object tags.
* **OverwriteMode**: string: Specifies whether to overwrite data at the destination.
* **PosixPermissions**: string: Specifies POSIX permissions handling.
* **PreserveDeletedFiles**: string: Specifies whether to preserve deleted files.
* **PreserveDevices**: string: Specifies whether to preserve block and character devices.
* **SecurityDescriptorCopyFlags**: string: Specifies which security descriptor components to copy.
* **TaskQueueing**: string: Specifies whether tasks can be queued.
* **TransferMode**: string: Specifies what to transfer.
* **Uid**: string: Specifies the user ID (UID) handling.
* **VerifyMode**: string: Specifies how and when to verify data integrity.

## Protocol
### Properties
* **NFS**: [NFS](#nfs)
* **SMB**: [SMB](#smb)

## Protocol
### Properties
* **NFS**: [NFS](#nfs)

## QopConfiguration
### Properties
* **DataTransferProtection**: string: Configuration for Data Transfer Protection.
* **RpcProtection**: string: Configuration for RPC Protection.

## S3Config
### Properties
* **BucketAccessRoleArn**: string (Required): The ARN of the IAM role of the Amazon S3 bucket.

## SMB
### Properties
* **CmkSecretConfig**: [CmkSecretConfig](#cmksecretconfig)
* **CustomSecretConfig**: [CustomSecretConfig](#customsecretconfig)
* **Domain**: string: The name of the Windows domain that the SMB server belongs to.
* **ManagedSecretConfig**: [ManagedSecretConfig](#managedsecretconfig) (ReadOnly)
* **MountOptions**: [SmbMountOptions](#smbmountoptions) (Required)
* **Password**: string (WriteOnly): The password of the user who can mount the share and has the permissions to access files and folders in the SMB share.
* **User**: string (Required): The user who can mount the share, has the permissions to access files and folders in the SMB share.

## SmbMountOptions
### Properties
* **Version**: string: The specific SMB version that you want DataSync to use to mount your SMB share.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string (Required): The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key for an AWS resource tag.
* **Value**: string (Required): The value for an AWS resource tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag.
* **Value**: string (Required): The value for the tag.

## Task_Destination
### Properties
* **S3**: [TaskReportConfigDestinationS3](#taskreportconfigdestinations3)

## Task_Overrides
### Properties
* **Deleted**: [Task_Overrides_Deleted](#taskoverridesdeleted): Specifies the level of reporting for the files, objects, and directories that Datasync attempted to delete in your destination location. This only applies if you configure your task to delete data in the destination that isn't in the source.
* **Skipped**: [Task_Overrides_Skipped](#taskoverridesskipped): Specifies the level of reporting for the files, objects, and directories that Datasync attempted to skip during your transfer.
* **Transferred**: [Task_Overrides_Transferred](#taskoverridestransferred): Specifies the level of reporting for the files, objects, and directories that Datasync attempted to transfer.
* **Verified**: [Task_Overrides_Verified](#taskoverridesverified): Specifies the level of reporting for the files, objects, and directories that Datasync attempted to verify at the end of your transfer. This only applies if you configure your task to verify data during and after the transfer (which Datasync does by default)

## Task_Overrides_Deleted
### Properties
* **ReportLevel**: string: Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.

## Task_Overrides_Skipped
### Properties
* **ReportLevel**: string: Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.

## Task_Overrides_Transferred
### Properties
* **ReportLevel**: string: Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.

## Task_Overrides_Verified
### Properties
* **ReportLevel**: string: Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.

## Task_Source
### Properties
* **S3**: [ManifestConfigSourceS3](#manifestconfigsources3)

## TaskReportConfig
### Properties
* **Destination**: [Task_Destination](#taskdestination) (Required): Specifies where DataSync uploads your task report.
* **ObjectVersionIds**: string: Specifies whether your task report includes the new version of each object transferred into an S3 bucket, this only applies if you enable versioning on your bucket.
* **OutputType**: string (Required): Specifies the type of task report that you want.
* **Overrides**: [Task_Overrides](#taskoverrides): Customizes the reporting level for aspects of your task report. For example, your report might generally only include errors, but you could specify that you want a list of successes and errors just for the files that Datasync attempted to delete in your destination location.
* **ReportLevel**: string: Specifies whether you want your task report to include only what went wrong with your transfer or a list of what succeeded and didn't.

## TaskReportConfigDestinationS3
### Properties
* **BucketAccessRoleArn**: string: Specifies the Amazon Resource Name (ARN) of the IAM policy that allows Datasync to upload a task report to your S3 bucket.
* **S3BucketArn**: string: Specifies the ARN of the S3 bucket where Datasync uploads your report.
* **Subdirectory**: string: Specifies a bucket prefix for your report.

## TaskSchedule
### Properties
* **ScheduleExpression**: string: A cron expression that specifies when AWS DataSync initiates a scheduled transfer from a source to a destination location
* **Status**: string: Specifies status of a schedule.

