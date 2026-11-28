import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { CelMesh } from './CelMesh';
import {
  createFloorPoolMaterial,
  createMuralPanelMaterial,
  createTwoHorizonSkyMaterial,
} from '../shaders/celMaterials';
import { STOPS } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';

/**
 * Continuous Linear Two-Horizon Architectural Gallery Promenade
 * (x = -24 Maputo East -> +24 Northern Ontario North-West):
 *  - Clean museum-proportioned recessed frames (16:10, elevated at eye height)
 *    with brushed-brass gallery picture lights and zero foreground clutter
 *  - 7 single-frame, full-bleed, film-graded fine-art photographs spanning
 *    Mozambique golden dusk -> craft -> 35mm cinema -> NASA estuary -> Maputo bridge
 *    -> monochrome studio light -> Northern Ontario aurora twilight
 *  - Restrained low-profile walnut & slate benches well below artwork sightlines,
 *    plus the walnut vinyl listening console in Bay 3 (AFTERLIGHT).
 */
export const PromenadeWorld: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const reducedMotion = useObservatoryStore((s) => s.reducedMotion);
  const afterlightLive = useObservatoryStore((s) => s.afterlightLive);
  const toggleAfterlight = useObservatoryStore((s) => s.toggleAfterlight);
  const goToStop = useObservatoryStore((s) => s.goToStop);

  const stop = STOPS[activeIndex];
  const { shadowTint, glow, haze } = stop.palette;

  const skyMat = useMemo(() => createTwoHorizonSkyMaterial(), []);
  const targetHaze = useMemo(() => new THREE.Color(haze), [haze]);

  const archesRef = useRef<THREE.InstancedMesh>(null);
  const lampShadesRef = useRef<THREE.InstancedMesh>(null);
  const lampBulbsRef = useRef<THREE.InstancedMesh>(null);
  const mullionsRef = useRef<THREE.InstancedMesh>(null);
  const platterRef = useRef<THREE.Group>(null);
  const tonearmRef = useRef<THREE.Group>(null);

  // Load all 7 single-frame museum prints once (zero collages, zero webpage billboards)
  const muralMats = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const keys = [
      'horizons',
      'fieldsum',
      'afterlight',
      'floodmap',
      'africa',
      'studio',
      'canada',
    ] as const;
    const out: Record<string, THREE.ShaderMaterial> = {};
    keys.forEach((k) => {
      const tex = loader.load(`/murals/${k}.jpg`);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = 4;
      out[k] = createMuralPanelMaterial(tex);
    });
    return out;
  }, []);

  // Subtle ambient floor light pools grounding each station
  const bayPoolMats = useMemo(
    () => STOPS.map((s) => createFloorPoolMaterial(s.palette.bayLight, 0.24)),
    []
  );

  const geos = useMemo(() => {
    const deck = new THREE.BoxGeometry(56, 0.36, 9.2);
    const runner = new THREE.BoxGeometry(54, 0.02, 2.3);
    const runnerTrim = new THREE.BoxGeometry(54, 0.024, 0.045);
    const arch = new THREE.TorusGeometry(5.8, 0.09, 8, 40, Math.PI);
    const lampShade = new THREE.ConeGeometry(0.14, 0.11, 12, 1, true);
    const lampBulb = new THREE.SphereGeometry(0.052, 10, 8);
    const glassRail = new THREE.BoxGeometry(54, 0.92, 0.03);
    const handrail = new THREE.BoxGeometry(54, 0.045, 0.065);
    const mullion = new THREE.BoxGeometry(0.042, 0.96, 0.042);

    // Museum-grade 16:10 gallery print geometry (matches 1600x1000 photographs 1:1)
    const wallBackdrop = new THREE.BoxGeometry(4.35, 3.05, 0.16);
    const frameOuter = new THREE.BoxGeometry(3.38, 2.18, 0.1);
    const frameMatte = new THREE.BoxGeometry(3.26, 2.06, 0.02);
    const printPlane = new THREE.PlaneGeometry(3.2, 2.0);
    const dividerWall = new THREE.BoxGeometry(0.14, 3.05, 1.5);

    // Slender brass gallery picture-light bar
    const lightBar = new THREE.CylinderGeometry(0.016, 0.016, 1.32, 10);
    const lightArm = new THREE.CylinderGeometry(0.008, 0.008, 0.3, 8);

    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const cylinder = new THREE.CylinderGeometry(0.5, 0.5, 1, 24);
    const conduit = new THREE.CylinderGeometry(0.02, 0.02, 50, 8);
    const floorPool = new THREE.PlaneGeometry(5.4, 5.4);
    const skySphere = new THREE.SphereGeometry(68, 28, 18);

    return {
      deck,
      runner,
      runnerTrim,
      arch,
      lampShade,
      lampBulb,
      glassRail,
      handrail,
      mullion,
      wallBackdrop,
      frameOuter,
      frameMatte,
      printPlane,
      dividerWall,
      lightBar,
      lightArm,
      unitBox,
      cylinder,
      conduit,
      floorPool,
      skySphere,
    };
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (archesRef.current) {
      for (let i = 0; i < 9; i++) {
        dummy.position.set(-24 + i * 6, 0, 0.8);
        dummy.rotation.set(0, Math.PI / 2, 0);
        dummy.updateMatrix();
        archesRef.current.setMatrixAt(i, dummy.matrix);
      }
      archesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (lampShadesRef.current && lampBulbsRef.current) {
      for (let i = 0; i < 9; i++) {
        const x = -21 + i * 5.25;
        dummy.position.set(x, 3.85, 0.65);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        lampShadesRef.current.setMatrixAt(i, dummy.matrix);
        dummy.position.set(x, 3.79, 0.65);
        dummy.updateMatrix();
        lampBulbsRef.current.setMatrixAt(i, dummy.matrix);
      }
      lampShadesRef.current.instanceMatrix.needsUpdate = true;
      lampBulbsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (mullionsRef.current) {
      for (let i = 0; i < 15; i++) {
        dummy.position.set(-24.5 + i * 3.5, 0.48, -4.35);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        mullionsRef.current.setMatrixAt(i, dummy.matrix);
      }
      mullionsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  useEffect(() => {
    return () => {
      skyMat.dispose();
      Object.values(muralMats).forEach((m) => {
        (m.uniforms.uTex.value as THREE.Texture)?.dispose();
        m.dispose();
      });
      bayPoolMats.forEach((m) => m.dispose());
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [skyMat, muralMats, bayPoolMats, geos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    easing.dampC(skyMat.uniforms.uHazeTint.value, targetHaze, 0.4, dt);

    // Subtle gallery focus: active bay photograph glows warmly at full tonal clarity
    Object.entries(muralMats).forEach(([key, mat]) => {
      const targetFocus = key === stop.mural ? 0.98 : 0.64;
      easing.damp(mat.uniforms.uFocus, 'value', targetFocus, 0.32, dt);
    });

    const spinning = afterlightLive && !reducedMotion;
    if (platterRef.current && spinning) {
      platterRef.current.rotation.y -= dt * (stop.id === 'afterlight' ? 1.5 : 0.45);
    }
    if (tonearmRef.current) {
      const engaged = afterlightLive && stop.id === 'afterlight';
      easing.damp(tonearmRef.current.rotation, 'y', engaged ? 0.34 : -0.14, 0.25, dt);
    }
  });

  // 7 clean, single-frame architectural exhibition walls (elevated at y = 1.98, z = -2.75)
  const galleryWalls: { x: number; key: string; stopId: (typeof STOPS)[number]['id']; lightColor: string }[] = [
    { x: -14.85, key: 'horizons', stopId: 'origin', lightColor: '#F3C27A' },
    { x: -8.85, key: 'fieldsum', stopId: 'fieldsum', lightColor: '#E8CFA8' },
    { x: -2.85, key: 'afterlight', stopId: 'afterlight', lightColor: '#F2C06E' },
    { x: 3.15, key: 'floodmap', stopId: 'living-flood-map', lightColor: '#B8E0DE' },
    { x: 9.15, key: 'africa', stopId: 'best-of-africa', lightColor: '#F2B87A' },
    { x: 15.15, key: 'studio', stopId: 'creative-lab', lightColor: '#EDE8E0' },
    { x: 20.65, key: 'canada', stopId: 'contact', lightColor: '#B7E2E6' },
  ];

  // Low-profile cantilevered architectural gallery benches (strictly y <= 0.44m so ZERO artwork overlap)
  const benchPositions: { x: number; wood: string }[] = [
    { x: -14.85, wood: '#6F4E3A' },
    { x: 3.15, wood: '#3A4652' },
    { x: 9.15, wood: '#724E39' },
    { x: 15.15, wood: '#3B3F4A' },
    { x: 20.65, wood: '#6C4F3D' },
  ];

  return (
    <group>
      {/* Continuous Two-Horizon Dusk Sky Dome */}
      <mesh geometry={geos.skySphere} material={skyMat} />

      {/* Mid-Tone Slate Concrete Promenade Deck */}
      <CelMesh
        geometry={geos.deck}
        color="#232C39"
        shadowTint={shadowTint}
        rimColor={glow}
        outlineWidth={0}
        halftone={0.14}
        position={[0, -0.18, 0]}
      />

      {/* Continuous Walkway Runner & Subtle Brass Edge Line */}
      <mesh geometry={geos.runner} position={[0, 0.01, 1.35]}>
        <meshBasicMaterial color="#1A222D" />
      </mesh>
      <mesh geometry={geos.runnerTrim} position={[0, 0.014, 0.2]}>
        <meshBasicMaterial color="#C8934A" transparent opacity={0.42} />
      </mesh>
      <mesh geometry={geos.runnerTrim} position={[0, 0.014, 2.5]}>
        <meshBasicMaterial color="#6D849A" transparent opacity={0.28} />
      </mesh>

      {/* Instanced Vaulted Architectural Ribs & Warm Hanging Studio Pendants */}
      <instancedMesh ref={archesRef} args={[geos.arch, undefined, 9]}>
        <meshBasicMaterial color="#253040" />
      </instancedMesh>
      <instancedMesh ref={lampShadesRef} args={[geos.lampShade, undefined, 9]}>
        <meshBasicMaterial color="#2A3340" side={THREE.DoubleSide} />
      </instancedMesh>
      <instancedMesh ref={lampBulbsRef} args={[geos.lampBulb, undefined, 9]}>
        <meshBasicMaterial color="#F5C97B" />
      </instancedMesh>

      {/* Overhead Architectural Signal Rail */}
      <mesh geometry={geos.conduit} position={[0, 3.45, -1.65]} rotation={[0, 0, Math.PI / 2]}>
        <meshBasicMaterial color={stop.palette.accent} transparent opacity={0.55} />
      </mesh>

      {/* Rear Perimeter Glass Balustrade & Steel Mullions */}
      <mesh geometry={geos.glassRail} position={[0, 0.48, -4.35]}>
        <meshBasicMaterial color="#8FB0C9" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh geometry={geos.handrail} position={[0, 0.96, -4.35]}>
        <meshBasicMaterial color="#495768" />
      </mesh>
      <instancedMesh ref={mullionsRef} args={[geos.mullion, undefined, 15]}>
        <meshBasicMaterial color="#354252" />
      </instancedMesh>

      {/* Subtle Warm Floor Bounce Pools */}
      {STOPS.map((s, idx) => (
        <mesh
          key={s.id}
          geometry={geos.floorPool}
          material={bayPoolMats[idx]}
          position={[s.bayX, 0.016, 0.15]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      ))}

      {/* 7 Museum-Framed Single-Photograph Exhibition Walls */}
      {galleryWalls.map((wall) => (
        <group
          key={wall.key}
          position={[wall.x, 1.98, -2.75]}
          onClick={(e) => {
            e.stopPropagation();
            goToStop(wall.stopId);
          }}
        >
          {/* Quiet dark architectural plaster backing wall */}
          <CelMesh
            geometry={geos.wallBackdrop}
            color="#171D26"
            shadowTint={shadowTint}
            rimColor={glow}
            outlineWidth={0.005}
            position={[0, -0.46, -0.14]}
          />
          {/* Thin smoked-walnut / blackened bronze museum frame */}
          <CelMesh
            geometry={geos.frameOuter}
            color="#26201D"
            shadowTint={shadowTint}
            rimColor={glow}
            outlineWidth={0.005}
          />
          {/* Subtle charcoal archival mat reveal */}
          <mesh geometry={geos.frameMatte} position={[0, 0, 0.052]}>
            <meshBasicMaterial color="#12161D" />
          </mesh>
          {/* Full-bleed, un-split fine-art photograph */}
          <mesh geometry={geos.printPlane} material={muralMats[wall.key]} position={[0, 0, 0.068]} />

          {/* Slender brushed-brass overhead museum picture light */}
          <group position={[0, 1.24, 0.24]}>
            <mesh geometry={geos.lightBar} rotation={[0, 0, Math.PI / 2]}>
              <meshStandardMaterial color="#B58E58" metalness={0.78} roughness={0.28} />
            </mesh>
            {/* Soft warm filament underneath the picture-light hood */}
            <mesh position={[0, -0.014, -0.004]}>
              <boxGeometry args={[1.22, 0.01, 0.012]} />
              <meshBasicMaterial color={wall.lightColor} />
            </mesh>
            <mesh geometry={geos.lightArm} position={[-0.42, 0, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#8E7047" metalness={0.75} roughness={0.32} />
            </mesh>
            <mesh geometry={geos.lightArm} position={[0.42, 0, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#8E7047" metalness={0.75} roughness={0.32} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Subtle Architectural Partition Blades Between Bays */}
      {[-18, -12, -6, 0, 6, 12, 18].map((x) => (
        <CelMesh
          key={x}
          geometry={geos.dividerWall}
          color={x < 0 ? '#463329' : '#252E3B'}
          shadowTint={shadowTint}
          rimColor={glow}
          outlineWidth={0.005}
          position={[x, 1.52, -2.55]}
        />
      ))}

      {/* ==================== BAY 0 (x = -21): MAPUTO TIMBER THRESHOLD ==================== */}
      <group position={[-21, 0, -1.65]}>
        <CelMesh geometry={geos.unitBox} color="#684130" shadowTint={shadowTint} rimColor={glow} position={[-1.4, 1.38, 0]} scale={[0.24, 2.76, 0.3]} />
        <CelMesh geometry={geos.unitBox} color="#684130" shadowTint={shadowTint} rimColor={glow} position={[1.4, 1.38, 0]} scale={[0.24, 2.76, 0.3]} />
        <CelMesh geometry={geos.unitBox} color="#7D503B" shadowTint={shadowTint} rimColor={glow} position={[0, 2.78, 0]} scale={[3.16, 0.2, 0.38]} />
        <CelMesh geometry={geos.cylinder} color="#E8A54B" emissive={0.82} outlineWidth={0} position={[1.15, 0.25, 0.72]} scale={[0.16, 0.5, 0.16]} />
      </group>

      {/* ==================== LOW CANTILEVERED GALLERY BENCHES (ZERO ARTWORK OVERLAP) ==================== */}
      {benchPositions.map((b) => (
        <group key={b.x} position={[b.x, 0, -1.35]}>
          <CelMesh geometry={geos.unitBox} color={b.wood} shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[0, 0.42, 0]} scale={[1.95, 0.065, 0.48]} />
          <CelMesh geometry={geos.unitBox} color="#202732" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[-0.72, 0.2, 0]} scale={[0.07, 0.4, 0.42]} />
          <CelMesh geometry={geos.unitBox} color="#202732" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[0.72, 0.2, 0]} scale={[0.07, 0.4, 0.42]} />
        </group>
      ))}

      {/* ==================== BAY 2 (x = -9): FIELDSUM MINIMAL STUDIO TABLE ==================== */}
      <group position={[-8.85, 0, -1.35]}>
        <CelMesh geometry={geos.unitBox} color="#232A36" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[0, 0.25, 0]} scale={[1.85, 0.5, 0.62]} />
        <CelMesh geometry={geos.unitBox} color="#6D4E3B" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[0, 0.525, 0]} scale={[1.96, 0.055, 0.68]} />
        {/* Single clean studio monograph resting flat on the console */}
        <CelMesh geometry={geos.unitBox} color="#DED8CA" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.003} position={[-0.36, 0.57, 0.04]} rotation={[0, 0.18, 0]} scale={[0.42, 0.032, 0.32]} />
      </group>

      {/* ==================== BAY 3 (x = -3): AFTERLIGHT WALNUT VINYL LISTENING CONSOLE ==================== */}
      <group
        position={[-3.35, 0, -1.32]}
        onClick={(e) => {
          e.stopPropagation();
          toggleAfterlight();
        }}
      >
        {/* Sleek walnut hi-fi cabinet (y <= 0.68m, cleanly below the 35mm cinema print!) */}
        <CelMesh geometry={geos.unitBox} color="#241E1C" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[0, 0.31, 0]} scale={[1.42, 0.62, 0.66]} />
        <CelMesh geometry={geos.unitBox} color="#765038" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.004} position={[0, 0.64, 0]} scale={[1.5, 0.055, 0.72]} />

        {/* Refined Minimalist Turntable Deck */}
        <group position={[-0.14, 0.68, 0]}>
          <mesh position={[0, 0.025, 0]}>
            <boxGeometry args={[0.64, 0.05, 0.48]} />
            <meshStandardMaterial color="#1B1818" roughness={0.65} metalness={0.18} />
          </mesh>
          <group ref={platterRef} position={[-0.08, 0.058, 0]}>
            <mesh geometry={geos.cylinder} scale={[0.38, 0.016, 0.38]}>
              <meshStandardMaterial color="#101318" roughness={0.32} metalness={0.35} />
            </mesh>
            <mesh geometry={geos.cylinder} position={[0, 0.012, 0]} scale={[0.12, 0.012, 0.12]}>
              <meshBasicMaterial color="#E5A44C" />
            </mesh>
          </group>
          <group ref={tonearmRef} position={[0.2, 0.078, -0.14]}>
            <mesh position={[-0.06, 0, 0.11]} rotation={[Math.PI / 2, 0, 0.28]}>
              <cylinderGeometry args={[0.007, 0.007, 0.25, 8]} />
              <meshStandardMaterial color="#D8AE6C" metalness={0.85} roughness={0.22} />
            </mesh>
          </group>
        </group>

        {/* Neat stack of vinyl sleeves resting beside the deck */}
        <CelMesh geometry={geos.unitBox} color="#583E2F" shadowTint={shadowTint} rimColor={glow} outlineWidth={0.003} position={[0.46, 0.7, 0.02]} rotation={[0, -0.14, 0]} scale={[0.34, 0.06, 0.34]} />
      </group>
    </group>
  );
};
