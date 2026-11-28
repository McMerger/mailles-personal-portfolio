import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { easing } from 'maath';
import { STOPS } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { soundEngine } from '../audio/soundEngine';

/**
 * Damped waypoint camera rail with subtle cinema breathing, portrait mobile
 * framing, and clamped drag / arrow-key look-around (Esc resets).
 */
export const CameraRig: React.FC = () => {
  const { camera, size, gl } = useThree();
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const reducedMotion = useObservatoryStore((s) => s.reducedMotion);
  const notesOpen = useObservatoryStore((s) => s.notesOpen);
  const menuOpen = useObservatoryStore((s) => s.menuOpen);

  const initialStop = STOPS[useObservatoryStore.getState().activeIndex] ?? STOPS[0];
  const lookTarget = useRef(new THREE.Vector3(...initialStop.waypoint.target));
  const lookOffset = useRef({ yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const tempGoal = useRef(new THREE.Vector3());
  const tempTarget = useRef(new THREE.Vector3());
  const tempOffset = useRef(new THREE.Vector3());
  const yAxis = useRef(new THREE.Vector3(0, 1, 0));

  useEffect(() => {
    lookOffset.current.targetYaw = 0;
    lookOffset.current.targetPitch = 0;
  }, [activeIndex]);

  useEffect(() => {
    const el = gl.domElement;
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

    const onDown = (e: PointerEvent) => {
      if (notesOpen || menuOpen) return;
      dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    };
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      lookOffset.current.targetYaw = clamp(lookOffset.current.targetYaw + dx * 0.0038, -0.42, 0.42);
      lookOffset.current.targetPitch = clamp(lookOffset.current.targetPitch + dy * 0.0024, -0.15, 0.18);
    };
    const onUp = () => {
      dragRef.current.active = false;
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [gl.domElement, notesOpen, menuOpen]);

  useEffect(() => {
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
    const onKey = (e: KeyboardEvent) => {
      if (notesOpen || menuOpen) return;
      if (e.key === 'ArrowRight') lookOffset.current.targetYaw = clamp(lookOffset.current.targetYaw + 0.12, -0.42, 0.42);
      else if (e.key === 'ArrowLeft') lookOffset.current.targetYaw = clamp(lookOffset.current.targetYaw - 0.12, -0.42, 0.42);
      else if (e.key === 'Escape') {
        lookOffset.current.targetYaw = 0;
        lookOffset.current.targetPitch = 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notesOpen, menuOpen]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const wp = STOPS[activeIndex].waypoint;
    const isPortrait = size.width / Math.max(1, size.height) < 0.88;

    const basePos = isPortrait ? wp.mobilePosition : wp.position;
    const baseTgt = isPortrait ? wp.mobileTarget : wp.target;
    const baseFov = isPortrait ? wp.mobileFov : wp.fov;
    const smoothTime = reducedMotion ? 0.05 : 0.48;

    const o = lookOffset.current;
    easing.damp(o, 'yaw', o.targetYaw, reducedMotion ? 0.04 : 0.2, dt);
    easing.damp(o, 'pitch', o.targetPitch, reducedMotion ? 0.04 : 0.2, dt);
    soundEngine.setLookPan(o.yaw / 0.42);

    const breathX = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 0.04;
    const breathY = reducedMotion ? 0 : Math.cos(state.clock.elapsedTime * 0.28) * 0.025;

    tempTarget.current.set(...baseTgt);
    tempOffset.current.set(...basePos).sub(tempTarget.current);
    tempOffset.current.applyAxisAngle(yAxis.current, o.yaw);
    tempOffset.current.y += o.pitch * 1.7 + breathY;
    tempOffset.current.x += breathX;

    if (notesOpen && !reducedMotion) tempOffset.current.multiplyScalar(0.96);

    tempGoal.current.copy(tempTarget.current).add(tempOffset.current);
    tempGoal.current.y = Math.max(0.55, tempGoal.current.y);

    easing.damp3(camera.position, tempGoal.current, smoothTime, dt);
    easing.damp3(lookTarget.current, tempTarget.current, smoothTime, dt);

    if (camera instanceof THREE.PerspectiveCamera) {
      easing.damp(camera, 'fov', baseFov, smoothTime, dt);
      camera.updateProjectionMatrix();
    }
    camera.lookAt(lookTarget.current);
  });

  return null;
};
