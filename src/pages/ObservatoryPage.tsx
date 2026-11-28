import React, { useEffect, useRef } from 'react';
import { STOPS, stopIndexFromHash } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { soundEngine } from '../audio/soundEngine';
import { ObservatoryCanvas } from '../scene/ObservatoryCanvas';
import { TopHud } from '../components/TopHud';
import { StoryCard } from '../components/StoryCard';
import { LinerNotesDrawer } from '../components/LinerNotesDrawer';
import { TunerDial } from '../components/TunerDial';
import { ShortPage } from './ShortPage';

export const ObservatoryPage: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const menuOpen = useObservatoryStore((s) => s.menuOpen);
  const notesOpen = useObservatoryStore((s) => s.notesOpen);
  const audioEnabled = useObservatoryStore((s) => s.audioEnabled);
  const volume = useObservatoryStore((s) => s.volume);
  const afterlightLive = useObservatoryStore((s) => s.afterlightLive);
  const webglFailed = useObservatoryStore((s) => s.webglFailed);

  const setStopIndex = useObservatoryStore((s) => s.setStopIndex);
  const nextStop = useObservatoryStore((s) => s.nextStop);
  const prevStop = useObservatoryStore((s) => s.prevStop);
  const setAudioEnabled = useObservatoryStore((s) => s.setAudioEnabled);
  const setMenuOpen = useObservatoryStore((s) => s.setMenuOpen);

  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const stop = STOPS[activeIndex];

  // Deep-link & browser back/forward hash navigation
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash) {
        setStopIndex(stopIndexFromHash(window.location.hash));
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [setStopIndex]);

  // Sync URL hash & optional spatial Web Audio on stop change
  useEffect(() => {
    const hash = stop.id === 'intro' ? '' : `#${stop.id}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash || '/');
    }
    soundEngine.tuneToStop(stop, true);
  }, [stop]);

  // Sync AFTERLIGHT 3D vinyl turntable play/pause directly to the soundscape
  useEffect(() => {
    soundEngine.setTurntableSpinning(afterlightLive);
  }, [afterlightLive]);

  // Debounced wheel (vertical & horizontal), swipe & keyboard (arrows + 1–8) navigation
  useEffect(() => {
    if (webglFailed) return;

    const onWheel = (e: WheelEvent) => {
      if (menuOpen || notesOpen) return;
      const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dominant) < 22) return;
      const now = performance.now();
      if (now - wheelLockRef.current < 560) return;
      wheelLockRef.current = now;
      if (dominant > 0) nextStop();
      else prevStop();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (menuOpen || notesOpen || e.touches.length !== 1) return;
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (menuOpen || notesOpen || !touchStartRef.current) return;
      const dx = touchStartRef.current.x - e.changedTouches[0].clientX;
      const dy = touchStartRef.current.y - e.changedTouches[0].clientY;
      touchStartRef.current = null;
      const dominant = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(dominant) < 46) return;
      if (dominant > 0) nextStop();
      else prevStop();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape') {
        if (menuOpen) setMenuOpen(false);
        return;
      }
      if (menuOpen || notesOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        nextStop();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevStop();
      } else if (e.key >= '1' && e.key <= '8' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setStopIndex(Number(e.key) - 1);
      } else if (e.key.toLowerCase() === 'm' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const next = !audioEnabled;
        setAudioEnabled(next);
        void soundEngine.setEnabled(next, stop, volume);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [webglFailed, menuOpen, notesOpen, audioEnabled, volume, stop, setStopIndex, nextStop, prevStop, setAudioEnabled, setMenuOpen]);

  if (webglFailed) {
    return <ShortPage webglFallback />;
  }

  return (
    <main className="relative w-full h-dvh overflow-hidden bg-night select-none">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`${stop.freq.toFixed(1)} MHz — ${stop.title}. ${stop.summary}`}
      </div>
      <ObservatoryCanvas />
      <TopHud />
      <StoryCard />
      <LinerNotesDrawer />
      <TunerDial />
    </main>
  );
};
