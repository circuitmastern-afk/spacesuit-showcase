import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const MODEL_URL = '/models/spacesuit.glb';

// Yaw applied to the raw GLB so the suit faces the camera (+Z) in the
// canonical orientation. Adjust if your model's forward axis differs.
const BASE_ROTATION_Y = 0;

/**
 * Loads and displays the user's GLB spacesuit model.
 * - Normalizes scale/position so any model fits the scene.
 * - Supports wireframe toggle and slow auto-rotation.
 * - Exposes the model bounding box via `onReady` so feature
 *   highlight anchors can be computed relative to the model.
 */
export default function SuitModel({
  wireframe,
  autoRotate,
  animationsEnabled,
  focused,
  rotationResetToken,
  onReady,
}) {
  const group = useRef();
  const resetting = useRef(false);
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions } = useAnimations(animations, group);

  // Play or pause any animation clips baked into the GLB.
  useEffect(() => {
    Object.values(actions).forEach((action) => {
      if (animationsEnabled) action.reset().fadeIn(0.4).play();
      else action.fadeOut(0.4);
    });
  }, [actions, animationsEnabled]);

  // Normalize the model: center it on the floor and scale to ~2.4 units tall.
  const { normalizedScale, offset, box } = useMemo(() => {
    scene.rotation.y = BASE_ROTATION_Y;
    scene.updateMatrixWorld(true);
    const bbox = new THREE.Box3().setFromObject(scene);
    const size = bbox.getSize(new THREE.Vector3());
    const center = bbox.getCenter(new THREE.Vector3());
    const scale = 2.4 / Math.max(size.x, size.y, size.z);
    return {
      normalizedScale: scale,
      offset: new THREE.Vector3(
        -center.x * scale,
        -bbox.min.y * scale,
        -center.z * scale
      ),
      box: bbox,
    };
  }, [scene]);

  // Enable shadows and apply wireframe mode to every mesh.
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material];
        materials.forEach((m) => {
          m.wireframe = wireframe;
        });
      }
    });
  }, [scene, wireframe]);

  // Report the normalized bounding box so feature markers can be placed.
  useEffect(() => {
    if (!onReady) return;
    const min = box.min.clone().multiplyScalar(normalizedScale).add(offset);
    const max = box.max.clone().multiplyScalar(normalizedScale).add(offset);
    onReady({ min, max });
  }, [box, normalizedScale, offset, onReady]);

  // When a camera preset is selected, ease the model back to its
  // canonical orientation so Front/Side/Back views are accurate.
  useEffect(() => {
    if (!rotationResetToken || !group.current) return;
    const y = group.current.rotation.y % (Math.PI * 2);
    group.current.rotation.y = y > Math.PI ? y - Math.PI * 2 : y;
    resetting.current = true;
    gsap.to(group.current.rotation, {
      y: 0,
      duration: 1.2,
      ease: 'power3.inOut',
      onComplete: () => {
        resetting.current = false;
      },
    });
  }, [rotationResetToken]);

  // Slow auto-rotation. When a feature is focused the rotation eases back
  // to zero so the highlight marker lines up with the model.
  useFrame((_, delta) => {
    if (!group.current || resetting.current) return;
    if (focused) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y % (Math.PI * 2),
        0,
        delta * 4
      );
    } else if (autoRotate) {
      group.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={group}>
      <primitive
        object={scene}
        scale={normalizedScale}
        position={offset.toArray()}
      />
    </group>
  );
}

// Start downloading the model as early as possible.
useGLTF.preload(MODEL_URL);
