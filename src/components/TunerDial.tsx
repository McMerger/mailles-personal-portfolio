import React from 'react';
import { STOPS, dialPercent } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

const TICKS = Array.from({ length: 21 }, (_, i) => 88 + i);

/**
 * Analog Radio Frequency Tuner Dial (88 — 108 MHz):
 * Precision hairline scale with etched band edges, graduated tick marks,
 * circular station detents, legible labels (>= 12px), and a glowing accent needle.
 */
export const TunerDial: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const menuOpen = useObservatoryStore((s) => s.menuOpen);
  const notesOpen = useObservatoryStore((s) => s.notesOpen);
  const setStopIndex = useObservatoryStore((s) => s.setStopIndex);
  const prevStop = useObservatoryStore((s) => s.prevStop);
  const nextStop = useObservatoryStore((s) => s.nextStop);

  if (menuOpen || notesOpen) return null;

  const stop = STOPS[activeIndex];
  const needleLeft = dialPercent(stop.freq);
  const atStart = activeIndex === 0;
  const atEnd = activeIndex === STOPS.length - 1;

  return (
    <footer
      aria-label="Frequency tuner navigation"
      className="fixed bottom-0 inset-x-0 z-20 px-5 sm:px-8 pb-4 pt-2 pointer-events-auto"
    >
      <div className="max-w-7xl mx-auto">
        {/* Mobile compact prev / station / next row */}
        <div className="flex sm:hidden items-center justify-between type-label text-bone mb-2.5">
          <button
            type="button"
            onClick={prevStop}
            disabled={atStart}
            className="inline-flex items-center gap-1 py-1 pr-3 disabled:opacity-30 cursor-pointer"
          >
            <ArrowLeftIcon />
            <span>Prev</span>
          </button>
          <span className="text-bone/92">
            <span className="type-telemetry mr-2" style={{ color: stop.palette.accent }}>
              {stop.freq.toFixed(1)}
            </span>
            {stop.shortName}
          </span>
          <button
            type="button"
            onClick={nextStop}
            disabled={atEnd}
            className="inline-flex items-center gap-1 py-1 pl-3 disabled:opacity-30 cursor-pointer"
          >
            <span>Next</span>
            <ArrowRightIcon />
          </button>
        </div>

        {/* Desktop & mobile continuous radio frequency rail */}
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={prevStop}
            disabled={atStart}
            aria-label="Previous station"
            className="hidden sm:inline-flex items-center gap-1.5 type-label text-fog hover:text-bone disabled:opacity-30 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <span className="hidden lg:inline type-telemetry text-fog/75 shrink-0" aria-hidden="true">
            88
          </span>

          <div className="relative flex-1 pt-2 pb-1">
            {/* Base hairline scale */}
            <div className="relative h-4 border-b border-bone/25">
              {TICKS.map((mhz) => {
                const pct = dialPercent(mhz);
                const major = mhz % 4 === 0;
                return (
                  <span
                    key={mhz}
                    aria-hidden="true"
                    className={`absolute bottom-0 w-px ${major ? 'h-3 bg-bone/42' : 'h-1.5 bg-bone/18'}`}
                    style={{ left: `${pct}%` }}
                  />
                );
              })}

              {STOPS.map((item, idx) => {
                const pct = dialPercent(item.freq);
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStopIndex(idx)}
                    aria-label={`Tune to ${item.freq.toFixed(1)} MHz — ${item.title}`}
                    aria-current={active ? 'step' : undefined}
                    className="group absolute bottom-0 -translate-x-1/2 h-6 w-7 flex items-end justify-center cursor-pointer"
                    style={{ left: `${pct}%` }}
                  >
                    <span
                      className={`w-[5px] h-[5px] rounded-full mb-[5px] transition-transform ${
                        active ? 'scale-125' : 'bg-bone/42 group-hover:bg-bone/90 group-hover:scale-110'
                      }`}
                      style={active ? { backgroundColor: item.palette.accent } : undefined}
                    />
                  </button>
                );
              })}

              {/* Smooth-gliding analog tuner needle with precision crown */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[-3px] -translate-x-1/2 w-[2px] h-[22px] transition-[left,background-color] duration-500 ease-out"
                style={{
                  left: `${needleLeft}%`,
                  backgroundColor: stop.palette.accent,
                  boxShadow: `0 0 8px ${stop.palette.accent}`,
                }}
              />
            </div>

            {/* Station labels (>= 12px floor & WCAG AA contrast) */}
            <div className="hidden md:block relative h-5 mt-1.5">
              {STOPS.map((item, idx) => {
                const pct = dialPercent(item.freq);
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStopIndex(idx)}
                    className={`absolute top-0 -translate-x-1/2 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      active ? 'text-bone font-medium' : 'text-fog hover:text-bone'
                    }`}
                    style={{ left: `${pct}%` }}
                  >
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="hidden lg:inline type-telemetry text-fog/75 shrink-0" aria-hidden="true">
            108
          </span>

          <button
            type="button"
            onClick={nextStop}
            disabled={atEnd}
            aria-label="Next station"
            className="hidden sm:inline-flex items-center gap-1.5 type-label text-fog hover:text-bone disabled:opacity-30 transition-colors cursor-pointer shrink-0"
          >
            <span>Next</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
