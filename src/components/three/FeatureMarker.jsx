import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Pulsing neon marker that highlights the part of the model
 * associated with the currently selected feature.
 */
export default function FeatureMarker({ position }) {
  const ring = useRef();
  const core = useRef();

  // Pulse the ring scale and core emissive intensity.
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pulse = 1 + Math.sin(t * 4) * 0.18;
    if (ring.current) {
      ring.current.scale.setScalar(pulse);
      ring.current.lookAt(0, position.y, 6); // keep facing outward
    }
    if (core.current) {
      core.current.material.emissiveIntensity = 2.5 + Math.sin(t * 4) * 1.2;
    }
  });

  return (
    <group position={position}>
      <mesh ref={core}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.1, 0.13, 32]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.8} toneMapped={false} />
      </mesh>
    </group>
  );
}
