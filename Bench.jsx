import { RoundedBox } from "@react-three/drei";

export default function Bench() {
  return (
    <group position={[0, 0, 2.6]}>
      <RoundedBox args={[2.25, 0.16, 0.62]} radius={0.06} position={[0, 0.72, 0]} castShadow>
        <meshStandardMaterial color="#9a6948" roughness={0.82} />
      </RoundedBox>
      <RoundedBox args={[2.25, 0.16, 0.16]} radius={0.04} position={[0, 1.23, -0.25]} castShadow>
        <meshStandardMaterial color="#a87550" roughness={0.82} />
      </RoundedBox>
      {[-0.82, 0.82].map(x => (
        <group key={x} position={[x, 0.34, 0]}>
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.13, 0.72, 0.14]} />
            <meshStandardMaterial color="#79553e" />
          </mesh>
          <mesh position={[0, 0.58, -0.22]} castShadow>
            <boxGeometry args={[0.13, 1.25, 0.13]} />
            <meshStandardMaterial color="#79553e" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
