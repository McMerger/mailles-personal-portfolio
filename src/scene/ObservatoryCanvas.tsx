import React, { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { PromenadeWorld } from './PromenadeWorld';
import { Protagonist } from './Protagonist';
import { CameraRig } from './CameraRig';
import { STOPS } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';

class CanvasErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export const ObservatoryCanvas: React.FC = () => {
  const setWebglFailed = useObservatoryStore((s) => s.setWebglFailed);
  const [visible, setVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <CanvasErrorBoundary onError={() => setWebglFailed(true)}>
      <div
        className="fixed inset-0 z-0"
        role="img"
        aria-label="Interactive 3D Two-Horizon Promenade — follow Mailles Machiana walking from Maputo sunset warmth through six studio bays toward Northern Ontario twilight."
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={visible ? 'always' : 'never'}
          camera={{
            position: STOPS[useObservatoryStore.getState().activeIndex].waypoint.position,
            fov: STOPS[useObservatoryStore.getState().activeIndex].waypoint.fov,
            near: 0.1,
            far: 140,
          }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setWebglFailed(true);
              },
              false
            );
          }}
        >
          <Suspense fallback={null}>
            {/* Studio Dusk Lighting Rig for PBR Hero Assets (matches CelMesh uLightDir) */}
            <hemisphereLight args={['#B0CCF0', '#5C4435', 1.35]} />
            <directionalLight position={[9, 15.6, 11]} color="#FFEED6" intensity={2.05} />
            <directionalLight position={[-10, 6.5, 8]} color="#A5C7F2" intensity={0.85} />
            <PromenadeWorld />
            <Protagonist />
            <CameraRig />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};
