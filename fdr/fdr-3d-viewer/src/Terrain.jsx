import { useMemo } from "react";
import * as THREE from "three";

export default function Terrain() {
  const geometry = useMemo(() => {
    const geo =
      new THREE.PlaneGeometry(
        3000,
        3000,
        200,
        200
      );

    const pos =
      geo.attributes.position;

    for (
      let i = 0;
      i < pos.count;
      i++
    ) {
      const x =
        pos.getX(i);

      const y =
        pos.getY(i);

      const h =
        Math.sin(x * 0.01) * 8 +
        Math.cos(y * 0.01) * 8 +
        Math.sin(x * 0.02) * 3;

      pos.setZ(i, h);
    }

    geo.computeVertexNormals();

    return geo;
  }, []);

  return (
    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <meshStandardMaterial
        color="#0b1320"
        roughness={1}
        metalness={0}
      />
    </mesh>
  );
}