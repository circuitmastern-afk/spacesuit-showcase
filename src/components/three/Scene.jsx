import { Suspense, useEffect, useRef, useState, useCallback } from 'react';
import { useThree } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  ContactShadows,
  MeshReflectorMaterial,
  Html,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import SuitModel from './SuitModel';
import FeatureMarker from './FeatureMarker';

// Keep camera tweens time-accurate even when frames are slow
// (e.g. low-end GPUs), instead of GSAP's default lag smoothing.
gsap.ticker.lagSmoothing(0);

/** Named camera presets used by the viewer control buttons. */
const VIEW_PRESETS = {
  front: { position: [0, 1.4, 4.5], target: [0, 1.1, 0] },
  side: { position: [4.5, 1.4, 0], target: [0, 1.1, 0] },
  back: { position: [0, 1.4, -4.5], target: [0, 1.1, 0] },
  top: { position: [0, 5.2, 0.01], target: [0, 1.1, 0] },
  reset: { position: [3, 1.8, 4], target: [0, 1.1, 0] },
};

/**
 * The full 3D scene: spacesuit model, HDRI lighting, bloom, soft shadows,
 * a reflective floor, and GSAP-animated camera transitions.
 */
export default function Scene({
  view,
  wireframe,
  autoRotate,
  animationsEnabled,
  activeFeature,
}) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const [bounds, setBounds] = useState(null);

  const handleModelReady = useCallback((b) => setBounds(b), []);

  // Animate the camera to a preset view (Front / Side / Back / Top / Reset).
  useEffect(() => {
    if (!view || !controlsRef.current) return;
    const preset = VIEW_PRESETS[view.name] ?? VIEW_PRESETS.reset;
    animateCamera(camera, controlsRef.current, preset.position, preset.target);
  }, [view, camera]);

  // Animate the camera toward the active feature's anchor point.
  useEffect(() => {
    if (!activeFeature || !bounds || !controlsRef.current) return;
    const anchor = anchorToWorld(activeFeature.anchor, bounds);
    const { azimuth, polar, distanceScale } = activeFeature.camera;
    const dist = 3.4 * distanceScale;
    const position = [
      anchor.x + dist * Math.sin(polar) * Math.sin(azimuth),
      anchor.y + dist * Math.cos(polar),
      anchor.z + dist * Math.sin(polar) * Math.cos(azimuth),
    ];
    animateCamera(camera, controlsRef.current, position, anchor.toArray());
  }, [activeFeature, bounds, camera]);

  return (
    <>
      {/* Fog fades the floor into the dark background */}
      <fog attach="fog" args={['#030510', 9, 22]} />

      {/* Key + rim lighting in the blue/cyan palette; HDRI adds ambience */}
      <ambientLight intensity={0.15} />
      <spotLight
        position={[5, 8, 5]}
        angle={0.35}
        penumbra={1}
        intensity={120}
        color="#bfe3ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
      />
      <pointLight position={[-4, 2, -4]} intensity={30} color="#1e6fff" />
      <pointLight position={[4, 1, -3]} intensity={20} color="#00e5ff" />

      {/* HDRI environment lighting */}
      <Environment preset="city" />

      <Suspense
        fallback={
          <Html center>
            <div style={{ color: '#00e5ff', fontFamily: 'monospace' }}>
              LOADING MODEL…
            </div>
          </Html>
        }
      >
        <SuitModel
          wireframe={wireframe}
          autoRotate={autoRotate}
          animationsEnabled={animationsEnabled}
          focused={Boolean(activeFeature)}
          rotationResetToken={view}
          onReady={handleModelReady}
        />
        {activeFeature && bounds && (
          <FeatureMarker position={anchorToWorld(activeFeature.anchor, bounds)} />
        )}
      </Suspense>

      {/* Reflective floor with soft contact shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={1024}
          mixBlur={1}
          mixStrength={12}
          roughness={0.95}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#02040a"
          metalness={0.4}
          mirror={0.4}
        />
      </mesh>
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.7}
        scale={12}
        blur={2.4}
        far={4}
      />

      {/* Neon bloom post-processing */}
      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.65}
          luminanceSmoothing={0.3}
          mipmapBlur
        />
      </EffectComposer>

      {/* Drag to rotate, wheel to zoom */}
      <OrbitControls
        ref={controlsRef}
        enableDamping={false}
        enablePan={false}
        minDistance={1.5}
        maxDistance={9}
        maxPolarAngle={Math.PI / 1.9}
        target={[0, 1.1, 0]}
      />
    </>
  );
}

/** Converts a relative [0..1] anchor into world space using the model bounds. */
function anchorToWorld(anchor, bounds) {
  const { min, max } = bounds;
  return new THREE.Vector3(
    THREE.MathUtils.lerp(min.x, max.x, anchor[0]),
    THREE.MathUtils.lerp(min.y, max.y, anchor[1]),
    THREE.MathUtils.lerp(min.z, max.z, anchor[2])
  );
}

/** Smoothly tweens the camera and orbit target with GSAP. */
function animateCamera(camera, controls, position, target) {
  gsap.to(camera.position, {
    x: position[0],
    y: position[1],
    z: position[2],
    duration: 1.4,
    ease: 'power3.inOut',
  });
  gsap.to(controls.target, {
    x: target[0],
    y: target[1],
    z: target[2],
    duration: 1.4,
    ease: 'power3.inOut',
    onUpdate: () => controls.update(),
  });
}
