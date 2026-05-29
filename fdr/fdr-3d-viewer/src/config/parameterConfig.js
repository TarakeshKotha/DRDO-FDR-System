const parameterConfig = {

  // NAVIGATION
  latitude: {
    label: "Latitude",
    category: "Navigation",
    unit: "deg",
  },

  longitude: {
    label: "Longitude",
    category: "Navigation",
    unit: "deg",
  },

  gps_altitude: {
    label: "GPS Altitude",
    category: "Navigation",
    unit: "ft",
  },

  ground_speed: {
    label: "Ground Speed",
    category: "Navigation",
    unit: "knots",
    warningMax: 700,
    warningMessage: "HIGH SPEED",
  },

  vertical_speed: {
    label: "Vertical Speed",
    category: "Navigation",
    unit: "ft/min",
    warningMax: 3000,
    warningMessage:
      "HIGH VERTICAL SPEED",
  },

  heading: {
    label: "Heading",
    category: "Navigation",
    unit: "deg",
  },

  // ORIENTATION
  pitch_angle: {
    label: "Pitch Angle",
    category: "Orientation",
    unit: "deg",
    warningMax: 35,
    warningMessage:
      "HIGH PITCH ANGLE",
  },

  roll_angle: {
    label: "Roll Angle",
    category: "Orientation",
    unit: "deg",
    warningMax: 45,
    warningMessage:
      "HIGH ROLL ANGLE",
  },

  yaw_angle: {
    label: "Yaw Angle",
    category: "Orientation",
    unit: "deg",
  },

  // ENGINE
  engine1_rpm: {
    label: "Engine 1 RPM",
    category: "Engine",
    unit: "RPM",
    warningMax: 4500,
    warningMessage:
      "ENGINE 1 RPM HIGH",
  },

  engine2_rpm: {
    label: "Engine 2 RPM",
    category: "Engine",
    unit: "RPM",
    warningMax: 4500,
    warningMessage:
      "ENGINE 2 RPM HIGH",
  },

  engine1_egt: {
    label: "Engine 1 EGT",
    category: "Engine",
    unit: "°C",
    warningMax: 120,
    warningMessage:
      "ENGINE 1 OVERHEAT",
  },

  engine2_egt: {
    label: "Engine 2 EGT",
    category: "Engine",
    unit: "°C",
    warningMax: 120,
    warningMessage:
      "ENGINE 2 OVERHEAT",
  },

  // FUEL
  fuel_tank_left: {
    label: "Fuel Tank Left",
    category: "Fuel",
    unit: "%",
    warningMin: 20,
    warningMessage:
      "LOW LEFT FUEL",
  },

  fuel_tank_right: {
    label: "Fuel Tank Right",
    category: "Fuel",
    unit: "%",
    warningMin: 20,
    warningMessage:
      "LOW RIGHT FUEL",
  },

  fuel_pressure: {
    label: "Fuel Pressure",
    category: "Fuel",
    unit: "PSI",
    warningMin: 25,
    warningMessage:
      "LOW FUEL PRESSURE",
  },

  // ELECTRICAL
  battery_voltage: {
    label: "Battery Voltage",
    category: "Electrical",
    unit: "V",
    warningMin: 20,
    warningMessage:
      "LOW BATTERY",
  },

  generator_voltage: {
    label: "Generator Voltage",
    category: "Electrical",
    unit: "V",
  },

  // LANDING
  landing_gear_position: {
    label: "Landing Gear",
    category: "Landing",
    unit: "",
  },

  brake_pressure: {
    label: "Brake Pressure",
    category: "Landing",
    unit: "PSI",
  },

  // ENVIRONMENT
  outside_air_temperature: {
    label:
      "Outside Air Temp",
    category: "Environment",
    unit: "°C",
  },

  humidity: {
    label: "Humidity",
    category: "Environment",
    unit: "%",
  },

  // MISSION
  radar_mode: {
    label: "Radar Mode",
    category: "Mission",
    unit: "",
  },

  target_lock_status: {
    label: "Target Lock",
    category: "Mission",
    unit: "",
  },

  // HEALTH
  warning_level: {
    label: "Warning Level",
    category: "Health",
    unit: "",
  },

  sensor_health: {
    label: "Sensor Health",
    category: "Health",
    unit: "%",
    warningMin: 70,
    warningMessage:
      "SENSOR HEALTH LOW",
  },

};

export default parameterConfig;