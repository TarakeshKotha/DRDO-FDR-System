import { useState } from "react";

export default function FileUpload({
  setFlightData,
}) {

  const [loading, setLoading] =
    useState(false);

  const uploadFile = async (
    event
  ) => {

    const file =
      event.target.files[0];

    if (!file) return;

    try {

      setLoading(true);

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      // =========================
      // UPLOAD CSV
      // =========================

      const uploadResponse =
        await fetch(
          "http://localhost:3001/api/upload-flight",
          {
            method: "POST",
            body: formData,
          }
        );

      const uploadData =
        await uploadResponse.json();

      console.log(
        "Upload Response:",
        uploadData
      );

      const flightId =
        uploadData.flight_id;

      // =========================
      // FETCH TELEMETRY
      // =========================

      const telemetryResponse =
        await fetch(
          `http://localhost:3001/api/flight/${flightId}/telemetry?downsample=10`
        );

      const telemetryData =
        await telemetryResponse.json();

      console.log(
        "Telemetry:",
        telemetryData
      );

      // =========================
      // SEND TO FRONTEND
      // =========================

      setFlightData(
        telemetryData.frames ||
        telemetryData
      );

      alert(
        "Flight uploaded successfully!"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Upload failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <div
      style={{
        marginBottom: "20px",
      }}
    >

      <label
        style={{
          display: "block",
          color: "#22d3ee",
          marginBottom: "10px",
          fontSize: "15px",
          fontWeight: "bold",
        }}
      >
        Upload FDR CSV
      </label>

      <input
        type="file"
        accept=".csv"
        onChange={uploadFile}
        disabled={loading}
        style={{
          width: "100%",
          color: "white",
          background: "#0f172a",
          border:
            "1px solid #0ea5e9",
          padding: "10px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      />

      {loading && (
        <p
          style={{
            color: "#22d3ee",
            marginTop: "10px",
          }}
        >
          Processing telemetry...
        </p>
      )}

    </div>
  );
}