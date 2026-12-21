# AWS.Lightsail @ default

## Resource AWS.Lightsail/Alarm@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/AlarmProperties](#awslightsailalarmproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/Bucket@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/BucketProperties](#awslightsailbucketproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/Certificate@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/CertificateProperties](#awslightsailcertificateproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/ContactMethod@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/ContactMethodProperties](#awslightsailcontactmethodproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/Container@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/ContainerProperties](#awslightsailcontainerproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/Database@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/DatabaseProperties](#awslightsaildatabaseproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/DatabaseSnapshot@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/DatabaseSnapshotProperties](#awslightsaildatabasesnapshotproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/Disk@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/DiskProperties](#awslightsaildiskproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/DiskSnapshot@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/DiskSnapshotProperties](#awslightsaildisksnapshotproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/ExportSnapshotRecord@default
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/ExportSnapshotRecordProperties](#awslightsailexportsnapshotrecordproperties) (Identifier): properties of the resource

## Resource AWS.Lightsail/Instance@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/InstanceProperties](#awslightsailinstanceproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/InstanceSnapshot@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/InstanceSnapshotProperties](#awslightsailinstancesnapshotproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/KeyPair@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/KeyPairProperties](#awslightsailkeypairproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/LoadBalancer@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/LoadBalancerProperties](#awslightsailloadbalancerproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/LoadBalancerTlsCertificate@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/LoadBalancerTlsCertificateProperties](#awslightsailloadbalancertlscertificateproperties) (Required, Identifier): properties of the resource

## Resource AWS.Lightsail/StaticIp@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.Lightsail/StaticIpProperties](#awslightsailstaticipproperties) (Required, Identifier): properties of the resource

## AccessRules
### Properties
* **AllowPublicOverrides**: bool: A Boolean value that indicates whether the access control list (ACL) permissions that are applied to individual objects override the getObject option that is currently specified.
* **GetObject**: string: Specifies the anonymous access to all objects in a bucket.

## AddOn
### Properties
* **AddOnType**: string (Required): The add-on type
* **AutoSnapshotAddOnRequest**: [AutoSnapshotAddOn](#autosnapshotaddon)
* **Status**: string: Status of the Addon

## AddOn
### Properties
* **AddOnType**: string (Required): The add-on type
* **AutoSnapshotAddOnRequest**: [AutoSnapshotAddOn](#autosnapshotaddon)
* **Status**: string: Status of the Addon

## AutoSnapshotAddOn
### Properties
* **SnapshotTimeOfDay**: string: The daily time when an automatic snapshot will be created.

## AutoSnapshotAddOn
### Properties
* **SnapshotTimeOfDay**: string: The daily time when an automatic snapshot will be created.

## AWS.Lightsail/AlarmProperties
### Properties
* **AlarmArn**: string (ReadOnly)
* **AlarmName**: string (Required, Identifier): The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.
* **ComparisonOperator**: string (Required): The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.
* **ContactProtocols**: string[]: The contact protocols to use for the alarm, such as Email, SMS (text messaging), or both.
* **DatapointsToAlarm**: int: The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an "M out of N" alarm, this value (datapointsToAlarm) is the M.
* **EvaluationPeriods**: int (Required): The number of most recent periods over which data is compared to the specified threshold. If you are setting an "M out of N" alarm, this value (evaluationPeriods) is the N.
* **MetricName**: string (Required): The name of the metric to associate with the alarm.
* **MonitoredResourceName**: string (Required): The name of the Lightsail resource that the alarm monitors.
* **NotificationEnabled**: bool: Indicates whether the alarm is enabled. Notifications are enabled by default if you don't specify this parameter.
* **NotificationTriggers**: string[]: The alarm states that trigger a notification.
* **State**: string (ReadOnly): The current state of the alarm.
* **Threshold**: int (Required): The value against which the specified statistic is compared.
* **TreatMissingData**: string: Sets how this alarm will handle missing data points.

## AWS.Lightsail/BucketProperties
### Properties
* **AbleToUpdateBundle**: bool (ReadOnly): Indicates whether the bundle that is currently applied to a bucket can be changed to another bundle. You can update a bucket's bundle only one time within a monthly AWS billing cycle.
* **AccessRules**: [AccessRules](#accessrules)
* **BucketArn**: string (ReadOnly)
* **BucketName**: string (Required, Identifier): The name for the bucket.
* **BundleId**: string (Required): The ID of the bundle to use for the bucket.
* **ObjectVersioning**: bool: Specifies whether to enable or disable versioning of objects in the bucket.
* **ReadOnlyAccessAccounts**: string[]: An array of strings to specify the AWS account IDs that can access the bucket.
* **ResourcesReceivingAccess**: string[]: The names of the Lightsail resources for which to set bucket access.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **Url**: string (ReadOnly): The URL of the bucket.

## AWS.Lightsail/CertificateProperties
### Properties
* **CertificateArn**: string (ReadOnly)
* **CertificateName**: string (Required, Identifier): The name for the certificate.
* **DomainName**: string (Required): The domain name (e.g., example.com ) for the certificate.
* **Status**: string (ReadOnly): The validation status of the certificate.
* **SubjectAlternativeNames**: string[]: An array of strings that specify the alternate domains (e.g., example2.com) and subdomains (e.g., blog.example.com) for the certificate.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Lightsail/ContactMethodProperties
### Properties
* **Arn**: string (ReadOnly, Identifier): The Amazon Resource Name (ARN) of the contact method.
* **ContactEndpoint**: string (Required): The destination of the contact method, such as an email address or a mobile phone number.
* **CreatedAt**: string (ReadOnly): The timestamp when the contact method was created.
* **Name**: string (ReadOnly): The name of the contact method.
* **Protocol**: string (Required): The protocol of the contact method, such as Email or SMS (text messaging).
* **ResourceType**: string (ReadOnly): The Lightsail resource type of the contact method.
* **Status**: string (ReadOnly): The current status of the contact method.
* **SupportCode**: string (ReadOnly): The support code for the contact method.

## AWS.Lightsail/ContainerProperties
### Properties
* **ContainerArn**: string (ReadOnly)
* **ContainerServiceDeployment**: [ContainerServiceDeployment](#containerservicedeployment): Describes a container deployment configuration of an Amazon Lightsail container service.
* **IsDisabled**: bool: A Boolean value to indicate whether the container service is disabled.
* **Power**: string (Required): The power specification for the container service.
* **PrincipalArn**: string (ReadOnly): The principal ARN of the container service.
* **PrivateRegistryAccess**: [PrivateRegistryAccess](#privateregistryaccess): A Boolean value to indicate whether the container service has access to private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.
* **PublicDomainNames**: [PublicDomainName](#publicdomainname)[]: The public domain names to use with the container service, such as example.com and www.example.com.
* **Scale**: int (Required): The scale specification for the container service.
* **ServiceName**: string (Required, Identifier): The name for the container service.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **Url**: string (ReadOnly): The publicly accessible URL of the container service.

## AWS.Lightsail/DatabaseProperties
### Properties
* **AvailabilityZone**: string: The Availability Zone in which to create your new database. Use the us-east-2a case-sensitive format.
* **BackupRetention**: bool: When true, enables automated backup retention for your database. Updates are applied during the next maintenance window because this can result in an outage.
* **CaCertificateIdentifier**: string: Indicates the certificate that needs to be associated with the database.
* **DatabaseArn**: string (ReadOnly)
* **MasterDatabaseName**: string (Required): The name of the database to create when the Lightsail database resource is created. For MySQL, if this parameter isn't specified, no database is created in the database resource. For PostgreSQL, if this parameter isn't specified, a database named postgres is created in the database resource.
* **MasterUsername**: string (Required): The name for the master user.
* **MasterUserPassword**: string (WriteOnly): The password for the master user. The password can include any printable ASCII character except "/", """, or "@". It cannot contain spaces.
* **PreferredBackupWindow**: string: The daily time range during which automated backups are created for your new database if automated backups are enabled.
* **PreferredMaintenanceWindow**: string: The weekly time range during which system maintenance can occur on your new database.
* **PubliclyAccessible**: bool: Specifies the accessibility options for your new database. A value of true specifies a database that is available to resources outside of your Lightsail account. A value of false specifies a database that is available only to your Lightsail resources in the same region as your database.
* **RelationalDatabaseBlueprintId**: string (Required): The blueprint ID for your new database. A blueprint describes the major engine version of a database.
* **RelationalDatabaseBundleId**: string (Required): The bundle ID for your new database. A bundle describes the performance specifications for your database.
* **RelationalDatabaseName**: string (Required, Identifier): The name to use for your new Lightsail database resource.
* **RelationalDatabaseParameters**: [RelationalDatabaseParameter](#relationaldatabaseparameter)[] (WriteOnly): Update one or more parameters of the relational database.
* **RotateMasterUserPassword**: bool (WriteOnly): When true, the master user password is changed to a new strong password generated by Lightsail. Use the get relational database master user password operation to get the new password.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Lightsail/DatabaseSnapshotProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the database snapshot.
* **CreatedAt**: string (ReadOnly): The timestamp when the database snapshot was created.
* **Engine**: string (ReadOnly): The software of the database snapshot (for example, MySQL).
* **EngineVersion**: string (ReadOnly): The database engine version for the database snapshot (for example, 5.7.23).
* **FromRelationalDatabaseArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the database from which the database snapshot was created.
* **FromRelationalDatabaseBlueprintId**: string (ReadOnly): The blueprint ID of the database from which the database snapshot was created. A blueprint describes the major engine version of a database.
* **FromRelationalDatabaseBundleId**: string (ReadOnly): The bundle ID of the database from which the database snapshot was created.
* **FromRelationalDatabaseName**: string (ReadOnly): The name of the source database from which the database snapshot was created.
* **Location**: [DatabaseSnapshot_Location](#databasesnapshotlocation) (ReadOnly): The Region name and Availability Zone where the database snapshot is located.
* **Name**: string (ReadOnly): The name of the database snapshot.
* **RelationalDatabaseName**: string (Required): The name of the database on which to base your new snapshot.
* **RelationalDatabaseSnapshotName**: string (Required, Identifier): The name for your new database snapshot.
* **ResourceType**: string (ReadOnly): The Lightsail resource type.
* **SizeInGb**: int (ReadOnly): The size of the disk in GB (for example, 32) for the database snapshot.
* **State**: string (ReadOnly): The state of the database snapshot.
* **SupportCode**: string (ReadOnly): The support code for the database snapshot. Include this code in your email to support when you have questions about a database snapshot in Lightsail. This code enables our support team to look up your Lightsail information more easily.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Lightsail/DiskProperties
### Properties
* **AddOns**: [AddOn](#addon)[]: An array of objects representing the add-ons to enable for the new instance.
* **AttachedTo**: string (ReadOnly): Name of the attached Lightsail Instance
* **AttachmentState**: string (ReadOnly): Attachment State of the Lightsail disk
* **AvailabilityZone**: string: The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.
* **DiskArn**: string (ReadOnly)
* **DiskName**: string (Required, Identifier): The names to use for your new Lightsail disk.
* **Iops**: int (ReadOnly): Iops of the Lightsail disk
* **IsAttached**: bool (ReadOnly): Check is Disk is attached state
* **Location**: [Location](#location)
* **Path**: string (ReadOnly): Path of the  attached Disk
* **ResourceType**: string (ReadOnly): Resource type of Lightsail instance.
* **SizeInGb**: int (Required): Size of the Lightsail disk
* **State**: string (ReadOnly): State of the Lightsail disk
* **SupportCode**: string (ReadOnly): Support code to help identify any issues
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Lightsail/DiskSnapshotProperties
### Properties
* **CreatedAt**: string (ReadOnly): The timestamp when the disk snapshot was created.
* **DiskName**: string (Required): The name of the source disk from which the snapshot was created.
* **DiskSnapshotArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the disk snapshot.
* **DiskSnapshotName**: string (Required, Identifier): The name of the disk snapshot (e.g., my-disk-snapshot).
* **FromDiskName**: string (ReadOnly): The name of the source disk from which the disk snapshot was created.
* **IsFromAutoSnapshot**: bool (ReadOnly): A Boolean value indicating whether the snapshot was created from an automatic snapshot.
* **Location**: [DiskSnapshot_Location](#disksnapshotlocation) (ReadOnly): The AWS Region and Availability Zone where the disk snapshot was created.
* **Progress**: string (ReadOnly): The progress of the disk snapshot creation operation.
* **ResourceType**: string (ReadOnly): The Lightsail resource type (DiskSnapshot).
* **SizeInGb**: int (ReadOnly): The size of the disk snapshot in GB.
* **State**: string (ReadOnly): The status of the disk snapshot operation.
* **SupportCode**: string (ReadOnly): The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Lightsail/ExportSnapshotRecordProperties
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the export snapshot record.
* **CreatedAt**: string (ReadOnly): The date when the export snapshot record was created.
* **DestinationInfo**: [DestinationInfo](#destinationinfo) (ReadOnly)
* **Location**: [ResourceLocation](#resourcelocation) (ReadOnly)
* **Name**: string (ReadOnly): The export snapshot record name.
* **RecordId**: string (ReadOnly): The unique identifier extracted from the ARN of the export snapshot record.
* **ResourceType**: string (ReadOnly): The Lightsail resource type (ExportSnapshotRecord).
* **SourceInfo**: [ExportSnapshotRecordSourceInfo](#exportsnapshotrecordsourceinfo) (ReadOnly)
* **State**: string (ReadOnly): The current state of the export snapshot record.

## AWS.Lightsail/InstanceProperties
### Properties
* **AddOns**: [AddOn](#addon)[]: An array of objects representing the add-ons to enable for the new instance.
* **AvailabilityZone**: string: The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.
* **BlueprintId**: string (Required): The ID for a virtual private server image (e.g., app_wordpress_4_4 or app_lamp_7_0 ). Use the get blueprints operation to return a list of available images (or blueprints ).
* **BundleId**: string (Required): The bundle of specification information for your virtual private server (or instance ), including the pricing plan (e.g., micro_1_0 ).
* **Hardware**: [Hardware](#hardware)
* **InstanceArn**: string (ReadOnly)
* **InstanceName**: string (Required, Identifier): The names to use for your new Lightsail instance.
* **Ipv6Addresses**: string[] (ReadOnly): IPv6 addresses of the instance
* **IsStaticIp**: bool (ReadOnly): Is the IP Address of the Instance is the static IP
* **KeyPairName**: string: The name of your key pair.
* **Location**: [Location](#location)
* **Networking**: [Networking](#networking)
* **PrivateIpAddress**: string (ReadOnly): Private IP Address of the Instance
* **PublicIpAddress**: string (ReadOnly): Public IP Address of the Instance
* **ResourceType**: string (ReadOnly): Resource type of Lightsail instance.
* **SshKeyName**: string (ReadOnly): SSH Key Name of the  Lightsail instance.
* **State**: [State](#state)
* **SupportCode**: string (ReadOnly): Support code to help identify any issues
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **UserData**: string (WriteOnly): A launch script you can create that configures a server with additional user data. For example, you might want to run apt-get -y update.
* **UserName**: string (ReadOnly): Username of the  Lightsail instance.

## AWS.Lightsail/InstanceSnapshotProperties
### Properties
* **Arn**: string (ReadOnly): The Amazon Resource Name (ARN) of the snapshot.
* **FromInstanceArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the instance from which the snapshot was created.
* **FromInstanceName**: string (ReadOnly): The instance from which the snapshot was created.
* **InstanceName**: string (Required): The instance from which the snapshot was created.
* **InstanceSnapshotName**: string (Required, Identifier): The name of the snapshot.
* **IsFromAutoSnapshot**: bool (ReadOnly): A Boolean value indicating whether the snapshot was created from an automatic snapshot.
* **Location**: [Location](#location) (ReadOnly)
* **ResourceType**: string (ReadOnly): The type of resource (usually InstanceSnapshot).
* **SizeInGb**: int (ReadOnly): The size in GB of the SSD
* **State**: string (ReadOnly): The state the snapshot is in.
* **SupportCode**: string (ReadOnly): Support code to help identify any issues
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.

## AWS.Lightsail/KeyPairProperties
### Properties
* **CreatedAt**: string (ReadOnly): The timestamp when the key pair was created.
* **Fingerprint**: string (ReadOnly): The RSA fingerprint of the key pair.
* **KeyPairArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the key pair.
* **KeyPairName**: string (Required, Identifier): The name of the key pair.
* **Location**: [ResourceLocation](#resourcelocation) (ReadOnly)
* **ResourceType**: string (ReadOnly): The Lightsail resource type (KeyPair).
* **SupportCode**: string (ReadOnly): The support code. Include this code in your email to support when you have questions about a key pair in Lightsail.
* **Tags**: [Tag](#tag)[]: The tag keys and optional values to add to the resource during create.

## AWS.Lightsail/LoadBalancerProperties
### Properties
* **AttachedInstances**: string[]: The names of the instances attached to the load balancer.
* **HealthCheckPath**: string: The path you provided to perform the load balancer health check. If you didn't specify a health check path, Lightsail uses the root path of your website (e.g., "/").
* **InstancePort**: int (Required): The instance port where you're creating your load balancer.
* **IpAddressType**: string: The IP address type for the load balancer. The possible values are ipv4 for IPv4 only, and dualstack for IPv4 and IPv6. The default value is dualstack.
* **LoadBalancerArn**: string (ReadOnly)
* **LoadBalancerName**: string (Required, Identifier): The name of your load balancer.
* **SessionStickinessEnabled**: bool: Configuration option to enable session stickiness.
* **SessionStickinessLBCookieDurationSeconds**: string: Configuration option to adjust session stickiness cookie duration parameter.
* **Tags**: [Tag](#tag)[]: An array of key-value pairs to apply to this resource.
* **TlsPolicyName**: string: The name of the TLS policy to apply to the load balancer.

## AWS.Lightsail/LoadBalancerTlsCertificateProperties
### Properties
* **CertificateAlternativeNames**: string[]: An array of strings listing alternative domains and subdomains for your SSL/TLS certificate.
* **CertificateDomainName**: string (Required): The domain name (e.g., example.com ) for your SSL/TLS certificate.
* **CertificateName**: string (Required, Identifier): The SSL/TLS certificate name.
* **HttpsRedirectionEnabled**: bool: A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer.
* **IsAttached**: bool: When true, the SSL/TLS certificate is attached to the Lightsail load balancer.
* **LoadBalancerName**: string (Required, Identifier): The name of your load balancer.
* **LoadBalancerTlsCertificateArn**: string (ReadOnly)
* **Status**: string (ReadOnly): The validation status of the SSL/TLS certificate.

## AWS.Lightsail/StaticIpProperties
### Properties
* **AttachedTo**: string: The instance where the static IP is attached.
* **IpAddress**: string (ReadOnly): The static IP address.
* **IsAttached**: bool (ReadOnly): A Boolean value indicating whether the static IP is attached.
* **StaticIpArn**: string (ReadOnly)
* **StaticIpName**: string (Required, Identifier): The name of the static IP address.

## Container
### Properties
* **Command**: string[]: The launch command for the container.
* **ContainerName**: string: The name of the container.
* **Environment**: [EnvironmentVariable](#environmentvariable)[]: The environment variables of the container.
* **Image**: string: The name of the image used for the container.
* **Ports**: [PortInfo](#portinfo)[]: The open firewall ports of the container.

## Container_EcrImagePullerRole
### Properties
* **IsActive**: bool: A Boolean value that indicates whether to activate the role.
* **PrincipalArn**: string (ReadOnly): The Amazon Resource Name (ARN) of the role, if it is activated.

## ContainerServiceDeployment
### Properties
* **Containers**: [Container](#container)[]: An object that describes the configuration for the containers of the deployment.
* **PublicEndpoint**: [PublicEndpoint](#publicendpoint): An object that describes the endpoint of the deployment.

## DatabaseSnapshot_Location
### Properties
* **AvailabilityZone**: string: The Availability Zone where the database snapshot was created.
* **RegionName**: string: The AWS Region where the database snapshot was created.

## DestinationInfo
### Properties
* **Id**: string: The ID of the resource created at the destination.
* **Service**: string: The destination service of the record.

## Disk
### Properties
* **AttachedTo**: string: Instance attached to the disk.
* **AttachmentState**: string: Attachment state of the disk.
* **DiskName**: string (Required): The names to use for your new Lightsail disk.
* **IOPS**: int: IOPS of disk.
* **IsSystemDisk**: bool: Is the Attached disk is the system disk of the Instance.
* **Path**: string (Required): Path of the disk attached to the instance.
* **SizeInGb**: string: Size of the disk attached to the Instance.

## DiskInfo
### Properties
* **IsSystemDisk**: bool: A Boolean value indicating whether this disk is a system disk.
* **Path**: string: The disk path.
* **SizeInGb**: int: The size of the disk in GB.

## DiskSnapshot_Location
### Properties
* **AvailabilityZone**: string: The Availability Zone where the disk snapshot was created.
* **RegionName**: string: The AWS Region where the disk snapshot was created.

## EnvironmentVariable
### Properties
* **Value**: string
* **Variable**: string

## ExportSnapshotRecordSourceInfo
### Properties
* **Arn**: string (Identifier): The Amazon Resource Name (ARN) of the source instance or disk snapshot.
* **CreatedAt**: string: The date when the source instance or disk snapshot was created.
* **FromResourceArn**: string: The Amazon Resource Name (ARN) of the snapshot's source instance or disk.
* **FromResourceName**: string: The name of the snapshot's source instance or disk.
* **InstanceSnapshotInfo**: [InstanceSnapshotInfo](#instancesnapshotinfo)
* **Name**: string: The name of the source instance or disk snapshot.
* **ResourceType**: string: The Lightsail resource type (InstanceSnapshot or DiskSnapshot).

## Hardware
### Properties
* **CpuCount**: int (ReadOnly): CPU count of the Instance.
* **Disks**: [Disk](#disk)[]: Disks attached to the Instance.
* **RamSizeInGb**: int (ReadOnly): RAM Size of the Instance.

## HealthCheckConfig
### Properties
* **HealthyThreshold**: int: The number of consecutive health checks successes required before moving the container to the Healthy state. The default value is 2.
* **IntervalSeconds**: int: The approximate interval, in seconds, between health checks of an individual container. You can specify between 5 and 300 seconds. The default value is 5.
* **Path**: string: The path on the container on which to perform the health check. The default value is /.
* **SuccessCodes**: string: The HTTP codes to use when checking for a successful response from a container. You can specify values between 200 and 499. You can specify multiple values (for example, 200,202) or a range of values (for example, 200-299).
* **TimeoutSeconds**: int: The amount of time, in seconds, during which no response means a failed health check. You can specify between 2 and 60 seconds. The default value is 2.
* **UnhealthyThreshold**: int: The number of consecutive health check failures required before moving the container to the Unhealthy state. The default value is 2.

## InstanceSnapshotInfo
### Properties
* **FromBlueprintId**: string: The blueprint ID from which the source instance was created.
* **FromBundleId**: string: The bundle ID from which the source instance was created.
* **FromDiskInfo**: [DiskInfo](#diskinfo)[]: A list of objects describing the disks that were attached to the source instance.

## Location
### Properties
* **AvailabilityZone**: string (ReadOnly): The Availability Zone in which to create your disk. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.
* **RegionName**: string (ReadOnly): The Region Name in which to create your disk.

## Location
### Properties
* **AvailabilityZone**: string (ReadOnly): The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.
* **RegionName**: string (ReadOnly): The Region Name in which to create your instance.

## Location
### Properties
* **AvailabilityZone**: string: The Availability Zone. Follows the format us-east-2a (case-sensitive).
* **RegionName**: string: The AWS Region name.

## MonthlyTransfer
### Properties
* **GbPerMonthAllocated**: string (ReadOnly): GbPerMonthAllocated of the Instance.

## Networking
### Properties
* **MonthlyTransfer**: [MonthlyTransfer](#monthlytransfer)
* **Ports**: [Port](#port)[] (Required): Ports to the Instance.

## Port
### Properties
* **AccessDirection**: string: Access Direction for Protocol of the Instance(inbound/outbound).
* **AccessFrom**: string: Access From Protocol of the Instance.
* **AccessType**: string: Access Type Protocol of the Instance.
* **CidrListAliases**: string[]
* **Cidrs**: string[]
* **CommonName**: string: CommonName for Protocol of the Instance.
* **FromPort**: int: From Port of the Instance.
* **Ipv6Cidrs**: string[]
* **Protocol**: string: Port Protocol of the Instance.
* **ToPort**: int: To Port of the Instance.

## PortInfo
### Properties
* **Port**: string
* **Protocol**: string

## PrivateRegistryAccess
### Properties
* **EcrImagePullerRole**: [Container_EcrImagePullerRole](#containerecrimagepullerrole): An object to describe a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.

## PublicDomainName
### Properties
* **CertificateName**: string
* **DomainNames**: string[]: An object that describes the configuration for the containers of the deployment.

## PublicEndpoint
### Properties
* **ContainerName**: string: The name of the container for the endpoint.
* **ContainerPort**: int: The port of the container to which traffic is forwarded to.
* **HealthCheckConfig**: [HealthCheckConfig](#healthcheckconfig): An object that describes the health check configuration of the container.

## RelationalDatabaseParameter
### Properties
* **AllowedValues**: string: Specifies the valid range of values for the parameter.
* **ApplyMethod**: string: Indicates when parameter updates are applied. Can be immediate or pending-reboot.
* **ApplyType**: string: Specifies the engine-specific parameter type.
* **DataType**: string: Specifies the valid data type for the parameter.
* **Description**: string: Provides a description of the parameter.
* **IsModifiable**: bool: A Boolean value indicating whether the parameter can be modified.
* **ParameterName**: string: Specifies the name of the parameter.
* **ParameterValue**: string: Specifies the value of the parameter.

## ResourceLocation
### Properties
* **AvailabilityZone**: string: The Availability Zone.
* **RegionName**: string: The AWS Region name.

## ResourceLocation
### Properties
* **AvailabilityZone**: string: The Availability Zone. Follows the format us-east-2a (case-sensitive).
* **RegionName**: string: The AWS Region name.

## State
### Properties
* **Code**: int (ReadOnly): Status code of the Instance.
* **Name**: string (ReadOnly): Status code of the Instance.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

## Tag
### Properties
* **Key**: string (Required): The key of the tag.
* **Value**: string (Required): The value of the tag.

## Tag
### Properties
* **Key**: string (Required): The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
* **Value**: string: The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.

