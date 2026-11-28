import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IDENTITY, STOPS, VOICE_CLASSES, getProject } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from './Icons';

/**
 * Unboxed exhibition wall-caption overlay resting in the lower-left negative space.
 * Sculptural Melodrama display title leads directly (zero eyebrows above headings),
 * Azeret Mono frequency & plate index anchor beneath, a thin station-accent rule
 * introduces Zodiak italic voice and Cabinet Grotesk prose.
 */
export const StoryCard: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const menuOpen = useObservatoryStore((s) => s.menuOpen);
  const notesOpen = useObservatoryStore((s) => s.notesOpen);
  const afterlightLive = useObservatoryStore((s) => s.afterlightLive);

  const nextStop = useObservatoryStore((s) => s.nextStop);
  const setNotesOpen = useObservatoryStore((s) => s.setNotesOpen);
  const toggleAfterlight = useObservatoryStore((s) => s.toggleAfterlight);

  const [copied, setCopied] = useState(false);

  if (menuOpen || notesOpen) return null;

  const stop = STOPS[activeIndex];
  const project = getProject(stop.projectId);
  const voice = VOICE_CLASSES[stop.voice];
  const titleScale = voice.stageSize === 'headline' ? 'type-headline' : 'type-stage';
  const stationNum = `${String(activeIndex + 1).padStart(2, '0')} / ${String(STOPS.length).padStart(2, '0')}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${IDENTITY.contact.email}`;
    }
  };

  return (
    <>
      {/* Soft left + bottom atmospheric scrim so typography rests on calm negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(11,15,20,0.90) 0%, rgba(11,15,20,0.36) 34%, rgba(11,15,20,0) 64%), linear-gradient(to right, rgba(11,15,20,0.78) 0%, rgba(11,15,20,0.30) 30%, rgba(11,15,20,0) 56%)',
        }}
      />

      <section
        key={stop.id}
        aria-label={stop.title}
        className="fixed left-5 right-5 sm:left-8 sm:right-auto bottom-20 sm:bottom-24 z-20 max-w-[430px] pointer-events-auto rise-in"
      >
        {/* Direct-lead niche-authentic exhibition heading */}
        <h1 className={`${titleScale} ${voice.title} text-bone text-lift`}>
          {stop.title}
        </h1>

        {/* Grounded broadcast frequency, station number & geographic coordinates below title */}
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-lift">
          <span className="type-telemetry" style={{ color: stop.palette.accent }}>
            {stop.freq.toFixed(1)} MHz
          </span>
          <span className="text-fog/50" aria-hidden="true">·</span>
          <span className="type-telemetry text-fog">{stationNum}</span>
          <span className="text-fog/50" aria-hidden="true">·</span>
          <span className="type-telemetry text-fog">{stop.coords}</span>
        </div>

        {/* Fine station-colored architectural rule separating signage from voice */}
        <div
          aria-hidden="true"
          className="mt-3.5 h-px w-12 opacity-80"
          style={{ backgroundColor: stop.palette.accent }}
        />

        {/* Project-authentic pull-quote voice */}
        <p className={`${voice.quote} text-bone/92 mt-3.5 text-lift`}>
          {stop.quote}
        </p>

        {/* Readable Cabinet Grotesk prose compensated for light-on-dark contrast */}
        <p className="type-body tracking-[0.008em] text-bone/86 mt-2.5 text-lift max-w-[42ch]">
          {stop.summary}
        </p>

        {/* Turntable playback state control on AFTERLIGHT */}
        {stop.id === 'afterlight' && (
          <div className="mt-4 flex items-center gap-3 type-label text-fog">
            <span>Turntable</span>
            <button
              type="button"
              onClick={toggleAfterlight}
              className="editorial-action text-bone hover:text-sodium transition-colors cursor-pointer"
            >
              {afterlightLive ? 'Spinning' : 'Paused'}
            </button>
          </div>
        )}

        {/* Restrained, tactile exhibition action row */}
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 type-label">
          {stop.id === 'intro' && (
            <>
              <button
                type="button"
                onClick={nextStop}
                className="editorial-action group text-bone hover:text-sodium transition-colors cursor-pointer"
              >
                <span>Start walkthrough</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
              <Link
                to="/short"
                className="text-fog hover:text-bone transition-colors"
              >
                Read /short
              </Link>
              <span className="hidden sm:inline text-xs text-fog/80">
                Keys 1–8 or scroll
              </span>
            </>
          )}

          {stop.hasNotes && (
            <button
              type="button"
              onClick={() => setNotesOpen(true)}
              className="editorial-action text-bone hover:text-sodium transition-colors cursor-pointer"
              style={{ borderColor: stop.palette.accent }}
            >
              Read notes
            </button>
          )}

          {project?.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-fog hover:text-bone transition-colors"
            >
              <span>{project.urlLabel ?? 'Visit live'}</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}

          {stop.id === 'contact' && (
            <>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="editorial-action text-bone hover:text-sodium transition-colors cursor-pointer"
              >
                {copied && <CheckIcon className="w-3.5 h-3.5 text-sodium" />}
                <span>{copied ? 'Copied email' : IDENTITY.contact.email}</span>
              </button>
              <a
                href={IDENTITY.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fog hover:text-bone transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={IDENTITY.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fog hover:text-bone transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
              <Link
                to="/short"
                className="text-fog hover:text-bone transition-colors"
              >
                /short
              </Link>
            </>
          )}
        </div>
      </section>
    </>
  );
};
