import {
  useGLTF,
  Trail,
} from "@react-three/drei";

import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import { useRef } from "react";

import * as THREE from "three";

export default function Aircraft({
  telemetry,
  cameraMode,
}) {
 const aircraftRef = useRef();

const previousPosition =
  useRef(new THREE.Vector3());

const computedYaw =
  useRef(0);

const { camera } = useThree();

  

  const model =
    useGLTF("/Jet.glb");

  useFrame(() => {
    if (!aircraftRef.current) return;

    // =========================================
    // POSITION
    // =========================================

    const POSITION_SCALE = 0.05;

    const x =
      (telemetry.position?.x || 0) *
      POSITION_SCALE;

    const y =
      (telemetry.position?.y || 0) /
      80;

    const z =
      (telemetry.position?.z || 0) *
      POSITION_SCALE;

    const targetPosition =
      new THREE.Vector3(
        x,
        y,
        z
      );
      const dx =
  targetPosition.x -
  previousPosition.current.x;

const dz =
  targetPosition.z -
  previousPosition.current.z;

if (
  Math.abs(dx) > 0.01 ||
  Math.abs(dz) > 0.01
) {
  computedYaw.current =
    Math.atan2(dx, dz);
}

previousPosition.current.copy(
  targetPosition
);

    aircraftRef.current.position.lerp(
      targetPosition,
      0.15
    );

    // =========================================
    // ROTATION
    // =========================================

    const roll =
      telemetry.orientation?.roll || 0;

    const pitch =
      telemetry.orientation?.pitch || 0;

   const yaw =
  computedYaw.current;
      //telemetry.orientation?.yaw || 0;

    const turnRate =
      telemetry.parameters?.turn_rate_deg_s || 0;

    const visualRoll =
      roll + turnRate * 0.08;

    aircraftRef.current.rotation.x =
      THREE.MathUtils.lerp(
        aircraftRef.current.rotation.x,
        pitch,
        0.12
      );

   aircraftRef.current.rotation.y =
  THREE.MathUtils.lerp(
    aircraftRef.current.rotation.y,
    yaw,
    0.12
  );

    aircraftRef.current.rotation.z =
      THREE.MathUtils.lerp(
        aircraftRef.current.rotation.z,
        visualRoll,
        0.12
      );

    // =========================================
    // FREE CAMERA
    // =========================================

    if (cameraMode === "FREE") {
      return;
    }

    // =========================================
    // CAMERA OFFSETS
    // =========================================

    const heading =
      telemetry.orientation?.yaw || 0;

  const altitude =
  aircraftRef.current.position.y;

let offset =
  new THREE.Vector3(
    Math.sin(heading) * -60,
    20 + altitude * 0.15,
    Math.cos(heading) * -60
  );

    // Dynamic zoom

    const speed =
      telemetry.parameters?.true_airspeed || 0;

    const zoomFactor =
      Math.min(speed / 400, 1);

    offset.multiplyScalar(
      1 + zoomFactor * 0.4
    );

    // TOP

    if (cameraMode === "TOP") {

  const altitude =
    aircraftRef.current.position.y;

  offset =
    new THREE.Vector3(
      0,
      Math.max(
        600,
        altitude + 500
      ),
      0
    );
}
    // SIDE

    if (cameraMode === "SIDE") {
      offset =
        new THREE.Vector3(
          120,
          30,
          0
        );
    }

    // =========================================
    // CAMERA FOLLOW
    // =========================================

    const desiredPosition =
      aircraftRef.current.position
        .clone()
        .add(offset);

    camera.position.lerp(
      desiredPosition,
      0.08
    );

    camera.lookAt(
      aircraftRef.current.position
    );
  });

  // =========================================
  // ENGINE EFFECTS
  // =========================================

  const thrust =
    telemetry.parameters?.thrust_level || 0;

  const afterburner =
    telemetry.parameters?.afterburner_status || 0;

  const glowIntensity =
    afterburner
      ? 20
      : (thrust / 100) * 8;

  const glowColor =
    afterburner
      ? "#ff6600"
      : "#44ccff";

  const mach =
    telemetry.parameters?.mach_number || 0;

  return (
    <>
      <Trail
        width={2}
        length={8}
        color="#00d9ff"
        attenuation={(t) => t * t}
      >
        <primitive
          ref={aircraftRef}
          object={model.scene}
          scale={0.14}
          castShadow
          receiveShadow
        />
      </Trail>

      {/* Engine Glow */}

      <pointLight
        position={[
          aircraftRef.current?.position.x || 0,
          aircraftRef.current?.position.y || 0,
          (aircraftRef.current?.position.z || 0) - 2,
        ]}
        intensity={glowIntensity}
        distance={20}
        color={glowColor}
      />

      {/* Contrails */}

      {mach > 0.75 && (
        <Trail
          width={1}
          length={12}
          color="#ffffff"
        >
          <group
            position={[
              aircraftRef.current?.position.x || 0,
              aircraftRef.current?.position.y || 0,
              aircraftRef.current?.position.z || 0,
            ]}
          />
        </Trail>
      )}
    </>
  );
}