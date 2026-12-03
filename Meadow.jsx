import { useMemo } from "react";
import * as THREE from "three";

export default function Meadow() {
  const grass = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 850; i++) {
      const x = (Math.random() - 0.5) * 34;
      const z = (Math.random() - 0.5) * 28;
      if (z > 1.2 && z < 5 && Math.abs(x) < 4.5) continue;
      positions.push([x, 0, z, Math.random() * Math.PI]);
    }
    return positions;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
        <planeGeometry args={[80, 80, 80, 80]} />
        <meshStandardMaterial color="#9fbd91" roughness={1} />
      </mesh>
      {grass.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0, r, 0]}>
          <coneGeometry args={[0.035, 0.28 + (i % 4) * 0.025, 4]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#7fa477" : "#89ad7d"} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 0.02, -15]}>
        <sphereGeometry args={[22, 32, 24]} />
        <meshBasicMaterial color="#b9d5e8" side={THREE.BackSide} />
      </mesh>
    </group>
  );
}
