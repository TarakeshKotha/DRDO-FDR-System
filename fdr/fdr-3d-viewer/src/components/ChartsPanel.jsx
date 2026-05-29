import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function ChartsPanel({
  flightData,
}) {

  // CHART DATA
  const chartData =
    flightData.map(
      (frame, index) => ({

        time: index,

        altitude:
          frame.parameters
            .gps_altitude,

        speed:
          frame.parameters
            .ground_speed,

        rpm:
          frame.parameters
            .engine1_rpm,

      })
    );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "1fr 1fr 1fr",
        gap: "15px",
        padding: "15px",
        background:
          "rgba(0,0,0,0.92)",
        borderTop:
          "1px solid #0ea5e9",
        height: "260px",
      }}
    >

      {/* ALTITUDE */}
      <ChartCard title="Altitude">

        <ResponsiveContainer
          width="100%"
          height={180}
        >

          <LineChart
            data={chartData}
          >

            <CartesianGrid
              stroke="#1e293b"
            />

            <XAxis
              dataKey="time"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="altitude"
              stroke="#22d3ee"
              strokeWidth={2}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </ChartCard>

      {/* SPEED */}
      <ChartCard title="Ground Speed">

        <ResponsiveContainer
          width="100%"
          height={180}
        >

          <LineChart
            data={chartData}
          >

            <CartesianGrid
              stroke="#1e293b"
            />

            <XAxis
              dataKey="time"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="speed"
              stroke="#22c55e"
              strokeWidth={2}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </ChartCard>

      {/* RPM */}
      <ChartCard title="Engine RPM">

        <ResponsiveContainer
          width="100%"
          height={180}
        >

          <LineChart
            data={chartData}
          >

            <CartesianGrid
              stroke="#1e293b"
            />

            <XAxis
              dataKey="time"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="rpm"
              stroke="#f97316"
              strokeWidth={2}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </ChartCard>

    </div>
  );
}

function ChartCard({
  title,
  children,
}) {

  return (
    <div
      style={{
        background:
          "rgba(15,23,42,0.9)",
        border:
          "1px solid #0ea5e9",
        borderRadius: "10px",
        padding: "10px",
      }}
    >

      <h3
        style={{
          color: "#22d3ee",
          marginBottom: "10px",
          fontSize: "16px",
        }}
      >
        {title}
      </h3>

      {children}

    </div>
  );
}