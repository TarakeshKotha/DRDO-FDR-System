const flightData = [

  {
    timestamp: 0,

    position: {
      x: 0,
      y: 0,
      z: 0,
    },

    orientation: {
      pitch: 0,
      roll: 0,
      yaw: 0,
    },

    parameters: {

      latitude: 17.385,
      longitude: 78.486,

      gps_altitude: 1200,
      ground_speed: 320,
      vertical_speed: 500,
      heading: 90,

      pitch_angle: 5,
      roll_angle: 10,
      yaw_angle: 2,

      engine1_rpm: 3200,
      engine2_rpm: 3180,

      engine1_egt: 90,
      engine2_egt: 92,

      fuel_tank_left: 95,
      fuel_tank_right: 94,

      fuel_pressure: 45,

      battery_voltage: 28,
      generator_voltage: 28,

      landing_gear_position: "UP",

      brake_pressure: 0,

      outside_air_temperature: -15,
      humidity: 40,

      radar_mode: "TRACK",

      target_lock_status: "LOCKED",

      warning_level: "LOW",

      sensor_health: 98,

    },
  },

  {
    timestamp: 1,

    position: {
      x: 5,
      y: 3,
      z: 8,
    },

    orientation: {
      pitch: 10,
      roll: 20,
      yaw: 5,
    },

    parameters: {

      latitude: 17.390,
      longitude: 78.490,

      gps_altitude: 4000,
      ground_speed: 720,
      vertical_speed: 1800,
      heading: 120,

      pitch_angle: 15,
      roll_angle: 48,
      yaw_angle: 8,

      engine1_rpm: 4600,
      engine2_rpm: 4580,

      engine1_egt: 130,
      engine2_egt: 128,

      fuel_tank_left: 80,
      fuel_tank_right: 78,

      fuel_pressure: 60,

      battery_voltage: 27,
      generator_voltage: 28,

      landing_gear_position: "UP",

      brake_pressure: 0,

      outside_air_temperature: -25,
      humidity: 22,

      radar_mode: "SEARCH",

      target_lock_status: "UNLOCKED",

      warning_level: "HIGH",

      sensor_health: 88,

    },
  },

];

export default flightData;