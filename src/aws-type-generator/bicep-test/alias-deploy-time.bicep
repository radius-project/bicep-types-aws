// expect: none
extension aws

param application string
param environment string

var prefix = '${application}-${environment}'

resource fromParam 'AWS.EC2/PlacementGroup@default' = {
  alias: application
  properties: {
    Strategy: 'cluster'
  }
}

resource fromVariable 'AWS.EC2/PlacementGroup@default' = {
  alias: prefix
  properties: {
    Strategy: 'cluster'
  }
}

resource fromInterpolation 'AWS.EC2/PlacementGroup@default' = {
  alias: '${application}-${environment}-spread'
  properties: {
    Strategy: 'spread'
  }
}

resource fromUniqueString 'AWS.EC2/PlacementGroup@default' = {
  alias: 'group-${uniqueString(application, environment)}'
  properties: {
    Strategy: 'partition'
  }
}
