import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { STOPS, type CharacterBehavior } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';

/**
 * Precision 3D thin round silver wire-frame glasses mounted directly onto
 * the rigged `mixamorigHead` bone so they stay razor-sharp at every zoom
 * level and follow every nod, breath, weight shift, and stride naturally.
 */
function createSilverGlassesGroup(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'MaillesSilverGlasses';

  const frameMat = new THREE.MeshStandardMaterial({
    color: '#DDE4EE',
    metalness: 0.88,
    roughness: 0.22,
  });

  const lensMat = new THREE.MeshStandardMaterial({
    color: '#D5E7FF',
    metalness: 0.12,
    roughness: 0.06,
    transparent: true,
    opacity: 0.09,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const R = 0.0225;
  const tube = 0.00125;
  const eyeX = 0.0305;

  const rimGeo = new THREE.TorusGeometry(R, tube, 10, 36);
  const lensGeo = new THREE.CircleGeometry(R - tube * 0.5, 28);
  const hingeGeo = new THREE.BoxGeometry(0.0045, 0.0024, 0.003);

  for (const dir of [-1, 1]) {
    const rim = new THREE.Mesh(rimGeo, frameMat);
    rim.position.set(dir * eyeX, 0, 0);
    group.add(rim);

    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.position.set(dir * eyeX, 0, 0);
    group.add(lens);

    // Subtle hinge lug at the outer rim
    const hinge = new THREE.Mesh(hingeGeo, frameMat);
    hinge.position.set(dir * (eyeX + R + 0.002), 0.0035, -0.001);
    group.add(hinge);

    // Slim silver temple sweeping cleanly outside the cheekbones over the ear crease
    const templeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(dir * (eyeX + R + 0.003), 0.0035, -0.001),
      new THREE.Vector3(dir * (eyeX + R + 0.015), 0.0055, -0.024),
      new THREE.Vector3(dir * (eyeX + R + 0.0175), 0.007, -0.088),
      new THREE.Vector3(dir * (eyeX + R + 0.0145), -0.008, -0.106),
    ]);
    const temple = new THREE.Mesh(
      new THREE.TubeGeometry(templeCurve, 14, 0.0011, 6, false),
      frameMat
    );
    group.add(temple);
  }

  // Delicate arched nose bridge
  const bridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-(eyeX - R), 0.003, 0.0),
    new THREE.Vector3(0, 0.007, 0.004),
    new THREE.Vector3(eyeX - R, 0.003, 0.0),
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(bridgeCurve, 10, 0.0012, 6, false), frameMat));

  // Calibrated in mixamorigHead local space (measured directly from skinned face vertices)
  group.position.set(0.0004, 0.104, 0.1365);
  return group;
}

/** Soft radial gradient shadow disc so sneakers sit grounded on the concrete deck */
function createSoftShadowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {},
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        float d = length((vUv - 0.5) * 2.0);
        float a = smoothstep(1.0, 0.15, d) * 0.52;
        gl_FragColor = vec4(0.02, 0.035, 0.06, a);
      }
    `,
  });
}

function preferredIdleClip(behavior: CharacterBehavior): 'Idle' | 'WeightShift' {
  switch (behavior) {
    case 'desk-work':
    case 'inspect-ops':
    case 'study-terrain':
    case 'examine-atlas':
    case 'browse-gallery':
      return 'WeightShift';
    default:
      return 'Idle';
  }
}

/**
 * Rigged, Animated Protagonist (Mailles Machiana) — loads the photo-referenced
 * TRELLIS.2 + Mixamo `.glb` (`/models/protagonist.glb`), drives smooth
 * `AnimationMixer` crossfades (`Idle`, `Walk`, `WeightShift`) synced to
 * promenade locomotion, mounts crisp 3D thin round silver glasses onto the
 * `mixamorigHead` bone, and carries a subtle bay-aware dusk rim & pendant light
 * rig so he blends naturally into every Signal Observatory station.
 */
export const Protagonist: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const reducedMotion = useObservatoryStore((s) => s.reducedMotion);
  const stop = STOPS[activeIndex];

  const rootRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const keyBounceRef = useRef<THREE.PointLight>(null);

  const [loadedGltf, setLoadedGltf] = useState<GLTF | null>(null);

  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Record<string, THREE.AnimationAction>>({});
  const activeClipRef = useRef<string>('');
  const headBoneRef = useRef<THREE.Bone | null>(null);

  const initialStop = STOPS[useObservatoryStore.getState().activeIndex] ?? STOPS[0];
  const curPos = useRef(new THREE.Vector3(...initialStop.characterPos));
  const curYaw = useRef(initialStop.characterLookY);
  const headOffsetRef = useRef({ yaw: 0, pitch: 0 });
  const targetRimColor = useMemo(() => new THREE.Color(stop.palette.glow), [stop.palette.glow]);
  const targetBayColor = useMemo(() => new THREE.Color(stop.palette.bayLight), [stop.palette.bayLight]);

  const shadowGeo = useMemo(() => new THREE.PlaneGeometry(1.15, 1.15), []);
  const shadowMat = useMemo(() => createSoftShadowMaterial(), []);

  useEffect(() => {
    return () => {
      shadowGeo.dispose();
      shadowMat.dispose();
    };
  }, [shadowGeo, shadowMat]);

  // Load rigged protagonist GLB once on mount
  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();

    loader.load(
      '/models/protagonist.glb',
      (gltf) => {
        if (cancelled) return;

        let headBone: THREE.Bone | null = null;

        gltf.scene.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.frustumCulled = false;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const m of mats) {
              if (m instanceof THREE.MeshStandardMaterial) {
                // Warm matte stylized-realism finish matching the nocturnal gouache studio
                m.roughness = 0.86;
                m.metalness = 0.04;
                m.envMapIntensity = 0.65;
                if (m.map) {
                  m.map.colorSpace = THREE.SRGBColorSpace;
                  m.map.anisotropy = 4;
                }
                m.needsUpdate = true;
              }
            }
          }
          if ((obj as THREE.Bone).isBone) {
            const b = obj as THREE.Bone;
            if (!headBone && (b.name === 'mixamorigHead' || b.name.endsWith('Head'))) {
              headBone = b;
            }
          }
        });

        // Attach crisp 3D silver glasses directly to the Head bone
        if (headBone) {
          const b = headBone as THREE.Bone;
          const existing = b.getObjectByName('MaillesSilverGlasses');
          if (!existing) {
            b.add(createSilverGlassesGroup());
          }
          headBoneRef.current = b;
        }

        // Set up AnimationMixer & named actions (Idle, Walk, WeightShift)
        const mixer = new THREE.AnimationMixer(gltf.scene);
        const actions: Record<string, THREE.AnimationAction> = {};
        for (const clip of gltf.animations) {
          const action = mixer.clipAction(clip);
          action.setLoop(THREE.LoopRepeat, Infinity);
          actions[clip.name] = action;
        }

        mixerRef.current = mixer;
        actionsRef.current = actions;

        const startName = actions.Idle ? 'Idle' : gltf.animations[0]?.name ?? '';
        if (startName && actions[startName]) {
          actions[startName].reset().play();
          activeClipRef.current = startName;
          mixer.update(0.35);
        }

        setLoadedGltf(gltf);
        (window as unknown as Record<string, boolean>).__PROTAGONIST_READY = true;
      },
      undefined,
      (err) => {
        console.warn('Could not load /models/protagonist.glb:', err);
      }
    );

    return () => {
      cancelled = true;
      mixerRef.current?.stopAllAction();
      mixerRef.current = null;
    };
  }, []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const goal = stop.characterPos;

    const dx = goal[0] - curPos.current.x;
    const dz = goal[2] - curPos.current.z;
    const dist = Math.hypot(dx, dz);
    const isWalking = dist > 0.1 && !reducedMotion;

    let moveSpeed = 0;

    if (reducedMotion) {
      curPos.current.set(goal[0], goal[1], goal[2]);
      curYaw.current = stop.characterLookY;
    } else if (isWalking) {
      // Natural brisk stride along the promenade walkway
      moveSpeed = Math.min(Math.max(dist * 1.45, 1.35), 2.9);
      const step = Math.min(dist, moveSpeed * dt);
      curPos.current.x += (dx / dist) * step;
      curPos.current.z += (dz / dist) * step;

      const travelYaw = Math.atan2(dx, dz);
      let diff = travelYaw - curYaw.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      curYaw.current += diff * Math.min(1, dt * 7.5);
    } else {
      easing.damp3(curPos.current, goal, 0.24, dt);
      let diff = stop.characterLookY - curYaw.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      curYaw.current += diff * Math.min(1, dt * 4.2);
    }

    if (rootRef.current) {
      rootRef.current.position.copy(curPos.current);
      rootRef.current.rotation.y = curYaw.current;
    }

    // Smoothly adapt local dusk rim & overhead bay glow to the active station palette
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetRimColor, Math.min(1, dt * 3.5));
    }
    if (keyBounceRef.current) {
      keyBounceRef.current.color.lerp(targetBayColor, Math.min(1, dt * 3.5));
    }

    // Drive AnimationMixer crossfades & velocity-matched stride speed
    const mixer = mixerRef.current;
    const actions = actionsRef.current;
    if (mixer) {
      const desiredName = isWalking
        ? actions.Walk
          ? 'Walk'
          : 'Idle'
        : preferredIdleClip(stop.behavior);
      const resolvedName = actions[desiredName] ? desiredName : actions.Idle ? 'Idle' : '';

      if (resolvedName && resolvedName !== activeClipRef.current) {
        const prev = actions[activeClipRef.current];
        const next = actions[resolvedName];
        if (next) {
          const fade = resolvedName === 'Walk' ? 0.22 : 0.42;
          next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
          if (prev) {
            prev.crossFadeTo(next, fade, true);
          }
          activeClipRef.current = resolvedName;
        }
      }

      if (activeClipRef.current === 'Walk' && actions.Walk) {
        // Sync stride cadence directly to ground travel speed (prevents foot skating)
        const strideScale = Math.max(0.85, Math.min(1.65, moveSpeed / 1.45));
        actions.Walk.timeScale = strideScale;
      }

      if (reducedMotion) {
        if (actions.Idle && activeClipRef.current !== 'Idle') {
          mixer.stopAllAction();
          actions.Idle.reset().play();
          activeClipRef.current = 'Idle';
        }
        mixer.setTime(0.4);
      } else {
        mixer.update(dt);
      }

      // Subtle expressive micro-gaze on top of mocap (turntable groove nod, gallery scan, calm lookout)
      if (headBoneRef.current && !reducedMotion) {
        const targetHeadYaw = isWalking
          ? 0
          : stop.behavior === 'browse-gallery' || stop.behavior === 'horizon-gaze'
          ? Math.sin(t * 0.55) * 0.12
          : stop.behavior === 'city-lookout'
          ? Math.sin(t * 0.42) * 0.09
          : Math.sin(t * 0.48) * 0.05;

        const targetHeadPitch = isWalking
          ? 0
          : stop.behavior === 'adjust-turntable'
          ? 0.08 + Math.sin(t * 2.8) * 0.04
          : stop.behavior === 'desk-work' || stop.behavior === 'study-terrain'
          ? 0.09
          : stop.behavior === 'horizon-gaze' || stop.behavior === 'city-lookout'
          ? -0.04
          : 0.02;

        easing.damp(headOffsetRef.current, 'yaw', targetHeadYaw, 0.35, dt);
        easing.damp(headOffsetRef.current, 'pitch', targetHeadPitch, 0.35, dt);
        headBoneRef.current.rotation.y += headOffsetRef.current.yaw;
        headBoneRef.current.rotation.x += headOffsetRef.current.pitch;
      }
    }
  });

  return (
    <group ref={rootRef} position={initialStop.characterPos}>
      {/* Soft radial contact shadow grounding sneakers on the slate deck */}
      <mesh
        geometry={shadowGeo}
        material={shadowMat}
        position={[0, 0.017, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {/* Local bay-aware dusk rim & warm overhead pendant light tracking Mailles */}
      <pointLight
        ref={rimLightRef}
        position={[-0.55, 1.95, -0.95]}
        color={stop.palette.glow}
        intensity={2.8}
        distance={5.2}
        decay={1.8}
      />
      <pointLight
        ref={keyBounceRef}
        position={[0.65, 2.35, 1.25]}
        color={stop.palette.bayLight}
        intensity={1.55}
        distance={5.5}
        decay={1.8}
      />

      {loadedGltf ? <primitive object={loadedGltf.scene} /> : null}
    </group>
  );
};
