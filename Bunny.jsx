import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Bunny() {
  const group = useRef();
  const body = useRef();
  const [awake, setAwake] = useState(false);
  const phase = useRef("sleep");
  const elapsed = useRef(0);
  const locked = useRef(false);

  function wake() {
    if (locked.current) return;
    locked.current = true;
    setAwake(true);
    phase.current = "bounce";
    elapsed.current = 0;
  }

  useFrame((_, delta) => {
    if (!group.current || !body.current) return;
    elapsed.current += delta;
    const t = elapsed.current;

    if (phase.current === "sleep") {
      body.current.position.y = 0.48 + Math.sin(t * 2.1) * 0.018;
      body.current.scale.set(1, 1 + Math.sin(t * 2.1) * 0.012, 1);
      group.current.rotation.y = Math.sin(t * 0.22) * 0.035;
    } else if (phase.current === "bounce") {
      const p = Math.min(t / 0.55, 1);
      group.current.position.y = Math.sin(p * Math.PI) * 0.42;
      body.current.scale.set(1 + Math.sin(p * Math.PI) * 0.12, 1 - Math.sin(p * Math.PI) * 0.12, 1);
      if (p >= 1) { phase.current = "look"; elapsed.current = 0; }
    } else if (phase.current === "look") {
      group.current.position.y = 0;
      body.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
      group.current.rotation.y = Math.sin(t * 3) * 0.34;
      if (t > 2.4) {
        phase.current = "sleep";
        elapsed.current = 0;
        group.current.rotation.y = 0;
        setAwake(false);
        locked.current = false;
      }
    }
  });

  return (
    <group ref={group} position={[0.55, 0, 2.45]} onClick={wake} onPointerOver={() => document.body.style.cursor = "pointer"} onPointerOut={() => document.body.style.cursor = "default"}>
      <group ref={body} position={[0, 0.48, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.34, 32, 24]} />
          <meshStandardMaterial color="#fffdf7" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.37, 0.02]} castShadow>
          <sphereGeometry args={[0.25, 32, 24]} />
          <meshStandardMaterial color="#fffdf7" roughness={0.92} />
        </mesh>
        <mesh position={[-0.13, 0.76, -0.015]} rotation={[0, 0, -0.18]} castShadow>
          <capsuleGeometry args={[0.075, 0.36, 8, 16]} />
          <meshStandardMaterial color="#fffdf7" roughness={0.92} />
        </mesh>
        <mesh position={[0.13, 0.76, -0.015]} rotation={[0, 0, 0.18]} castShadow>
          <capsuleGeometry args={[0.075, 0.36, 8, 16]} />
          <meshStandardMaterial color="#fffdf7" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.35, 0.25]}>
          <sphereGeometry args={[0.035, 16, 12]} />
          <meshStandardMaterial color="#d99b9b" />
        </mesh>
        {[-0.09, 0.09].map(x => (
          <mesh key={x} position={[x, 0.43, 0.236]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshBasicMaterial color={awake ? "#51483f" : "#fffdf7"} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
