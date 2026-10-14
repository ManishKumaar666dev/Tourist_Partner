import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";

type Palette = {
  sandstone: string;
  terracotta: string;
  bronze: string;
  turmeric: string;
  green: string;
};

export type HeritageSceneProps = {
  progressRef: MutableRefObject<number>;
};

export function HeritageScene({ progressRef }: HeritageSceneProps) {
  const [palette, setPalette] = useState<Palette | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    setPalette({
      sandstone: styles.getPropertyValue("--sandstone").trim(),
      terracotta: styles.getPropertyValue("--terracotta").trim(),
      bronze: styles.getPropertyValue("--bronze").trim(),
      turmeric: styles.getPropertyValue("--turmeric").trim(),
      green: styles.getPropertyValue("--deep-green").trim(),
    });
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setMobile(window.matchMedia("(max-width: 760px)").matches);
  }, []);

  if (!palette) return null;

  return (
    <Canvas
      dpr={mobile ? 1 : [1, 1.35]}
      camera={{ position: [0, 1.1, 7.2], fov: 34 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "low-power" }}
      performance={{ min: 0.55, debounce: 180 }}
      frameloop={reducedMotion ? "demand" : "always"}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color={palette.turmeric} />
      <directionalLight position={[-5, 3, -3]} intensity={0.7} color={palette.green} />
      <TempleVimana palette={palette} progressRef={progressRef} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

function TempleVimana({
  palette,
  progressRef,
  reducedMotion,
}: {
  palette: Palette;
  progressRef: MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const tower = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());
  const { invalidate } = useThree();
  const tiers = [
    { y: 0.4, size: 2.5, height: 0.58 },
    { y: 0.92, size: 2.06, height: 0.5 },
    { y: 1.37, size: 1.67, height: 0.45 },
    { y: 1.77, size: 1.32, height: 0.41 },
    { y: 2.13, size: 1.02, height: 0.36 },
    { y: 2.44, size: 0.75, height: 0.32 },
    { y: 2.71, size: 0.5, height: 0.26 },
  ];

  useFrame((_, rawDelta) => {
    if (reducedMotion || !tower.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const journey = progressRef.current;
    tower.current.rotation.y += delta * 0.08;
    tower.current.rotation.x = THREE.MathUtils.damp(tower.current.rotation.x, pointer.current.y * 0.11, 3, delta);
    tower.current.rotation.z = THREE.MathUtils.damp(tower.current.rotation.z, -pointer.current.x * 0.08, 3, delta);
    tower.current.position.y = THREE.MathUtils.damp(tower.current.position.y, Math.sin(journey * Math.PI * 2) * 0.12, 2, delta);
    tower.current.rotation.y += delta * journey * 0.06;
  });

  return (
    <group
      ref={tower}
      position={[0.05, -1.45, 0]}
      onPointerMove={(event) => {
        pointer.current.set(event.pointer.x, event.pointer.y);
        invalidate();
      }}
      onPointerLeave={() => {
        pointer.current.set(0, 0);
        invalidate();
      }}
    >
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[3.25, 0.36, 3.25]} />
        <meshStandardMaterial color={palette.bronze} roughness={0.83} />
      </mesh>
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[2.8, 0.12, 2.8]} />
        <meshStandardMaterial color={palette.turmeric} roughness={0.58} metalness={0.25} />
      </mesh>
      {tiers.map((tier, index) => (
        <group key={tier.y} position={[0, tier.y, 0]}>
          <mesh castShadow>
            <boxGeometry args={[tier.size, tier.height, tier.size]} />
            <meshStandardMaterial color={index % 2 === 0 ? palette.sandstone : palette.terracotta} roughness={0.86} />
          </mesh>
          <mesh position={[0, tier.height * 0.48, 0]}>
            <boxGeometry args={[tier.size + 0.12, 0.07, tier.size + 0.12]} />
            <meshStandardMaterial color={palette.bronze} roughness={0.74} />
          </mesh>
          <mesh position={[0, 0, tier.size * 0.505]} castShadow>
            <boxGeometry args={[tier.size * 0.28, tier.height * 0.53, 0.08]} />
            <meshStandardMaterial color={palette.turmeric} roughness={0.64} metalness={0.18} />
          </mesh>
          <mesh position={[tier.size * 0.505, 0, 0]} rotation-y={Math.PI / 2} castShadow>
            <boxGeometry args={[tier.size * 0.28, tier.height * 0.53, 0.08]} />
            <meshStandardMaterial color={palette.turmeric} roughness={0.64} metalness={0.18} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 3.23, 0]} castShadow>
        <sphereGeometry args={[0.33, 12, 10]} />
        <meshStandardMaterial color={palette.turmeric} roughness={0.38} metalness={0.42} />
      </mesh>
      <mesh position={[0, 3.55, 0]} castShadow>
        <coneGeometry args={[0.12, 0.45, 8]} />
        <meshStandardMaterial color={palette.bronze} roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, -0.24, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[3.6, 32]} />
        <meshStandardMaterial color={palette.green} roughness={1} />
      </mesh>
    </group>
  );
}