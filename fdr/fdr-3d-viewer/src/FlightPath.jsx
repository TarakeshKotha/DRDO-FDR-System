import { Line } from "@react-three/drei";

export default function FlightPath({
  telemetryFrames,
}) {
  if (
    !telemetryFrames ||
    telemetryFrames.length === 0
  ) {
    return null;
  }

  const POSITION_SCALE = 0.05;

  // =========================================
  // REDUCE NOISE
  // Keep every 10th point
  // =========================================

  const sampledFrames =
    telemetryFrames.filter(
      (_, index) => index % 10 === 0
    );

  // =========================================
  // BUILD PATH
  // =========================================

  const points =
    sampledFrames.map((frame) => [
      (frame.position?.x || 0) *
        POSITION_SCALE,

      (frame.position?.y || 0) /
        80,

      (frame.position?.z || 0) *
        POSITION_SCALE,
    ]);

  return (
    <Line
      points={points}
      color="#66ffff"
      lineWidth={3}
      transparent
      opacity={0.9}
    />
  );
}