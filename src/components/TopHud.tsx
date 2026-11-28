import React from 'react';
import { Link } from 'react-router-dom';
import { BridgeMark } from './BridgeMark';
import { ArrowUpRightIcon, CloseIcon, SoundWaveIcon } from './Icons';
import { IDENTITY, STOPS, VOICE_CLASSES } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { soundEngine } from '../audio/soundEngine';

export const TopHud: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const menuOpen = useObservatoryStore((s) => s.menuOpen);
  const audioEnabled = useObservatoryStore((s) => s.audioEnabled);
  const volume = useObservatoryStore((s) => s.volume);
  const reducedMotion = useObservatoryStore((s) => s.reducedMotion);
  const setStopIndex = useObservatoryStore((s) => s.setStopIndex);
  const setMenuOpen = useObservatoryStore((s) => s.setMenuOpen);
  const setAudioEnabled = useObservatoryStore((s) => s.setAudioEnabled);
  const setVolume = useObservatoryStore((s) => s.setVolume);
  const setReducedMotion = useObservatoryStore((s) => s.setReducedMotion);

  const stop = STOPS[activeIndex];

  const handleToggleAudio = async () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    await soundEngine.setEnabled(next, stop, volume);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    setVolume(next);
    soundEngine.setVolume(next);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-30 pointer-events-none px-5 sm:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setStopIndex(0)}
            aria-label="Return to Mailles Machiana intro"
            className="pointer-events-auto inline-flex items-center gap-3 text-left text-bone hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <BridgeMark
              accentColor={stop.palette.accent}
              glowColor={stop.palette.glow}
              theme="dark"
              animated={!reducedMotion}
              width={42}
            />
            <span className="hidden sm:inline type-label tracking-[-0.01em] text-lift">
              {IDENTITY.displayName}
            </span>
          </button>

          {/* Center live broadcast horizon telemetry tying Top HUD to the analog dial */}
          {!menuOpen && (
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center gap-2.5 type-telemetry text-fog text-lift whitespace-nowrap"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${reducedMotion ? '' : 'carrier-dot'}`}
                style={{ backgroundColor: stop.palette.accent }}
              />
              <span style={{ color: stop.palette.accent }}>{stop.freq.toFixed(1)} MHz</span>
              <span className="text-fog/50">·</span>
              <span>{stop.coords}</span>
              {audioEnabled && (
                <>
                  <span className="text-fog/50">·</span>
                  <span
                    className="text-bone/85 font-body max-w-[240px] truncate"
                    title={`${stop.audio.trackTitle} — ${stop.audio.artist}`}
                  >
                    {stop.audio.trackTitle}
                  </span>
                </>
              )}
            </div>
          )}

          <nav
            aria-label="Observatory controls"
            className="pointer-events-auto flex items-center gap-4 sm:gap-6 type-label text-bone/85 text-lift whitespace-nowrap shrink-0"
          >
            <div className="inline-flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-pressed={audioEnabled}
                aria-label={audioEnabled ? 'Mute soundscape' : 'Play atmospheric soundscape'}
                className="inline-flex items-center gap-1.5 hover:text-bone transition-colors cursor-pointer"
              >
                {audioEnabled ? (
                  <span className="inline-flex items-end gap-[2px] h-2.5 mr-0.5" aria-hidden="true">
                    <span className="w-[2px] h-full bg-sodium eq-1 origin-bottom" />
                    <span className="w-[2px] h-full bg-bone eq-2 origin-bottom" />
                    <span className="w-[2px] h-full bg-sodium eq-3 origin-bottom" />
                  </span>
                ) : (
                  <SoundWaveIcon className="w-3.5 h-3.5 text-sodium" />
                )}
                <span>{audioEnabled ? 'Mute' : 'Sound'}</span>
              </button>

              {audioEnabled && (
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Soundscape volume"
                  className="hidden sm:block w-14 accent-[#E8A54B] cursor-pointer"
                />
              )}
            </div>

            <button
              type="button"
              onClick={() => setReducedMotion(!reducedMotion)}
              aria-pressed={reducedMotion}
              className="hidden md:inline text-fog hover:text-bone transition-colors cursor-pointer"
            >
              {reducedMotion ? 'Motion off' : 'Calm'}
            </button>

            <span className="hidden md:inline-block w-px h-3.5 bg-bone/20" aria-hidden="true" />

            <Link
              to="/short"
              className="text-bone border-b border-bone/40 hover:border-sodium pb-0.5 transition-colors"
            >
              Short edition
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="observatory-index"
              className="inline-flex items-center gap-1.5 text-bone hover:text-sodium transition-colors cursor-pointer"
            >
              <span>{menuOpen ? 'Close' : 'Index'}</span>
              {menuOpen && <CloseIcon className="w-3.5 h-3.5" />}
            </button>
          </nav>
        </div>
      </header>

      {menuOpen && (
        <div
          id="observatory-index"
          role="dialog"
          aria-modal="true"
          aria-label="Observatory station index"
          className="fixed inset-0 z-20 bg-night/96 backdrop-blur-md overflow-y-auto px-5 sm:px-8 pt-24 pb-12"
          onClick={() => setMenuOpen(false)}
        >
          <div className="max-w-2xl mx-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-baseline justify-between border-b border-bone/15 pb-3.5 mb-2 type-label text-fog">
              <span>
                Stations · <span className="type-telemetry text-sodium">88 — 108 MHz</span>
              </span>
              <span>{IDENTITY.shortBridge}</span>
            </div>

            <ol className="divide-y divide-bone/10">
              {STOPS.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setStopIndex(idx)}
                      className="w-full py-4 flex items-baseline justify-between gap-4 text-left group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span
                          className="type-telemetry w-14 shrink-0 transition-colors"
                          style={{ color: active ? item.palette.accent : '#9CA8B2' }}
                        >
                          {item.freq.toFixed(1)}
                        </span>
                        <span
                          className={`type-subhead ${VOICE_CLASSES[item.voice].title} transition-colors truncate ${
                            active ? 'text-bone' : 'text-bone/78 group-hover:text-bone'
                          }`}
                        >
                          {item.title}
                        </span>
                      </span>
                      <span className="type-label text-fog shrink-0 hidden sm:inline">
                        {item.eyebrow}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 pt-5 border-t border-bone/15 flex flex-wrap items-center justify-between gap-4 type-label text-fog">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={`mailto:${IDENTITY.contact.email}`}
                  className="text-bone/90 hover:text-sodium transition-colors"
                >
                  {IDENTITY.contact.email}
                </a>
                <a
                  href={IDENTITY.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-bone/90 hover:text-sodium transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={IDENTITY.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-bone/90 hover:text-sodium transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
              <Link
                to="/short"
                onClick={() => setMenuOpen(false)}
                className="editorial-action text-bone hover:text-sodium transition-colors"
              >
                <span>Open short edition</span>
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
