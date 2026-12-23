# AWS.AutoScaling @ default

## Resource AWS.AutoScaling/AutoScalingGroup@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AutoScaling/AutoScalingGroupProperties](#awsautoscalingautoscalinggroupproperties) (Required, Identifier): properties of the resource

## Resource AWS.AutoScaling/LaunchConfiguration@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AutoScaling/LaunchConfigurationProperties](#awsautoscalinglaunchconfigurationproperties) (Required, Identifier): properties of the resource

## Resource AWS.AutoScaling/LifecycleHook@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AutoScaling/LifecycleHookProperties](#awsautoscalinglifecyclehookproperties) (Required, Identifier): properties of the resource

## Resource AWS.AutoScaling/ScalingPolicy@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AutoScaling/ScalingPolicyProperties](#awsautoscalingscalingpolicyproperties) (Required, Identifier): properties of the resource

## Resource AWS.AutoScaling/ScheduledAction@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AutoScaling/ScheduledActionProperties](#awsautoscalingscheduledactionproperties) (Required, Identifier): properties of the resource

## Resource AWS.AutoScaling/WarmPool@default
* **Readable Scope(s)**: None
* **Writable Scope(s)**: None
### Properties
* **alias**: string (Required, DeployTimeConstant, Identifier): the resource alias
* **name**: string: the resource name
* **properties**: [AWS.AutoScaling/WarmPoolProperties](#awsautoscalingwarmpoolproperties) (Required, Identifier): properties of the resource

## AcceleratorCountRequest
### Properties
* **Max**: int: The maximum value.
* **Min**: int: The minimum value.

## AcceleratorTotalMemoryMiBRequest
### Properties
* **Max**: int: The memory maximum in MiB.
* **Min**: int: The memory minimum in MiB.

## AvailabilityZoneDistribution
### Properties
* **CapacityDistributionStrategy**: string: If launches fail in an Availability Zone, the following strategies are available. The default is ``balanced-best-effort``. 
  +  ``balanced-only`` - If launches fail in an Availability Zone, Auto Scaling will continue to attempt to launch in the unhealthy zone to preserve a balanced distribution.
  +  ``balanced-best-effort`` - If launches fail in an Availability Zone, Auto Scaling will attempt to launch in another healthy Availability Zone instead.
  +  ``reservations-then-balanced`` - Auto Scaling will first attempt to launch into your Capacity Reservations, and then balance any remaining capacity across healthy Availability Zones.

## AvailabilityZoneImpairmentPolicy
### Properties
* **ImpairedZoneHealthCheckBehavior**: string (Required): Specifies the health check behavior for the impaired Availability Zone in an active zonal shift. If you select ``Replace unhealthy``, instances that appear unhealthy will be replaced in all Availability Zones. If you select ``Ignore unhealthy``, instances will not be replaced in the Availability Zone with the active zonal shift. For more information, see [Auto Scaling group zonal shift](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-zonal-shift.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **ZonalShiftEnabled**: bool (Required): If ``true``, enable zonal shift for your Auto Scaling group.

## AWS.AutoScaling/AutoScalingGroupProperties
### Properties
* **AutoScalingGroupARN**: string (ReadOnly)
* **AutoScalingGroupName**: string (Identifier): The name of the Auto Scaling group. This name must be unique per Region per account.
 The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.
  You cannot use a colon (:) in the name.
* **AvailabilityZoneDistribution**: [AvailabilityZoneDistribution](#availabilityzonedistribution): The EC2 instance capacity distribution across Availability Zones for the Auto Scaling group.
* **AvailabilityZoneIds**: string[]: The Availability Zone IDs where the Auto Scaling group can launch instances.
* **AvailabilityZoneImpairmentPolicy**: [AvailabilityZoneImpairmentPolicy](#availabilityzoneimpairmentpolicy): The Availability Zone impairment policy for the Auto Scaling group.
* **AvailabilityZones**: string[]: A list of Availability Zones where instances in the Auto Scaling group can be created. Used for launching into the default VPC subnet in each Availability Zone when not using the ``VPCZoneIdentifier`` property, or for attaching a network interface when an existing network interface ID is specified in a launch template.
* **CapacityRebalance**: bool: Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see [Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html) in the in the *Amazon EC2 Auto Scaling User Guide*.
* **CapacityReservationSpecification**: [CapacityReservationSpecification](#capacityreservationspecification): The capacity reservation specification for the Auto Scaling group.
* **Context**: string: Reserved.
* **Cooldown**: string: *Only needed if you use simple scaling policies.* 
 The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see [Scaling cooldowns for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scaling-cooldowns.html) in the *Amazon EC2 Auto Scaling User Guide*.
 Default: ``300`` seconds
* **DefaultInstanceWarmup**: int: The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the ``InService`` state. 
 During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see [Set the default instance warmup for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html) in the *Amazon EC2 Auto Scaling User Guide*.
  To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, *even if it is set to 0 seconds*. To remove a value that you previously set, include the property but specify ``-1`` for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of ``0`` or other nominal value.
  Default: None
* **DeletionProtection**: string: The deletion protection setting for the Auto Scaling group.
* **DesiredCapacity**: string: The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure automatic scaling.
 The number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity when creating the stack, the default is the minimum size of the group.
 CloudFormation marks the Auto Scaling group as successful (by setting its status to CREATE_COMPLETE) when the desired capacity is reached. However, if a maximum Spot price is set in the launch template or launch configuration that you specified, then desired capacity is not used as a criteria for success. Whether your request is fulfilled depends on Spot Instance capacity and your maximum price.
* **DesiredCapacityType**: string: The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports ``DesiredCapacityType`` for attribute-based instance type selection only. For more information, see [Create a mixed instances group using attribute-based instance type selection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-mixed-instances-group-attribute-based-instance-type-selection.html) in the *Amazon EC2 Auto Scaling User Guide*.
 By default, Amazon EC2 Auto Scaling specifies ``units``, which translates into number of instances.
 Valid values: ``units`` | ``vcpu`` | ``memory-mib``
* **HealthCheckGracePeriod**: int: The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the ``InService`` state. For more information, see [Set the health check grace period for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html) in the *Amazon EC2 Auto Scaling User Guide*.
 Default: ``0`` seconds
* **HealthCheckType**: string: A comma-separated value string of one or more health check types.
 The valid values are ``EC2``, ``EBS``, ``ELB``, and ``VPC_LATTICE``. ``EC2`` is the default health check and cannot be disabled. For more information, see [Health checks for instances in an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html) in the *Amazon EC2 Auto Scaling User Guide*.
 Only specify ``EC2`` if you must clear a value that was previously set.
* **InstanceId**: string (WriteOnly): The ID of the instance used to base the launch configuration on. For more information, see [Create an Auto Scaling group using an EC2 instance](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html) in the *Amazon EC2 Auto Scaling User Guide*.
 If you specify ``LaunchTemplate``, ``MixedInstancesPolicy``, or ``LaunchConfigurationName``, don't specify ``InstanceId``.
* **InstanceLifecyclePolicy**: [InstanceLifecyclePolicy](#instancelifecyclepolicy): The instance lifecycle policy for the Auto Scaling group.
* **InstanceMaintenancePolicy**: [InstanceMaintenancePolicy](#instancemaintenancepolicy): An instance maintenance policy. For more information, see [Set instance maintenance policy](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-maintenance-policy.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **LaunchConfigurationName**: string: The name of the launch configuration to use to launch instances.
 Required only if you don't specify ``LaunchTemplate``, ``MixedInstancesPolicy``, or ``InstanceId``.
* **LaunchTemplate**: [LaunchTemplateSpecification](#launchtemplatespecification): Information used to specify the launch template and version to use to launch instances. You can alternatively associate a launch template to the Auto Scaling group by specifying a ``MixedInstancesPolicy``. For more information about creating launch templates, see [Create a launch template for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html) in the *Amazon EC2 Auto Scaling User Guide*.
 If you omit this property, you must specify ``MixedInstancesPolicy``, ``LaunchConfigurationName``, or ``InstanceId``.
* **LifecycleHookSpecificationList**: [LifecycleHookSpecification](#lifecyclehookspecification)[]: One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.
* **LoadBalancerNames**: string[]: A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the ``TargetGroupARNs`` property instead.
* **MaxInstanceLifetime**: int: The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see [Replace Auto Scaling instances based on maximum instance lifetime](https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **MaxSize**: string (Required): The maximum size of the group.
  With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above ``MaxSize`` to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above ``MaxSize`` by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).
* **MetricsCollection**: [MetricsCollection](#metricscollection)[]: Enables the monitoring of group metrics of an Auto Scaling group. By default, these metrics are disabled.
* **MinSize**: string (Required): The minimum size of the group.
* **MixedInstancesPolicy**: [MixedInstancesPolicy](#mixedinstancespolicy): An embedded object that specifies a mixed instances policy.
 The policy includes properties that not only define the distribution of On-Demand Instances and Spot Instances, the maximum price to pay for Spot Instances (optional), and how the Auto Scaling group allocates instance types to fulfill On-Demand and Spot capacities, but also the properties that specify the instance configuration information—the launch template and instance types. The policy can also include a weight for each instance type and different launch templates for individual instance types.
 For more information, see [Auto Scaling groups with multiple instance types and purchase options](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **NewInstancesProtectedFromScaleIn**: bool: Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see [Use instance scale-in protection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **NotificationConfiguration**: [NotificationConfiguration](#notificationconfiguration)
* **NotificationConfigurations**: [NotificationConfiguration](#notificationconfiguration)[]: Configures an Auto Scaling group to send notifications when specified events take place.
* **PlacementGroup**: string: The name of the placement group into which to launch your instances. For more information, see [Placement groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html) in the *Amazon EC2 User Guide*.
  A *cluster* placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group.
* **ServiceLinkedRoleARN**: string: The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other AWS service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named ``AWSServiceRoleForAutoScaling``, which it creates if it does not exist. For more information, see [Service-linked roles](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **SkipZonalShiftValidation**: bool (WriteOnly)
* **Tags**: [TagProperty](#tagproperty)[]: One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2 instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS volumes, specify the tags in a launch template but use caution. If the launch template specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto Scaling group. For more information, see [Tag Auto Scaling groups and instances](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **TargetGroupARNs**: string[]: The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see [Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **TerminationPolicies**: string[]: A policy or a list of policies that are used to select the instance to terminate. These policies are executed in the order that you list them. For more information, see [Configure termination policies for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html) in the *Amazon EC2 Auto Scaling User Guide*.
 Valid values: ``Default`` | ``AllocationStrategy`` | ``ClosestToNextInstanceHour`` | ``NewestInstance`` | ``OldestInstance`` | ``OldestLaunchConfiguration`` | ``OldestLaunchTemplate`` | ``arn:aws:lambda:region:account-id:function:my-function:my-alias``
* **TrafficSources**: [TrafficSourceIdentifier](#trafficsourceidentifier)[]: The traffic sources associated with this Auto Scaling group.
* **VPCZoneIdentifier**: string[]: A list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created.
 If this resource specifies public subnets and is also in a VPC that is defined in the same stack template, you must use the [DependsOn attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html) to declare a dependency on the [VPC-gateway attachment](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-ec2-vpc-gateway-attachment.html).
  When you update ``VPCZoneIdentifier``, this retains the same Auto Scaling group and replaces old instances with new ones, according to the specified subnets. To control how CloudFormation replaces the instances, add an [UpdatePolicy attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatepolicy.html) to your stack. Set the update policy to ``AutoScalingInstanceRefresh``. For more information, see the [AutoScalingInstanceRefresh policy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatepolicy.html#cfn-attributes-updatepolicy-instancerefresh).
  Required to launch instances into a nondefault VPC. If you specify ``VPCZoneIdentifier`` with ``AvailabilityZones``, the subnets that you specify for this property must reside in those Availability Zones.

## AWS.AutoScaling/LaunchConfigurationProperties
### Properties
* **AssociatePublicIpAddress**: bool: For Auto Scaling groups that are running in a virtual private cloud (VPC), specifies whether to assign a public IP address to the group's instances.
* **BlockDeviceMappings**: [BlockDeviceMapping](#blockdevicemapping)[]: Specifies how block devices are exposed to the instance. You can specify virtual devices and EBS volumes.
* **ClassicLinkVPCId**: string (WriteOnly): The ID of a ClassicLink-enabled VPC to link your EC2-Classic instances to.
* **ClassicLinkVPCSecurityGroups**: string[] (WriteOnly): The IDs of one or more security groups for the VPC that you specified in the ClassicLinkVPCId property.
* **EbsOptimized**: bool: Specifies whether the launch configuration is optimized for EBS I/O (true) or not (false).
* **IamInstanceProfile**: string: Provides the name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role.
* **ImageId**: string (Required): Provides the unique ID of the Amazon Machine Image (AMI) that was assigned during registration.
* **InstanceId**: string (WriteOnly): The ID of the Amazon EC2 instance you want to use to create the launch configuration.
* **InstanceMonitoring**: bool: Controls whether instances in this group are launched with detailed (true) or basic (false) monitoring.
* **InstanceType**: string (Required): Specifies the instance type of the EC2 instance.
* **KernelId**: string (WriteOnly): Provides the ID of the kernel associated with the EC2 AMI.
* **KeyName**: string: Provides the name of the EC2 key pair.
* **LaunchConfigurationName**: string (Identifier): The name of the launch configuration. This name must be unique per Region per account.
* **MetadataOptions**: [MetadataOptions](#metadataoptions): The metadata options for the instances.
* **PlacementTenancy**: string: The tenancy of the instance, either default or dedicated.
* **RamDiskId**: string (WriteOnly): The ID of the RAM disk to select.
* **SecurityGroups**: string[]: A list that contains the security groups to assign to the instances in the Auto Scaling group.
* **SpotPrice**: string: The maximum hourly price you are willing to pay for any Spot Instances launched to fulfill the request.
* **UserData**: string: The Base64-encoded user data to make available to the launched EC2 instances.

## AWS.AutoScaling/LifecycleHookProperties
### Properties
* **AutoScalingGroupName**: string (Required, Identifier): The name of the Auto Scaling group for the lifecycle hook.
* **DefaultResult**: string: The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The valid values are CONTINUE and ABANDON (default).
* **HeartbeatTimeout**: int: The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from 30 to 7200 seconds. The default value is 3600 seconds (1 hour). If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the DefaultResult property.
* **LifecycleHookName**: string (Identifier): The name of the lifecycle hook.
* **LifecycleTransition**: string (Required): The instance state to which you want to attach the lifecycle hook.
* **NotificationMetadata**: string: Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.
* **NotificationTargetARN**: string: The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in the transition state for the lifecycle hook. You can specify an Amazon SQS queue or an Amazon SNS topic. The notification message includes the following information: lifecycle action token, user account ID, Auto Scaling group name, lifecycle hook name, instance ID, lifecycle transition, and notification metadata.
* **RoleARN**: string: The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target, for example, an Amazon SNS topic or an Amazon SQS queue.

## AWS.AutoScaling/ScalingPolicyProperties
### Properties
* **AdjustmentType**: string: Specifies how the scaling adjustment is interpreted. The valid values are ChangeInCapacity, ExactCapacity, and PercentChangeInCapacity.
* **Arn**: string (ReadOnly, Identifier): The ARN of the AutoScaling scaling policy
* **AutoScalingGroupName**: string (Required): The name of the Auto Scaling group.
* **Cooldown**: string: The duration of the policy's cooldown period, in seconds. When a cooldown period is specified here, it overrides the default cooldown period defined for the Auto Scaling group.
* **EstimatedInstanceWarmup**: int: The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. If not provided, the default is to use the value from the default cooldown period for the Auto Scaling group. Valid only if the policy type is TargetTrackingScaling or StepScaling.
* **MetricAggregationType**: string: The aggregation type for the CloudWatch metrics. The valid values are Minimum, Maximum, and Average. If the aggregation type is null, the value is treated as Average. Valid only if the policy type is StepScaling.
* **MinAdjustmentMagnitude**: int: The minimum value to scale by when the adjustment type is PercentChangeInCapacity. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a MinAdjustmentMagnitude of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a MinAdjustmentMagnitude of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.
* **PolicyName**: string (ReadOnly)
* **PolicyType**: string: One of the following policy types: TargetTrackingScaling, StepScaling, SimpleScaling (default), PredictiveScaling
* **PredictiveScalingConfiguration**: [PredictiveScalingConfiguration](#predictivescalingconfiguration): A predictive scaling policy. Includes support for predefined metrics only.
* **ScalingAdjustment**: int: The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a positive value. Required if the policy type is SimpleScaling. (Not used with any other policy type.)
* **StepAdjustments**: [StepAdjustment](#stepadjustment)[]: A set of adjustments that enable you to scale based on the size of the alarm breach. Required if the policy type is StepScaling. (Not used with any other policy type.)
* **TargetTrackingConfiguration**: [TargetTrackingConfiguration](#targettrackingconfiguration): A target tracking scaling policy. Includes support for predefined or customized metrics.

## AWS.AutoScaling/ScheduledActionProperties
### Properties
* **AutoScalingGroupName**: string (Required, Identifier): The name of the Auto Scaling group.
* **DesiredCapacity**: int: The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.
* **EndTime**: string: The latest scheduled start time to return. If scheduled action names are provided, this parameter is ignored.
* **MaxSize**: int: The minimum size of the Auto Scaling group.
* **MinSize**: int: The minimum size of the Auto Scaling group.
* **Recurrence**: string: The recurring schedule for the action, in Unix cron syntax format. When StartTime and EndTime are specified with Recurrence , they form the boundaries of when the recurring action starts and stops.
* **ScheduledActionName**: string (ReadOnly, Identifier): Auto-generated unique identifier
* **StartTime**: string: The earliest scheduled start time to return. If scheduled action names are provided, this parameter is ignored.
* **TimeZone**: string: The time zone for the cron expression.

## AWS.AutoScaling/WarmPoolProperties
### Properties
* **AutoScalingGroupName**: string (Required, Identifier)
* **InstanceReusePolicy**: [InstanceReusePolicy](#instancereusepolicy)
* **MaxGroupPreparedCapacity**: int
* **MinSize**: int
* **PoolState**: string

## BaselineEbsBandwidthMbpsRequest
### Properties
* **Max**: int: The maximum value in Mbps.
* **Min**: int: The minimum value in Mbps.

## BaselinePerformanceFactorsRequest
### Properties
* **Cpu**: [CpuPerformanceFactorRequest](#cpuperformancefactorrequest): The CPU performance to consider, using an instance family as the baseline reference.

## BlockDevice
### Properties
* **DeleteOnTermination**: bool: Indicates whether the volume is deleted on instance termination. 
* **Encrypted**: bool: Specifies whether the volume should be encrypted. 
* **Iops**: int: The number of input/output (I/O) operations per second (IOPS) to provision for the volume. 
* **SnapshotId**: string: The snapshot ID of the volume to use.
* **Throughput**: int: The throughput (MiBps) to provision for a gp3 volume.
* **VolumeSize**: int: The volume size, in GiBs.
* **VolumeType**: string: The volume type.

## BlockDeviceMapping
### Properties
* **DeviceName**: string (Required): The device name exposed to the EC2 instance (for example, /dev/sdh or xvdh). 
* **Ebs**: [BlockDevice](#blockdevice): Parameters used to automatically set up EBS volumes when an instance is launched.
* **NoDevice**: bool: Setting this value to true suppresses the specified device included in the block device mapping of the AMI.
* **VirtualName**: string: The name of the virtual device.

## CapacityReservationSpecification
### Properties
* **CapacityReservationPreference**: string (Required): The capacity reservation preference. The following options are available: 
  +  ``capacity-reservations-only`` - Auto Scaling will only launch instances into a Capacity Reservation or Capacity Reservation resource group. If capacity isn't available, instances will fail to launch.
  +  ``capacity-reservations-first`` - Auto Scaling will try to launch instances into a Capacity Reservation or Capacity Reservation resource group first. If capacity isn't available, instances will run in On-Demand capacity.
  +  ``none`` - Auto Scaling will not launch instances into a Capacity Reservation. Instances will run in On-Demand capacity. 
  +  ``default`` - Auto Scaling uses the Capacity Reservation preference from your launch template or an open Capacity Reservation.
* **CapacityReservationTarget**: [CapacityReservationTarget](#capacityreservationtarget): Describes a target Capacity Reservation or Capacity Reservation resource group.

## CapacityReservationTarget
### Properties
* **CapacityReservationIds**: string[]: The Capacity Reservation IDs to launch instances into.
* **CapacityReservationResourceGroupArns**: string[]: The resource group ARNs of the Capacity Reservation to launch instances into.

## CpuPerformanceFactorRequest
### Properties
* **References**: [PerformanceFactorReferenceRequest](#performancefactorreferencerequest)[]: Specify an instance family to use as the baseline reference for CPU performance. All instance types that match your specified attributes will be compared against the CPU performance of the referenced instance family, regardless of CPU manufacturer or architecture differences. 
  Currently only one instance family can be specified in the list.

## CustomizedMetricSpecification
### Properties
* **Dimensions**: [MetricDimension](#metricdimension)[]
* **MetricName**: string
* **Metrics**: [TargetTrackingMetricDataQuery](#targettrackingmetricdataquery)[]
* **Namespace**: string
* **Period**: int
* **Statistic**: string
* **Unit**: string

## DistributionSegment
### Properties
* **TargetCapacityTypes**: string[] (Required): The capacity types to prioritize, in order. Amazon EC2 Auto Scaling attempts to launch instances in the priority order of the capacity types, and within each capacity type, in the order of instance types listed in your launch template ``Overrides``.
 The following lists the valid values:
  + on-demand-capacity-reservation On-Demand Capacity Reservations. + capacity-block Capacity Blocks. + interruptible-capacity-reservation Interruptible Capacity Reservations. + on-demand On-Demand capacity. Include this value to allow the group to fall back to On-Demand capacity when the preceding capacity types are unavailable.

## InstanceLifecyclePolicy
### Properties
* **RetentionTriggers**: [RetentionTriggers](#retentiontriggers): Specifies the conditions that trigger instance retention behavior. These triggers determine when instances should move to a ``Retained`` state instead of automatic termination. This allows you to maintain control over instance management when lifecycles transition and operations fail.

## InstanceMaintenancePolicy
### Properties
* **MaxHealthyPercentage**: int: Specifies the upper threshold as a percentage of the desired capacity of the Auto Scaling group. It represents the maximum percentage of the group that can be in service and healthy, or pending, to support your workload when replacing instances. Value range is 100 to 200. To clear a previously set value, specify a value of ``-1``.
 Both ``MinHealthyPercentage`` and ``MaxHealthyPercentage`` must be specified, and the difference between them cannot be greater than 100. A large range increases the number of instances that can be replaced at the same time.
* **MinHealthyPercentage**: int: Specifies the lower threshold as a percentage of the desired capacity of the Auto Scaling group. It represents the minimum percentage of the group to keep in service, healthy, and ready to use to support your workload when replacing instances. Value range is 0 to 100. To clear a previously set value, specify a value of ``-1``.

## InstanceRequirements
### Properties
* **AcceleratorCount**: [AcceleratorCountRequest](#acceleratorcountrequest): The minimum and maximum number of accelerators (GPUs, FPGAs, or AWS Inferentia chips) for an instance type.
 To exclude accelerator-enabled instance types, set ``Max`` to ``0``.
 Default: No minimum or maximum limits
* **AcceleratorManufacturers**: string[]: Indicates whether instance types must have accelerators by specific manufacturers.
  +  For instance types with NVIDIA devices, specify ``nvidia``.
  +  For instance types with AMD devices, specify ``amd``.
  +  For instance types with AWS devices, specify ``amazon-web-services``.
  +  For instance types with Xilinx devices, specify ``xilinx``.
  
 Default: Any manufacturer
* **AcceleratorNames**: string[]: Lists the accelerators that must be on an instance type.
  +  For instance types with NVIDIA A100 GPUs, specify ``a100``.
  +  For instance types with NVIDIA V100 GPUs, specify ``v100``.
  +  For instance types with NVIDIA K80 GPUs, specify ``k80``.
  +  For instance types with NVIDIA T4 GPUs, specify ``t4``.
  +  For instance types with NVIDIA M60 GPUs, specify ``m60``.
  +  For instance types with AMD Radeon Pro V520 GPUs, specify ``radeon-pro-v520``.
  +  For instance types with Xilinx VU9P FPGAs, specify ``vu9p``.
  
 Default: Any accelerator
* **AcceleratorTotalMemoryMiB**: [AcceleratorTotalMemoryMiBRequest](#acceleratortotalmemorymibrequest): The minimum and maximum total memory size for the accelerators on an instance type, in MiB.
 Default: No minimum or maximum limits
* **AcceleratorTypes**: string[]: Lists the accelerator types that must be on an instance type.
  +  For instance types with GPU accelerators, specify ``gpu``.
  +  For instance types with FPGA accelerators, specify ``fpga``.
  +  For instance types with inference accelerators, specify ``inference``.
  
 Default: Any accelerator type
* **AllowedInstanceTypes**: string[]: The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.
 You can use strings with one or more wild cards, represented by an asterisk (``*``), to allow an instance type, size, or generation. The following are examples: ``m5.8xlarge``, ``c5*.*``, ``m5a.*``, ``r*``, ``*3*``.
 For example, if you specify ``c5*``, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify ``m5a.*``, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.
  If you specify ``AllowedInstanceTypes``, you can't specify ``ExcludedInstanceTypes``.
  Default: All instance types
* **BareMetal**: string: Indicates whether bare metal instance types are included, excluded, or required.
 Default: ``excluded``
* **BaselineEbsBandwidthMbps**: [BaselineEbsBandwidthMbpsRequest](#baselineebsbandwidthmbpsrequest): The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see [Amazon EBS–optimized instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html) in the *Amazon EC2 User Guide*.
 Default: No minimum or maximum limits
* **BaselinePerformanceFactors**: [BaselinePerformanceFactorsRequest](#baselineperformancefactorsrequest): The baseline performance factors for the instance requirements.
* **BurstablePerformance**: string: Indicates whether burstable performance instance types are included, excluded, or required. For more information, see [Burstable performance instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html) in the *Amazon EC2 User Guide*.
 Default: ``excluded``
* **CpuManufacturers**: string[]: Lists which specific CPU manufacturers to include.
  +  For instance types with Intel CPUs, specify ``intel``.
  +  For instance types with AMD CPUs, specify ``amd``.
  +  For instance types with AWS CPUs, specify ``amazon-web-services``.
  +  For instance types with Apple CPUs, specify ``apple``.
  
  Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. 
  Default: Any manufacturer
* **ExcludedInstanceTypes**: string[]: The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (``*``), to exclude an instance family, type, size, or generation. The following are examples: ``m5.8xlarge``, ``c5*.*``, ``m5a.*``, ``r*``, ``*3*``. 
 For example, if you specify ``c5*``, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify ``m5a.*``, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.
  If you specify ``ExcludedInstanceTypes``, you can't specify ``AllowedInstanceTypes``.
  Default: No excluded instance types
* **InstanceGenerations**: string[]: Indicates whether current or previous generation instance types are included.
  +  For current generation instance types, specify ``current``. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.
  +  For previous generation instance types, specify ``previous``.
  
 Default: Any current or previous generation
* **LocalStorage**: string: Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see [Amazon EC2 instance store](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html) in the *Amazon EC2 User Guide*.
 Default: ``included``
* **LocalStorageTypes**: string[]: Indicates the type of local storage that is required.
  +  For instance types with hard disk drive (HDD) storage, specify ``hdd``.
  +  For instance types with solid state drive (SSD) storage, specify ``ssd``.
  
 Default: Any local storage type
* **MaxSpotPriceAsPercentageOfOptimalOnDemandPrice**: int: [Price protection] The price protection threshold for Spot Instances, as a percentage of an identified On-Demand price. The identified On-Demand price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from either the lowest priced current generation instance types or, failing that, the lowest priced previous generation instance types that match your attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price exceeds your specified threshold.
 The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage.
 If you set ``DesiredCapacityType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is based on the per-vCPU or per-memory price instead of the per instance price. 
  Only one of ``SpotMaxPricePercentageOverLowestPrice`` or ``MaxSpotPriceAsPercentageOfOptimalOnDemandPrice`` can be specified. If you don't specify either, Amazon EC2 Auto Scaling will automatically apply optimal price protection to consistently select from a wide range of instance types. To indicate no price protection threshold for Spot Instances, meaning you want to consider all instance types that match your attributes, include one of these parameters and specify a high value, such as ``999999``.
* **MemoryGiBPerVCpu**: [MemoryGiBPerVCpuRequest](#memorygibpervcpurequest): The minimum and maximum amount of memory per vCPU for an instance type, in GiB.
 Default: No minimum or maximum limits
* **MemoryMiB**: [MemoryMiBRequest](#memorymibrequest) (Required): The minimum and maximum instance memory size for an instance type, in MiB.
* **NetworkBandwidthGbps**: [NetworkBandwidthGbpsRequest](#networkbandwidthgbpsrequest): The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).
 Default: No minimum or maximum limits
* **NetworkInterfaceCount**: [NetworkInterfaceCountRequest](#networkinterfacecountrequest): The minimum and maximum number of network interfaces for an instance type.
 Default: No minimum or maximum limits
* **OnDemandMaxPricePercentageOverLowestPrice**: int: [Price protection] The price protection threshold for On-Demand Instances, as a percentage higher than an identified On-Demand price. The identified On-Demand price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from either the lowest priced current generation instance types or, failing that, the lowest priced previous generation instance types that match your attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price exceeds your specified threshold. 
 The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage.
 To turn off price protection, specify a high value, such as ``999999``. 
 If you set ``DesiredCapacityType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per instance price. 
 Default: ``20``
* **RequireHibernateSupport**: bool: Indicates whether instance types must provide On-Demand Instance hibernation support.
 Default: ``false``
* **SpotMaxPricePercentageOverLowestPrice**: int: [Price protection] The price protection threshold for Spot Instances, as a percentage higher than an identified Spot price. The identified Spot price is the price of the lowest priced current generation C, M, or R instance type with your specified attributes. If no current generation C, M, or R instance type matches your attributes, then the identified price is from either the lowest priced current generation instance types or, failing that, the lowest priced previous generation instance types that match your attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price exceeds your specified threshold.
 The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. 
 If you set ``DesiredCapacityType`` to ``vcpu`` or ``memory-mib``, the price protection threshold is based on the per-vCPU or per-memory price instead of the per instance price. 
  Only one of ``SpotMaxPricePercentageOverLowestPrice`` or ``MaxSpotPriceAsPercentageOfOptimalOnDemandPrice`` can be specified. If you don't specify either, Amazon EC2 Auto Scaling will automatically apply optimal price protection to consistently select from a wide range of instance types. To indicate no price protection threshold for Spot Instances, meaning you want to consider all instance types that match your attributes, include one of these parameters and specify a high value, such as ``999999``.
* **TotalLocalStorageGB**: [TotalLocalStorageGBRequest](#totallocalstoragegbrequest): The minimum and maximum total local storage size for an instance type, in GB.
 Default: No minimum or maximum limits
* **VCpuCount**: [VCpuCountRequest](#vcpucountrequest) (Required): The minimum and maximum number of vCPUs for an instance type.

## InstanceReusePolicy
### Properties
* **ReuseOnScaleIn**: bool

## InstancesDistribution
### Properties
* **DistributionSegments**: [DistributionSegment](#distributionsegment)[]: The Distribution Segments configuration. Each segment contains an ordered list of capacity types to prioritize.
 For more information, see [Use Distribution Segments to target multiple capacity types](https://docs.aws.amazon.com/autoscaling/ec2/userguide/use-distribution-segments.html) in the *Amazon EC2 Auto Scaling User Guide*.
* **OnDemandAllocationStrategy**: string: The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.
 The following lists the valid values:
  + lowest-price Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify InstanceRequirements. + prioritized You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify InstanceRequirements and cannot be used for groups that do.
* **OnDemandBaseCapacity**: int: The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.
 This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.
 Default: 0
  An update to this setting means a gradual replacement of instances to adjust the current On-Demand Instance levels. When replacing instances, Amazon EC2 Auto Scaling launches new instances before terminating the previous ones.
* **OnDemandPercentageAboveBaseCapacity**: int: Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond ``OnDemandBaseCapacity``. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.
 Default: 100
  An update to this setting means a gradual replacement of instances to adjust the current On-Demand and Spot Instance levels for your additional capacity higher than the base capacity. When replacing instances, Amazon EC2 Auto Scaling launches new instances before terminating the previous ones.
* **SpotAllocationStrategy**: string: The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.
 The following lists the valid values:
  + capacity-optimized Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use capacity-optimized-prioritized. + capacity-optimized-prioritized You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to prioritized, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify InstanceRequirements. + lowest-price Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the SpotInstancePools property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity. + price-capacity-optimized (recommended) The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.
* **SpotInstancePools**: int: The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the ``SpotAllocationStrategy`` is ``lowest-price``. Value must be in the range of 1–20.
 Default: 2
* **SpotMaxPrice**: string: The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.
  If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.
  Valid Range: Minimum value of 0.001

## LaunchTemplate
### Properties
* **LaunchTemplateSpecification**: [LaunchTemplateSpecification](#launchtemplatespecification) (Required): The launch template.
* **Overrides**: [LaunchTemplateOverrides](#launchtemplateoverrides)[]: Any properties that you specify override the same properties in the launch template.

## LaunchTemplateOverrides
### Properties
* **ImageId**: string: The ID of the Amazon Machine Image (AMI) to use for instances launched with this override. When using Instance Refresh with ``ReplaceRootVolume`` strategy, this specifies the AMI for root volume replacement operations. 
  For ``ReplaceRootVolume`` operations: 
  +  All overrides in the ``MixedInstancesPolicy`` must specify an ImageId
  +  The AMI must contain only a single root volume
  +  Root volume replacement doesn't support multi-volume AMIs
* **InstanceRequirements**: [InstanceRequirements](#instancerequirements): The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.
 You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. 
  If you specify ``InstanceRequirements``, you can't specify ``InstanceType``.
* **InstanceType**: string: The instance type, such as ``m3.xlarge``. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) in the *Amazon EC2 User Guide*.
 You can specify up to 40 instance types per Auto Scaling group.
* **LaunchTemplateSpecification**: [LaunchTemplateSpecification](#launchtemplatespecification): Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that's specified in the ``LaunchTemplate`` definition. For more information, see [Specifying a different launch template for an instance type](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html) in the *Amazon EC2 Auto Scaling User Guide*. 
 You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the ``LaunchTemplate`` definition count towards this limit.
* **WeightedCapacity**: string: If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a ``WeightedCapacity`` of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see [Configure instance weighting for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html) in the *Amazon EC2 Auto Scaling User Guide*. Value must be in the range of 1-999. 
 If you specify a value for ``WeightedCapacity`` for one instance type, you must specify a value for ``WeightedCapacity`` for all of them.
  Every Auto Scaling group has three size parameters (``DesiredCapacity``, ``MaxSize``, and ``MinSize``). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.

## LaunchTemplateSpecification
### Properties
* **LaunchTemplateId**: string: The ID of the launch template.
 You must specify the ``LaunchTemplateID`` or the ``LaunchTemplateName``, but not both.
* **LaunchTemplateName**: string: The name of the launch template.
 You must specify the ``LaunchTemplateName`` or the ``LaunchTemplateID``, but not both.
* **Version**: string (Required): The version number of the launch template.
 Specifying ``$Latest`` or ``$Default`` for the template version number is not supported. However, you can specify ``LatestVersionNumber`` or ``DefaultVersionNumber`` using the ``Fn::GetAtt`` intrinsic function. For more information, see [Fn::GetAtt](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-getatt.html).
  For an example of using the ``Fn::GetAtt`` function, see the [Examples](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-autoscaling-autoscalinggroup.html#aws-resource-autoscaling-autoscalinggroup--examples) section of the ``AWS::AutoScaling::AutoScalingGroup`` resource.

## LifecycleHookSpecification
### Properties
* **DefaultResult**: string: The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is ``ABANDON``.
 Valid values: ``CONTINUE`` | ``ABANDON``
* **HeartbeatTimeout**: int: The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from ``30`` to ``7200`` seconds. The default value is ``3600`` seconds (1 hour).
* **LifecycleHookName**: string (Required): The name of the lifecycle hook.
* **LifecycleTransition**: string (Required): The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.
  +  To create a lifecycle hook for scale-out events, specify ``autoscaling:EC2_INSTANCE_LAUNCHING``.
  +  To create a lifecycle hook for scale-in events, specify ``autoscaling:EC2_INSTANCE_TERMINATING``.
* **NotificationMetadata**: string: Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.
* **NotificationTargetARN**: string: The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.
* **RoleARN**: string: The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see [Prepare to add a lifecycle hook to your Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html) in the *Amazon EC2 Auto Scaling User Guide*.
 Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.

## MemoryGiBPerVCpuRequest
### Properties
* **Max**: int: The memory maximum in GiB.
* **Min**: int: The memory minimum in GiB.

## MemoryMiBRequest
### Properties
* **Max**: int: The memory maximum in MiB.
* **Min**: int: The memory minimum in MiB.

## MetadataOptions
### Properties
* **HttpEndpoint**: string: This parameter enables or disables the HTTP metadata endpoint on your instances.
* **HttpPutResponseHopLimit**: int: The desired HTTP PUT response hop limit for instance metadata requests.
* **HttpTokens**: string: The state of token usage for your instance metadata requests.

## Metric
### Properties
* **Dimensions**: [MetricDimension](#metricdimension)[]
* **MetricName**: string (Required)
* **Namespace**: string (Required)

## MetricDataQuery
### Properties
* **Expression**: string
* **Id**: string (Required)
* **Label**: string
* **MetricStat**: [MetricStat](#metricstat)
* **ReturnData**: bool

## MetricDimension
### Properties
* **Name**: string (Required)
* **Value**: string (Required)

## MetricsCollection
### Properties
* **Granularity**: string (Required): The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only valid value is ``1Minute``.
* **Metrics**: string[]: Identifies the metrics to enable.
 You can specify one or more of the following metrics:
  +   ``GroupMinSize`` 
  +   ``GroupMaxSize`` 
  +   ``GroupDesiredCapacity`` 
  +   ``GroupInServiceInstances`` 
  +   ``GroupPendingInstances`` 
  +   ``GroupStandbyInstances`` 
  +   ``GroupTerminatingInstances`` 
  +   ``GroupTotalInstances`` 
  +   ``GroupInServiceCapacity`` 
  +   ``GroupPendingCapacity`` 
  +   ``GroupStandbyCapacity`` 
  +   ``GroupTerminatingCapacity`` 
  +   ``GroupTotalCapacity`` 
  +   ``WarmPoolDesiredCapacity`` 
  +   ``WarmPoolWarmedCapacity`` 
  +   ``WarmPoolPendingCapacity`` 
  +   ``WarmPoolTerminatingCapacity`` 
  +   ``WarmPoolTotalCapacity`` 
  +   ``GroupAndWarmPoolDesiredCapacity`` 
  +   ``GroupAndWarmPoolTotalCapacity`` 
  
 If you specify ``Granularity`` and don't specify any metrics, all metrics are enabled.
 For more information, see [Amazon CloudWatch metrics for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-metrics.html) in the *Amazon EC2 Auto Scaling User Guide*.

## MetricStat
### Properties
* **Metric**: [Metric](#metric) (Required)
* **Stat**: string (Required)
* **Unit**: string

## MixedInstancesPolicy
### Properties
* **InstancesDistribution**: [InstancesDistribution](#instancesdistribution): The instances distribution.
* **LaunchTemplate**: [LaunchTemplate](#launchtemplate) (Required): One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill the configured capacities.

## NetworkBandwidthGbpsRequest
### Properties
* **Max**: int: The maximum amount of network bandwidth, in gigabits per second (Gbps).
* **Min**: int: The minimum amount of network bandwidth, in gigabits per second (Gbps).

## NetworkInterfaceCountRequest
### Properties
* **Max**: int: The maximum number of network interfaces.
* **Min**: int: The minimum number of network interfaces.

## NotificationConfiguration
### Properties
* **NotificationTypes**: string[]: A list of event types that send a notification. Event types can include any of the following types. 
 *Allowed values*:
  +   ``autoscaling:EC2_INSTANCE_LAUNCH`` 
  +   ``autoscaling:EC2_INSTANCE_LAUNCH_ERROR`` 
  +   ``autoscaling:EC2_INSTANCE_TERMINATE`` 
  +   ``autoscaling:EC2_INSTANCE_TERMINATE_ERROR`` 
  +   ``autoscaling:TEST_NOTIFICATION``
* **TopicARN**: string | string[] (Required): The Amazon Resource Name (ARN) of the Amazon SNS topic.

## PerformanceFactorReferenceRequest
### Properties
* **InstanceFamily**: string: The instance family to use as a baseline reference. 
  Make sure that you specify the correct value for the instance family. The instance family is everything before the period (.) in the instance type name. For example, in the instance ``c6i.large``, the instance family is ``c6i``, not ``c6``. For more information, see [Amazon EC2 instance type naming conventions](https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html) in *Amazon EC2 Instance Types*.
  The following instance types are *not supported* for performance protection.
  +   ``c1`` 
  +   ``g3| g3s`` 
  +   ``hpc7g`` 
  +   ``m1| m2`` 
  +   ``mac1 | mac2 | mac2-m1ultra | mac2-m2 | mac2-m2pro`` 
  +   ``p3dn | p4d | p5`` 
  +   ``t1`` 
  +   ``u-12tb1 | u-18tb1 | u-24tb1 | u-3tb1 | u-6tb1 | u-9tb1 | u7i-12tb | u7in-16tb | u7in-24tb | u7in-32tb`` 
  
 If you performance protection by specifying a supported instance family, the returned instance types will exclude the preceding unsupported instance families.
 If you specify an unsupported instance family as a value for baseline performance, the API returns an empty response.

## PredefinedMetricSpecification
### Properties
* **PredefinedMetricType**: string (Required)
* **ResourceLabel**: string

## PredictiveScalingConfiguration
### Properties
* **MaxCapacityBreachBehavior**: string
* **MaxCapacityBuffer**: int
* **MetricSpecifications**: [PredictiveScalingMetricSpecification](#predictivescalingmetricspecification)[] (Required)
* **Mode**: string
* **SchedulingBufferTime**: int

## PredictiveScalingCustomizedCapacityMetric
### Properties
* **MetricDataQueries**: [MetricDataQuery](#metricdataquery)[] (Required)

## PredictiveScalingCustomizedLoadMetric
### Properties
* **MetricDataQueries**: [MetricDataQuery](#metricdataquery)[] (Required)

## PredictiveScalingCustomizedScalingMetric
### Properties
* **MetricDataQueries**: [MetricDataQuery](#metricdataquery)[] (Required)

## PredictiveScalingMetricSpecification
### Properties
* **CustomizedCapacityMetricSpecification**: [PredictiveScalingCustomizedCapacityMetric](#predictivescalingcustomizedcapacitymetric)
* **CustomizedLoadMetricSpecification**: [PredictiveScalingCustomizedLoadMetric](#predictivescalingcustomizedloadmetric)
* **CustomizedScalingMetricSpecification**: [PredictiveScalingCustomizedScalingMetric](#predictivescalingcustomizedscalingmetric)
* **PredefinedLoadMetricSpecification**: [PredictiveScalingPredefinedLoadMetric](#predictivescalingpredefinedloadmetric)
* **PredefinedMetricPairSpecification**: [PredictiveScalingPredefinedMetricPair](#predictivescalingpredefinedmetricpair)
* **PredefinedScalingMetricSpecification**: [PredictiveScalingPredefinedScalingMetric](#predictivescalingpredefinedscalingmetric)
* **TargetValue**: int (Required)

## PredictiveScalingPredefinedLoadMetric
### Properties
* **PredefinedMetricType**: string (Required)
* **ResourceLabel**: string

## PredictiveScalingPredefinedMetricPair
### Properties
* **PredefinedMetricType**: string (Required)
* **ResourceLabel**: string

## PredictiveScalingPredefinedScalingMetric
### Properties
* **PredefinedMetricType**: string (Required)
* **ResourceLabel**: string

## RetentionTriggers
### Properties
* **TerminateHookAbandon**: string: Specifies the action when a termination lifecycle hook is abandoned due to failure, timeout, or explicit abandonment (calling CompleteLifecycleAction). 
  Set to ``retain`` to move instances to a retained state. Set to ``terminate`` for default termination behavior. 
  Retained instances don't count toward desired capacity and remain until you call ``TerminateInstanceInAutoScalingGroup``.

## StepAdjustment
### Properties
* **MetricIntervalLowerBound**: int
* **MetricIntervalUpperBound**: int
* **ScalingAdjustment**: int (Required)

## TagProperty
### Properties
* **Key**: string (Required): The tag key.
* **PropagateAtLaunch**: bool (Required): Set to ``true`` if you want CloudFormation to copy the tag to EC2 instances that are launched as part of the Auto Scaling group. Set to ``false`` if you want the tag attached only to the Auto Scaling group and not copied to any instances launched as part of the Auto Scaling group.
* **Value**: string (Required): The tag value.

## TargetTrackingConfiguration
### Properties
* **CustomizedMetricSpecification**: [CustomizedMetricSpecification](#customizedmetricspecification)
* **DisableScaleIn**: bool
* **PredefinedMetricSpecification**: [PredefinedMetricSpecification](#predefinedmetricspecification)
* **TargetValue**: int (Required)

## TargetTrackingMetricDataQuery
### Properties
* **Expression**: string
* **Id**: string (Required)
* **Label**: string
* **MetricStat**: [TargetTrackingMetricStat](#targettrackingmetricstat)
* **Period**: int
* **ReturnData**: bool

## TargetTrackingMetricStat
### Properties
* **Metric**: [Metric](#metric) (Required)
* **Period**: int
* **Stat**: string (Required)
* **Unit**: string

## TotalLocalStorageGBRequest
### Properties
* **Max**: int: The storage maximum in GB.
* **Min**: int: The storage minimum in GB.

## TrafficSourceIdentifier
### Properties
* **Identifier**: string (Required): Identifies the traffic source.
 For Application Load Balancers, Gateway Load Balancers, Network Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group in this account and Region. For Classic Load Balancers, this will be the name of the Classic Load Balancer in this account and Region.
 For example: 
  +  Application Load Balancer ARN: ``arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456``
  +  Classic Load Balancer name: ``my-classic-load-balancer``
  +  VPC Lattice ARN: ``arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890123456``
  
 To get the ARN of a target group for a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer, or the name of a Classic Load Balancer, use the Elastic Load Balancing [DescribeTargetGroups](https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html) and [DescribeLoadBalancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html) API operations.
 To get the ARN of a target group for VPC Lattice, use the VPC Lattice [GetTargetGroup](https://docs.aws.amazon.com/vpc-lattice/latest/APIReference/API_GetTargetGroup.html) API operation.
* **Type**: string (Required): Provides additional context for the value of ``Identifier``.
 The following lists the valid values:
  +  ``elb`` if ``Identifier`` is the name of a Classic Load Balancer.
  +  ``elbv2`` if ``Identifier`` is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.
  +  ``vpc-lattice`` if ``Identifier`` is the ARN of a VPC Lattice target group.
  
 Required if the identifier is the name of a Classic Load Balancer.

## VCpuCountRequest
### Properties
* **Max**: int: The maximum number of vCPUs.
* **Min**: int: The minimum number of vCPUs.

