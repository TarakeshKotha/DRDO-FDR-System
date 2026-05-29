import { useState, useEffect } from "react";

import { Canvas } from "@react-three/fiber";

import {

  OrbitControls,
  Grid,
  Stars,

} from "@react-three/drei";

import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,

} from "recharts";

import Aircraft from "./Aircraft";

import FlightPath from "./FlightPath";

import Terrain from "./Terrain";

import API from "./api";

import "./App.css";

export default function App() {

  // =========================================
  // STATES
  // =========================================

  const [cameraMode, setCameraMode] =
    useState("CHASE");

  const [isPlaying, setIsPlaying] =
    useState(true);

  const [speed, setSpeed] =
    useState(1);

  const [telemetryFrames,
    setTelemetryFrames] =
    useState([]);

  const [events, setEvents] =
    useState([]);

  const [currentFrame,
    setCurrentFrame] =
    useState(0);

  const [fileName,
    setFileName] =
    useState("");

  // =========================================
  // REAL TIMESTAMP PLAYBACK
  // =========================================

  useEffect(() => {

    if (
      !isPlaying ||
      telemetryFrames.length < 2
    )
      return;

    let timeout;

    const current =
      telemetryFrames[currentFrame];

    const next =
      telemetryFrames[currentFrame + 1];

    if (
      !current ||
      !next
    )
      return;

    const currentTime =
      current.timestamp || 0;

    const nextTime =
      next.timestamp || 0;

    let delay =
      nextTime - currentTime;

    if (
      delay <= 0 ||
      delay > 1000
    ) {

      delay = 35;

    }

    delay =
      delay / speed;

    timeout =
      setTimeout(() => {

        setCurrentFrame((prev) => {

          if (
            prev >=
            telemetryFrames.length - 1
          ) {

            return prev;

          }

          return prev + 1;

        });

      }, delay);

    return () =>
      clearTimeout(timeout);

  }, [

    currentFrame,
    isPlaying,
    speed,
    telemetryFrames,

  ]);

  // =========================================
  // CURRENT FRAME
  // =========================================

  const frame =
    telemetryFrames[currentFrame]
    || {};

  // =========================================
  // FILE UPLOAD
  // =========================================

  const handleUpload =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      setFileName(file.name);

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      try {

        // UPLOAD

        const uploadRes =
          await API.post(

            "/upload-flight",

            formData,

            {
              headers: {

                "Content-Type":
                  "multipart/form-data",

              },
            }

          );

        const flightId =
          uploadRes.data.flight_id;

        // TELEMETRY

        const telemetryRes =
          await API.get(

            `/flight/${flightId}/telemetry`

          );

        setTelemetryFrames(
          telemetryRes.data || []
        );

        // EVENTS

        try {

          const eventsRes =
            await API.get(

              `/flight/${flightId}/events`

            );

          setEvents(
            eventsRes.data || []
          );

        } catch {

          setEvents([]);

        }

        setCurrentFrame(0);

      } catch (err) {

        console.error(err);

        alert(
          "Backend connection failed"
        );

      }

    };

  // =========================================
  // TELEMETRY
  // =========================================

 const telemetry = {

  altitude:
    frame.position?.y || 0,

  speed:
    frame.parameters?.ground_speed || 0,

  trueAirspeed:
    frame.parameters?.true_airspeed || 0,

  verticalSpeed:
    frame.parameters?.vertical_speed || 0,

  heading:
    frame.parameters?.heading || 0,

  mach:
    frame.parameters?.mach_number || 0,

  flightPhase:
    frame.parameters?.flight_phase || "UNKNOWN",

  pitch:
    frame.orientation?.pitch || 0,

  roll:
    frame.orientation?.roll || 0,

  yaw:
    frame.orientation?.yaw || 0,

  aoa:
    frame.parameters?.angle_of_attack || 0,

  sideslip:
    frame.parameters?.side_slip_angle || 0,

  turnRate:
    frame.parameters?.turn_rate_deg_s || 0,

  loadFactor:
    frame.parameters?.load_factor || 0,

  gx:
    frame.parameters?.Gx || 0,

  gy:
    frame.parameters?.Gy || 0,

  gz:
    frame.parameters?.Gz || 0,

  engine1:
    frame.parameters?.engine1_rpm || 0,

  engine2:
    frame.parameters?.engine2_rpm || 0,

  engine1EGT:
    frame.parameters?.engine1_egt || 0,

  engine2EGT:
    frame.parameters?.engine2_egt || 0,

  oilPressure1:
    frame.parameters?.engine1_oil_pressure || 0,

  oilPressure2:
    frame.parameters?.engine2_oil_pressure || 0,

  thrust:
    frame.parameters?.thrust_level || 0,

  fuelTotal:
    frame.parameters?.total_fuel_on_board || 0,

  fuelUsed:
    frame.parameters?.fuel_used_total || 0,

  fuelBurn:
    frame.parameters?.fuel_consumption_rate || 0,

  fuelPressure:
    frame.parameters?.fuel_pressure || 0,

  outsideTemp:
    frame.parameters?.outside_air_temperature || 0,

  windSpeed:
    frame.parameters?.wind_speed || 0,

  windDirection:
    frame.parameters?.wind_direction || 0,

  radioAltitude:
    frame.parameters?.radio_altitude || 0,

  hydPressureA:
    frame.parameters?.hydraulic_pressure_a || 0,

  hydPressureB:
    frame.parameters?.hydraulic_pressure_b || 0,

  batteryVoltage:
    frame.parameters?.battery_voltage || 0,

  gear:
    frame.parameters?.landing_gear_position || 0,

  masterWarning:
    frame.parameters?.master_warning || 0,

  masterCaution:
    frame.parameters?.master_caution || 0,

  stall:
    frame.parameters?.warn_stall || 0,

  overspeed:
    frame.parameters?.warn_overspeed || 0,

  overG:
    frame.parameters?.warn_overG || 0,

  lowFuel:
    frame.parameters?.warn_low_fuel || 0,

};

  // =========================================
  // CHART DATA
  // =========================================

  const chartData =
    telemetryFrames
      .slice(
        Math.max(
          0,
          currentFrame - 60
        ),
        currentFrame + 1
      )
      .map((f) => ({

        altitude:
          f.position?.y || 0,

      speed:
  f.parameters?.ground_speed || 0,

        rpm:
          f.parameters?.engine1_rpm || 0,

      }));

  return (

    <div className="app">

      {/* ========================================= */}
      {/* LEFT PANEL */}
      {/* ========================================= */}

      <div className="leftPanel">

        <h1>
          FDR ANALYSIS
        </h1>

        {/* FILE */}

        <div className="panelCard">

          <h2>
            Upload FDR CSV
          </h2>

          <input
            type="file"
            accept=".csv"
            onChange={handleUpload}
          />

          <div className="fileName">

            {fileName}

          </div>

        </div>

        {/* PLAYBACK */}

        <div className="panelCard">

          <div className="buttonRow">

            <button
              onClick={() =>
                setIsPlaying(true)
              }
            >
              ▶ Play
            </button>

            <button
              onClick={() =>
                setIsPlaying(false)
              }
            >
              ⏸ Pause
            </button>

          </div>

        </div>

        {/* SPEED */}

        <div className="panelCard">

          <h2>
            Replay Speed
          </h2>

          <div className="buttonRow">

            {[0.5, 1, 2, 4].map(
              (s) => (

                <button
                  key={s}
                  onClick={() =>
                    setSpeed(s)
                  }
                >
                  {s}x
                </button>

              )
            )}

          </div>

        </div>

        {/* CAMERA */}

        <div className="panelCard">

          <h2>
            Camera
          </h2>

          <div className="buttonRow">

            {[
              "CHASE",
              "TOP",
              "SIDE",
              "FREE",
            ].map((mode) => (

              <button
                key={mode}
                onClick={() =>
                  setCameraMode(mode)
                }
              >
                {mode}
              </button>

            ))}

          </div>

        </div>

      </div>

      {/* ========================================= */}
      {/* CENTER */}
      {/* ========================================= */}

      <div className="centerPanel">

        {/* TOP BAR */}

        <div className="topBar">

          <h1>
            Rafale FDR System
          </h1>

          <div>
            Camera:
            {" "}
            {cameraMode}
          </div>

        </div>

        {/* VIEWER */}

        <div className="viewer">

          <Canvas
            shadows
            camera={{
              position: [0, 20, 80],
              fov: 45,
            }}
          >

            {/* BACKGROUND */}

            <color
              attach="background"
              args={["#020617"]}
            />

            {/* ATMOSPHERIC FOG */}

            <fog
              attach="fog"
              args={[
                "#020617",
                100,
                1200
              ]}
            />

            {/* SKY */}

            <Stars
              radius={500}
              depth={200}
              count={8000}
              factor={4}
              saturation={0}
              fade
            />

            {/* LIGHTS */}

            <ambientLight
              intensity={0.25}
            />

            <hemisphereLight
              intensity={1.2}
              groundColor="#081018"
            />

            <directionalLight
              position={[
                200,
                300,
                150,
              ]}
              intensity={4}
              castShadow
              shadow-mapSize-width={4096}
               shadow-mapSize-height={4096}
            />

            {/* TERRAIN */}

         {  /*  <Terrain />

            

            <Grid
              args={[1200, 1200]}
              cellSize={5}
              sectionSize={50}
              infiniteGrid
              fadeDistance={500}
              fadeStrength={8}
              cellColor="#0f172a"
              sectionColor="#1e293b"
            /> */}

            {/* FLIGHT PATH */}

            <FlightPath
              telemetryFrames={
                telemetryFrames
              }
            />

            {/* AIRCRAFT */}

            <Aircraft
              telemetry={frame}
              cameraMode={
                cameraMode
              }
            />

            {/* FREE CAMERA */}

            {cameraMode ===
              "FREE" && (
              <OrbitControls />
            )}

          </Canvas>

          {/* TIMELINE */}

          <div className="timeline">

            {/* EVENT MARKERS */}

            <div className="timelineMarkers">

              {events.map(
                (event, index) => (

                  <div

                    key={index}

                    className="timelineMarker"

                    style={{

                      left: `${
                        (event.frame /
                          telemetryFrames.length)
                        * 100
                      }%`

                    }}

                    title={
                      event.type
                    }

                    onClick={() =>
                      setCurrentFrame(
                        event.frame
                      )
                    }

                  />

                )
              )}

            </div>

            {/* SLIDER */}

            <input
              type="range"
              min={0}
              max={
                telemetryFrames.length
              }
              value={currentFrame}
              onChange={(e) =>
                setCurrentFrame(
                  Number(
                    e.target.value
                  )
                )
              }
            />

          </div>

        </div>

        {/* CHARTS */}

        <div className="chartsGrid">

          <ChartCard
            title="Altitude"
            data={chartData}
            dataKey="altitude"
            color="#00d9ff"
          />

          <ChartCard
            title="Ground Speed"
            data={chartData}
            dataKey="speed"
            color="#00ff88"
          />

          <ChartCard
            title="Engine RPM"
            data={chartData}
            dataKey="rpm"
            color="#ff9900"
          />

        </div>

      </div>

      {/* ========================================= */}
      {/* RIGHT PANEL */}
      {/* ========================================= */}

      <div className="rightPanel">

        <h1>
          Live Telemetry
        </h1>

        <TelemetryCard
  title="Navigation"
  rows={[
    [
      "Altitude",
      `${telemetry.altitude.toFixed(0)} ft`
    ],
    [
      "Ground Speed",
      `${telemetry.speed.toFixed(0)} kts`
    ],
    [
      "True Airspeed",
      `${telemetry.trueAirspeed.toFixed(0)} kts`
    ],
    [
      "Vertical Speed",
      `${telemetry.verticalSpeed.toFixed(0)} fpm`
    ],
    [
      "Heading",
      `${telemetry.heading.toFixed(0)}°`
    ],
    [
      "Mach",
      telemetry.mach.toFixed(2)
    ],
    [
      "Phase",
      telemetry.flightPhase
    ]
  ]}
/>

<TelemetryCard
  title="Orientation"
  rows={[
    [
      "Pitch",
      `${telemetry.pitch.toFixed(1)}°`
    ],
    [
      "Roll",
      `${telemetry.roll.toFixed(1)}°`
    ],
    [
      "Yaw",
      `${telemetry.yaw.toFixed(1)}°`
    ]
  ]}
/>

<TelemetryCard
  title="Flight Dynamics"
  rows={[
    [
      "AoA",
      `${telemetry.aoa.toFixed(1)}°`
    ],
    [
      "Sideslip",
      `${telemetry.sideslip.toFixed(1)}°`
    ],
    [
      "Turn Rate",
      `${telemetry.turnRate.toFixed(2)}°/s`
    ],
    [
      "Load Factor",
      `${telemetry.loadFactor.toFixed(2)} G`
    ]
  ]}
/>

<TelemetryCard
  title="G Forces"
  rows={[
    ["Gx", telemetry.gx.toFixed(2)],
    ["Gy", telemetry.gy.toFixed(2)],
    ["Gz", telemetry.gz.toFixed(2)]
  ]}
/>

<TelemetryCard
  title="Engine"
  rows={[
    [
      "Engine 1 RPM",
      telemetry.engine1.toFixed(0)
    ],
    [
      "Engine 2 RPM",
      telemetry.engine2.toFixed(0)
    ],
    [
      "Engine 1 EGT",
      telemetry.engine1EGT.toFixed(0)
    ],
    [
      "Engine 2 EGT",
      telemetry.engine2EGT.toFixed(0)
    ],
    [
      "Oil P1",
      telemetry.oilPressure1.toFixed(0)
    ],
    [
      "Oil P2",
      telemetry.oilPressure2.toFixed(0)
    ],
    [
      "Thrust",
      `${telemetry.thrust.toFixed(0)}%`
    ]
  ]}
/>

<TelemetryCard
  title="Fuel"
  rows={[
    [
      "Fuel Remaining",
      `${telemetry.fuelTotal.toFixed(0)} kg`
    ],
    [
      "Fuel Used",
      `${telemetry.fuelUsed.toFixed(0)} kg`
    ],
    [
      "Burn Rate",
      `${telemetry.fuelBurn.toFixed(0)} kg/hr`
    ],
    [
      "Fuel Pressure",
      telemetry.fuelPressure.toFixed(1)
    ]
  ]}
/>

<TelemetryCard
  title="Environment"
  rows={[
    [
      "Outside Temp",
      `${telemetry.outsideTemp.toFixed(1)}°C`
    ],
    [
      "Wind Speed",
      `${telemetry.windSpeed.toFixed(1)} kts`
    ],
    [
      "Wind Direction",
      `${telemetry.windDirection.toFixed(0)}°`
    ],
    [
      "Radio Alt",
      `${telemetry.radioAltitude.toFixed(0)} ft`
    ]
  ]}
/>

<TelemetryCard
  title="Aircraft Systems"
  rows={[
    [
      "Hydraulic A",
      telemetry.hydPressureA.toFixed(0)
    ],
    [
      "Hydraulic B",
      telemetry.hydPressureB.toFixed(0)
    ],
    [
      "Battery",
      `${telemetry.batteryVoltage.toFixed(1)}V`
    ],
    [
      "Landing Gear",
      telemetry.gear ? "DOWN" : "UP"
    ]
  ]}
/>

<TelemetryCard
  title="Warnings"
  rows={[
    [
      "Master Warning",
      telemetry.masterWarning
        ? "ACTIVE"
        : "NORMAL"
    ],
    [
      "Master Caution",
      telemetry.masterCaution
        ? "ACTIVE"
        : "NORMAL"
    ],
    [
      "Overspeed",
      telemetry.overspeed
        ? "YES"
        : "NO"
    ],
    [
      "Stall",
      telemetry.stall
        ? "YES"
        : "NO"
    ],
    [
      "Over G",
      telemetry.overG
        ? "YES"
        : "NO"
    ],
    [
      "Low Fuel",
      telemetry.lowFuel
        ? "YES"
        : "NO"
    ]
  ]}
/>

        {/* EVENTS */}

        <div className="telemetryCard">

          <h2>
            Flight Events
          </h2>

          <div className="eventsList">

            {events.length === 0 && (

              <div className="eventItem">
                No Events
              </div>

            )}

            {events.map((event, index) => (

              <div

                key={index}

                className="eventItem"

                onClick={() => {

                  if (
                    event.frame !== undefined
                  ) {

                    setCurrentFrame(
                      event.frame
                    );

                  }

                }}

              >

                <div className="eventType">

                  {event.type}

                </div>

                <div className="eventMessage">

                  {event.message}

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

}

// =========================================
// CHART CARD
// =========================================

function ChartCard({

  title,
  data,
  dataKey,
  color,

}) {

  return (

    <div className="chartCard">

      <h2>
        {title}
      </h2>

      <ResponsiveContainer
        width="100%"
        height={220}
      >

        <LineChart data={data}>

          <XAxis hide />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            dot={false}
            strokeWidth={2}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}

// =========================================
// TELEMETRY CARD
// =========================================

function TelemetryCard({

  title,
  rows,

}) {

  return (

    <div className="telemetryCard">

      <h2>
        {title}
      </h2>

      {rows.map(
        (row, index) => (

          <div
            key={index}
            className="telemetryRow"
          >

            <span>
              {row[0]}
            </span>

            <span>
              {row[1]}
            </span>

          </div>

        )
      )}

    </div>

  );

}