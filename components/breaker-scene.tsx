"use client";

/* eslint-disable react-hooks/immutability -- this file drives three.js objects
   imperatively. Animation actions, meshes and the camera are mutated on
   purpose inside effects and the render loop; that is how the library works. */

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Lightformer,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { fitDistance, fitToHeight } from "@/lib/fit-to-height";
import { breakerProgress, prefersReducedMotion } from "@/lib/scroll-progress";

const MODEL_URL = "/models/sport.glb";
const DRACO_PATH = "/draco/";
const CLIP_NAME = "sport";
const TARGET_HEIGHT = 1.78;
/** The clip is 2.17 s and loops seamlessly, so the scroll track runs it three
    times over — roughly the same scroll-per-second as the hero. */
const LOOPS = 3;

/**
 * The photo scan baked its capture lighting into the base colour, which shows
 * up as orange blotches across the clothing under any rig we light it with.
 * So the figure is finished as a cast instead: matte, nearly colourless, read
 * entirely by the light raking across it — which also sets it apart from the
 * photoreal dancer in the hero.
 *
 * Set this to true to shade it with the scan's own textures instead. The
 * lighting below is tuned for the pale cast, so raise the key and the
 * hemisphere roughly 2.5x when switching.
 */
const USE_SCAN_TEXTURE: boolean = false;

const CAST = new THREE.MeshStandardMaterial({
  color: "#c9d3e0",
  roughness: 0.82,
  metalness: 0.02,
  envMapIntensity: 0.55,
});

function Breaker({ reduced }: { reduced: boolean }) {
  const root = useRef<THREE.Group>(null!);
  const turn = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(MODEL_URL, DRACO_PATH);
  const { actions, mixer } = useAnimations(animations, root);
  const action = useRef<THREE.AnimationAction | null>(null);
  const eased = useRef(0);

  const fit = useMemo(() => fitToHeight(scene, TARGET_HEIGHT), [scene]);

  useEffect(() => {
    scene.traverse((node) => {
      const mesh = node as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;

      if (!USE_SCAN_TEXTURE) {
        mesh.material = CAST;
        return;
      }

      // The scan's metal/roughness map is unreliable — it reads as wet
      // plastic under a rim light. Drop it and shade the clothing as matte
      // fabric; the base colour and normal map carry the detail.
      const material = mesh.material as THREE.MeshStandardMaterial;
      if (material?.isMeshStandardMaterial) {
        material.metalnessMap = null;
        material.roughnessMap = null;
        material.metalness = 0;
        material.roughness = 0.97;
        material.envMapIntensity = 0.3;
        material.needsUpdate = true;
      }
    });
  }, [scene]);

  useEffect(() => {
    const clip = actions[CLIP_NAME] ?? Object.values(actions)[0];
    if (!clip) return;
    clip.reset().play();
    clip.paused = true; // the scroll position is the only clock
    action.current = clip;
    return () => {
      clip.stop();
      action.current = null;
    };
  }, [actions]);

  useFrame((_, delta) => {
    const target = breakerProgress.value;
    eased.current = reduced
      ? target
      : THREE.MathUtils.damp(eased.current, target, 6, delta);
    const t = THREE.MathUtils.clamp(eased.current, 0, 1);

    turn.current.rotation.y = THREE.MathUtils.lerp(-0.5, 0.6, t);

    const clip = action.current;
    if (clip) {
      const duration = clip.getClip().duration;
      clip.time = ((t * LOOPS) % 1) * (duration - 0.01);
      mixer.update(0);
    }
  });

  return (
    <group ref={root}>
      <group ref={turn}>
        <group scale={fit.scale} position={fit.position}>
          <primitive object={scene} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL, DRACO_PATH);

function CameraRig() {
  const { camera, size } = useThree();
  const fit = useMemo(
    () => fitDistance(size.width, size.height, 1.0),
    [size.width, size.height],
  );

  useEffect(() => {
    camera.position.set(0.15 * fit, 1.12, 3.3 * fit);
    camera.lookAt(0, 0.95, 0);
  }, [camera, fit]);

  return null;
}

function Stage({ reduced }: { reduced: boolean }) {
  return (
    <>
      <CameraRig />

      <hemisphereLight args={["#223247", "#05080f", 0.4]} />
      {/* warm key from the front left, as on the hero */}
      <directionalLight
        position={[-2.6, 2.8, 2.4]}
        intensity={1.5}
        color="#ffcba3"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-1.8}
        shadow-camera-right={1.8}
        shadow-camera-top={2.4}
        shadow-camera-bottom={-0.4}
        shadow-bias={-0.0006}
      />
      {/* narrow cold rim from behind right carves the silhouette out */}
      <spotLight
        position={[2.6, 2.6, -3.0]}
        angle={0.5}
        penumbra={0.85}
        intensity={150}
        color="#7fd9ee"
      />
      {/* a weaker twin on the other side so the figure never loses its edge
          as it turns */}
      <spotLight
        position={[-2.4, 2.2, -2.8]}
        angle={0.6}
        penumbra={0.9}
        intensity={55}
        color="#9fb6d8"
      />

      <Suspense fallback={null}>
        <Breaker reduced={reduced} />
      </Suspense>

      <ContactShadows
        position={[0, 0.002, 0]}
        scale={5}
        opacity={0.6}
        blur={3}
        far={2}
        resolution={512}
        color="#02040a"
      />

      <Environment resolution={128} frames={1}>
        <mesh scale={12}>
          <sphereGeometry args={[1, 20, 14]} />
          <meshBasicMaterial color="#080d16" side={THREE.BackSide} />
        </mesh>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#9fe4f5"
          position={[2.4, 2.0, -2.0]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[4, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#ffc083"
          position={[-2.6, 1.6, 2.2]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[3, 4, 1]}
        />
      </Environment>

      <AdaptiveDpr />
    </>
  );
}

export default function BreakerScene() {
  const reduced = useMemo(() => prefersReducedMotion(), []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0.15, 1.12, 3.3], fov: 32, near: 0.1, far: 40 }}
      style={{ background: "transparent" }}
    >
      <Stage reduced={reduced} />
    </Canvas>
  );
}
