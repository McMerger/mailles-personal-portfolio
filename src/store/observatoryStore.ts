import { create } from 'zustand';
import { STOPS, stopIndexFromHash, type StopId } from '../data/portfolio';

interface ObservatoryState {
  activeIndex: number;
  menuOpen: boolean;
  notesOpen: boolean;
  audioEnabled: boolean;
  volume: number;
  reducedMotion: boolean;
  webglFailed: boolean;
  afterlightLive: boolean;

  setStopIndex: (index: number) => void;
  goToStop: (id: StopId) => void;
  nextStop: () => void;
  prevStop: () => void;
  setMenuOpen: (open: boolean) => void;
  setNotesOpen: (open: boolean) => void;
  setAudioEnabled: (enabled: boolean) => void;
  setVolume: (vol: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  setWebglFailed: (failed: boolean) => void;
  toggleAfterlight: () => void;
}

const prefersReduced =
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const initialHashIndex =
  typeof window !== 'undefined' && window.location.hash
    ? stopIndexFromHash(window.location.hash)
    : 0;

export const useObservatoryStore = create<ObservatoryState>((set, get) => ({
  activeIndex: initialHashIndex,
  menuOpen: false,
  notesOpen: false,
  audioEnabled: false,
  volume: 0.7,
  reducedMotion: prefersReduced,
  webglFailed: false,
  afterlightLive: true,

  setStopIndex: (index) =>
    set({ activeIndex: Math.max(0, Math.min(STOPS.length - 1, index)), menuOpen: false, notesOpen: false }),
  goToStop: (id) => {
    const idx = STOPS.findIndex((s) => s.id === id);
    if (idx >= 0) get().setStopIndex(idx);
  },
  nextStop: () => get().setStopIndex(get().activeIndex + 1),
  prevStop: () => get().setStopIndex(get().activeIndex - 1),
  setMenuOpen: (open) => set({ menuOpen: open, notesOpen: open ? false : get().notesOpen }),
  setNotesOpen: (open) => set({ notesOpen: open, menuOpen: open ? false : get().menuOpen }),
  setAudioEnabled: (enabled) => set({ audioEnabled: enabled }),
  setVolume: (vol) => set({ volume: Math.max(0, Math.min(1, vol)) }),
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
  setWebglFailed: (failed) => set({ webglFailed: failed }),
  toggleAfterlight: () => set((s) => ({ afterlightLive: !s.afterlightLive })),
}));
