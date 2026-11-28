import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { easing } from 'maath';
import {
  attachSmoothNormals,
  createCelMaterial,
  createOutlineMaterial,
} from '../shaders/celMaterials';

export interface CelMeshProps {
  geometry: THREE.BufferGeometry;
  color: string;
  shadowTint?: string;
  rimColor?: string;
  outlineWidth?: number;
  emissive?: number;
  halftone?: number;
  bands?: number;
  rimStrength?: number;
  opacity?: number;
  transparent?: boolean;
  doubleSide?: boolean;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number] | number;
  onClick?: (e: ThreeEvent<MouseEvent>) => void;
  onPointerOver?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut?: (e: ThreeEvent<PointerEvent>) => void;
}

export const CelMesh: React.FC<CelMeshProps> = ({
  geometry,
  color,
  shadowTint = '#0E1620',
  rimColor = '#E8A54B',
  outlineWidth = 0.009,
  emissive = 0,
  halftone = 0.28,
  bands = 4,
  rimStrength = 0.34,
  opacity = 1,
  transparent = false,
  doubleSide = false,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  onClick,
  onPointerOver,
  onPointerOut,
}) => {
  const preparedGeo = useMemo(() => attachSmoothNormals(geometry), [geometry]);

  const celMat = useMemo(
    () =>
      createCelMaterial({
        color,
        shadowTint,
        rimColor,
        emissive,
        halftone,
        bands,
        rimStrength,
        opacity,
        transparent,
        doubleSide,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [transparent, doubleSide]
  );

  const outlineMat = useMemo(
    () => (outlineWidth > 0 ? createOutlineMaterial(outlineWidth) : null),
    [outlineWidth]
  );

  const targetColor = useRef(new THREE.Color(color));
  const targetShadow = useRef(new THREE.Color(shadowTint));
  const targetRim = useRef(new THREE.Color(rimColor));

  useEffect(() => {
    targetColor.current.set(color);
    targetShadow.current.set(shadowTint);
    targetRim.current.set(rimColor);
    celMat.uniforms.uEmissive.value = emissive;
    celMat.uniforms.uHalftone.value = halftone;
    celMat.uniforms.uBands.value = bands;
    celMat.uniforms.uRimStrength.value = rimStrength;
    celMat.uniforms.uOpacity.value = opacity;
  }, [celMat, color, shadowTint, rimColor, emissive, halftone, bands, rimStrength, opacity]);

  useEffect(() => {
    return () => {
      celMat.dispose();
      outlineMat?.dispose();
    };
  }, [celMat, outlineMat]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    easing.dampC(celMat.uniforms.uColor.value, targetColor.current, 0.16, dt);
    easing.dampC(celMat.uniforms.uShadowTint.value, targetShadow.current, 0.22, dt);
    easing.dampC(celMat.uniforms.uRimColor.value, targetRim.current, 0.22, dt);
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {outlineMat && <mesh geometry={preparedGeo} material={outlineMat} renderOrder={0} />}
      <mesh
        geometry={preparedGeo}
        material={celMat}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        renderOrder={1}
      />
    </group>
  );
};
