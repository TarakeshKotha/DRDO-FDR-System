export default function AnalyticsPanel({
  flightData,
}) {

  const totalFrames =
    flightData.length;

  const maxSpeed = Math.max(
    ...flightData.map(
      (f) =>
        f.parameters.ground_speed
    )
  );

  const maxAltitude = Math.max(
    ...flightData.map(
      (f) =>
        f.parameters.gps_altitude
    )
  );

  const maxRoll = Math.max(
    ...flightData.map(
      (f) =>
        f.parameters.roll_angle
    )
  );

  return (
    <div
      style={{
        background:
          "rgba(15,23,42,0.8)",
        border:
          "1px solid #0ea5e9",
        borderRadius: "10px",
        padding: "15px",
        marginTop: "20px",
      }}
    >

      <h3
        style={{
          color: "#22d3ee",
          marginBottom: "15px",
          fontSize: "18px",
        }}
      >
        Mission Summary
      </h3>

      <div style={itemStyle}>
        <span>Total Frames</span>
        <span>{totalFrames}</span>
      </div>

      <div style={itemStyle}>
        <span>Max Speed</span>
        <span>{maxSpeed} knots</span>
      </div>

      <div style={itemStyle}>
        <span>Max Altitude</span>
        <span>{maxAltitude} ft</span>
      </div>

      <div style={itemStyle}>
        <span>Max Roll</span>
        <span>{maxRoll}°</span>
      </div>

    </div>
  );
}

const itemStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "10px",
  color: "#cbd5e1",
  fontSize: "14px",
};