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
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { fitDistance, fitToHeight } from "@/lib/fit-to-height";
import { prefersReducedMotion, scrollProgress } from "@/lib/scroll-progress";

const MODEL_URL = "/models/dancer.glb";
const CLIP_NAME = "dance";
/** Metres. The source rig is in Mixamo centimetres, so the model is refit on load. */
const TARGET_HEIGHT = 1.78;

/* ------------------------------------------------------------------ dancer */

function Dancer({ reduced }: { reduced: boolean }) {
  const root = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions, mixer } = useAnimations(animations, root);
  const action = useRef<THREE.AnimationAction | null>(null);
  const eased = useRef(0);

  const fit = useMemo(() => fitToHeight(scene, TARGET_HEIGHT), [scene]);

  useEffect(() => {
    scene.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        node.frustumCulled = false;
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
    const clip = action.current;
    if (!clip) return;
    const target = scrollProgress.value;
    eased.current = reduced
      ? target
      : THREE.MathUtils.damp(eased.current, target, 7, delta);
    const duration = clip.getClip().duration;
    clip.time = THREE.MathUtils.clamp(eased.current, 0, 1) * (duration - 0.01);
    mixer.update(0);
  });

  return (
    <group ref={root}>
      <group scale={fit.scale} position={fit.position}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);

/* ------------------------------------------------------------------ camera */

function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, size } = useThree();
  const eased = useRef(0);
  const look = useRef(new THREE.Vector3(0, 1.02, 0));

  const fit = useMemo(
    () => fitDistance(size.width, size.height),
    [size.width, size.height],
  );

  useFrame((state, delta) => {
    const target = scrollProgress.value;
    eased.current = reduced
      ? target
      : THREE.MathUtils.damp(eased.current, target, 4, delta);
    const t = eased.current;

    // Wide and a little to the left at the top of the page; closer, lower and
    // round to the right by the bottom.
    const angle = THREE.MathUtils.lerp(-0.5, 0.46, t);
    const radius = THREE.MathUtils.lerp(4.3, 3.6, t * t * (3 - 2 * t)) * fit;
    const height = THREE.MathUtils.lerp(1.55, 0.82, t) * (0.45 + 0.55 * fit);

    const parallax = reduced ? 0 : 1;
    camera.position.set(
      Math.sin(angle) * radius + state.pointer.x * 0.16 * parallax,
      height + state.pointer.y * 0.09 * parallax,
      Math.cos(angle) * radius,
    );
    look.current.set(0, THREE.MathUtils.lerp(0.98, 1.02, t), 0);
    camera.lookAt(look.current);
  });

  return null;
}

/* ------------------- lit windows two blocks back: depth behind the parquet */

/** Deterministic hash so the façade is identical on every render. */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Window = {
  key: string;
  position: [number, number, number];
  rotation: [number, number, number];
  color: THREE.Color;
};

/** Towers are placed on an arc around the figure so they stay in frame as the camera orbits. */
const TOWERS = [
  { angle: -0.88, cols: 6, rows: 15, radius: 21, warm: false },
  { angle: -0.5, cols: 7, rows: 10, radius: 17, warm: true },
  { angle: -0.12, cols: 5, rows: 19, radius: 25, warm: false },
  { angle: 0.26, cols: 7, rows: 13, radius: 18, warm: false },
  { angle: 0.66, cols: 6, rows: 17, radius: 22, warm: true },
  { angle: 1.02, cols: 5, rows: 11, radius: 27, warm: false },
];

const WINDOW_W = 0.3;
const WINDOW_H = 0.16;
const COL_GAP = 0.58;
const ROW_GAP = 0.42;

function Facade() {
  const windows = useMemo(() => {
    const out: Window[] = [];
    TOWERS.forEach((tower, ti) => {
      const colStep = COL_GAP / tower.radius; // keep columns the same width at any depth
      for (let c = 0; c < tower.cols; c++) {
        for (let r = 0; r < tower.rows; r++) {
          const i = c * 29 + r;
          if (rand(i, ti) > 0.52) continue;
          const a = tower.angle + (c - (tower.cols - 1) / 2) * colStep;
          const level =
            (0.4 + rand(i, ti + 11) * 0.6) * 0.32 * (17 / tower.radius);
          out.push({
            key: `${ti}-${c}-${r}`,
            position: [
              Math.sin(a) * tower.radius,
              -1 + r * ROW_GAP,
              -Math.cos(a) * tower.radius,
            ],
            rotation: [0, -a, 0],
            color: new THREE.Color(
              tower.warm ? "#ffb878" : "#9fd8e8",
            ).multiplyScalar(level),
          });
        }
      }
    });
    return out;
  }, []);

  return (
    <group>
      {windows.map((w) => (
        <mesh key={w.key} position={w.position} rotation={w.rotation}>
          <planeGeometry args={[WINDOW_W, WINDOW_H]} />
          <meshBasicMaterial
            color={w.color}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------- scene */

function Stage({ reduced }: { reduced: boolean }) {
  return (
    <>
      <CameraRig reduced={reduced} />

      <hemisphereLight args={["#2b3f5e", "#05080f", 0.5]} />
      {/* key: sodium street lamp, front left */}
      <directionalLight
        position={[-3.4, 4.4, 2.8]}
        intensity={2.3}
        color="#ffb169"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2.6}
        shadow-camera-bottom={-0.4}
        shadow-bias={-0.0006}
      />
      {/* rim: cold light from behind right, to cut the figure off the dark */}
      <spotLight
        position={[2.9, 2.9, -3.6]}
        angle={0.8}
        penumbra={1}
        intensity={130}
        color="#79d4ea"
      />
      <spotLight
        position={[-3.2, 2.4, -2.8]}
        angle={0.8}
        penumbra={1}
        intensity={55}
        color="#9fb6d8"
      />
      {/* bounce off the pavement */}
      <pointLight
        position={[0, 0.25, 1.7]}
        intensity={5}
        distance={5}
        decay={2}
        color="#f2a03d"
      />

      <Suspense fallback={null}>
        <Dancer reduced={reduced} />
      </Suspense>

      <Facade />

      <ContactShadows
        position={[0, 0.002, 0]}
        scale={6}
        opacity={0.68}
        blur={3.2}
        far={2.2}
        resolution={512}
        color="#02040a"
      />

      <Environment resolution={256} frames={1}>
        <mesh scale={14}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshBasicMaterial color="#070b14" side={THREE.BackSide} />
        </mesh>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#8fdcee"
          position={[-3.2, 2.2, -2.2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[4, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#ffc083"
          position={[3.1, 1.7, 2.2]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[3, 5, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.1}
          color="#ffffff"
          position={[0, 4.2, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={3}
        />
      </Environment>

      <EffectComposer multisampling={4} enableNormalPass={false}>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.86}
          luminanceSmoothing={0.26}
          mipmapBlur
        />
      </EffectComposer>

      <AdaptiveDpr />
    </>
  );
}

export default function DancerScene() {
  const reduced = useMemo(() => prefersReducedMotion(), []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      camera={{ position: [-1.8, 1.5, 4.1], fov: 33, near: 0.1, far: 60 }}
      style={{ background: "transparent" }}
    >
      <Stage reduced={reduced} />
    </Canvas>
  );
}
