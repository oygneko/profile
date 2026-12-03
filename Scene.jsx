import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import Meadow from "./Meadow.jsx";
import Bench from "./Bench.jsx";
import Bunny from "./Bunny.jsx";

function CameraDrift() {
  useFrame(({ camera, pointer }) => {
    const x = pointer.x * 0.22;
    const y = 3.4 + pointer.y * 0.08;
    camera.position.x += (x - camera.position.x) * 0.025;
    camera.position.y += (y - camera.position.y) * 0.025;
    camera.lookAt(0, 0.8, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <div className="canvas-wrap">
      <Canvas camera={{ position: [0, 3.4, 9.5], fov: 42 }} dpr={[1, 1.5]} shadows>
        <color attach="background" args={["#c8dfed"]} />
        <fog attach="fog" args={["#c8dfed", 13, 32]} />
        <ambientLight intensity={1.15} />
        <directionalLight position={[-4, 8, 5]} intensity={2.1} castShadow />
        <Suspense fallback={null}>
          <Environment preset="park" />
          <Meadow />
          <Bench />
          <Bunny />
        </Suspense>
        <CameraDrift />
      </Canvas>
    </div>
  );
}
