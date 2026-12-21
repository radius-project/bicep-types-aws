// expect: BCP120
extension aws

resource stream 'AWS.Kinesis/Stream@default' = {
  alias: 'events'
  properties: {
    Name: 'events'
  }
}

// Radius keys the resource by its alias before deploying it, so the alias
// can't come from a value another resource returns.
resource group 'AWS.EC2/PlacementGroup@default' = {
  alias: stream.properties.Arn
  properties: {
    Strategy: 'cluster'
  }
}
