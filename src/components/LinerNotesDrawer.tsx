import React, { useEffect } from 'react';
import { IDENTITY, PROJECTS, STOPS, VOICE_CLASSES, getProject } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { ArrowUpRightIcon, CloseIcon } from './Icons';

function hostFromUrl(url?: string): string {
  if (!url) return '';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

/**
 * Monograph / Liner Notes slide-over drawer.
 * Melodrama headings, Zodiak optical italics, Cabinet Grotesk prose,
 * and Azeret Mono archival plate indices.
 */
export const LinerNotesDrawer: React.FC = () => {
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const notesOpen = useObservatoryStore((s) => s.notesOpen);
  const setNotesOpen = useObservatoryStore((s) => s.setNotesOpen);

  useEffect(() => {
    if (!notesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotesOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notesOpen, setNotesOpen]);

  if (!notesOpen) return null;

  const stop = STOPS[activeIndex];
  const project = getProject(stop.projectId);
  const voice = VOICE_CLASSES[stop.voice];
  const projectPlate = project
    ? `PL. ${String(PROJECTS.findIndex((p) => p.id === project.id) + 1).padStart(2, '0')}`
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${stop.title} notes`}
      className="fixed inset-0 z-40 flex justify-end bg-night/74 backdrop-blur-[2px]"
      onClick={() => setNotesOpen(false)}
    >
      <aside
        className="w-full max-w-xl h-full bg-night border-l border-bone/12 text-bone overflow-y-auto px-6 sm:px-10 py-7 sm:py-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar — direct-lead Melodrama heading with telemetry anchored underneath */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-bone/12">
          <div>
            <h2 className={`type-headline ${voice.title} text-bone`}>
              {stop.title}
            </h2>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 type-label text-fog">
              <span className="type-telemetry" style={{ color: stop.palette.accent }}>
                {stop.freq.toFixed(1)} MHz
              </span>
              <span aria-hidden="true">·</span>
              <span>{stop.eyebrow}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setNotesOpen(false)}
            className="inline-flex items-center gap-1.5 type-label text-fog hover:text-bone transition-colors cursor-pointer pt-1.5 shrink-0"
          >
            <span>Close</span>
            <CloseIcon />
          </button>
        </div>

        {/* Project monograph */}
        {project && (
          <div className="mt-7 space-y-7">
            {project.capture && (
              <figure className="border border-bone/15 bg-slate">
                <div className="overflow-hidden">
                  <img
                    src={project.capture.src}
                    alt={project.capture.alt}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-t border-bone/12 bg-night/90 type-telemetry text-fog">
                  <span>
                    {projectPlate} · {project.freq.toFixed(1)} MHz
                  </span>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-bone hover:text-sodium transition-colors"
                    >
                      <span>{hostFromUrl(project.url)}</span>
                      <ArrowUpRightIcon className="w-3 h-3" />
                    </a>
                  )}
                </figcaption>
              </figure>
            )}

            <p className={`${voice.quote} text-bone/92`}>
              “{project.quote}”
            </p>

            <dl className="divide-y divide-bone/10 border-t border-bone/10">
              <div className="py-5">
                <dt className="type-label text-fog mb-2">
                  The problem
                </dt>
                <dd className="type-body tracking-[0.008em] text-bone/88">
                  {project.problem}
                </dd>
              </div>
              <div className="py-5">
                <dt className="type-label text-fog mb-2">
                  The approach
                </dt>
                <dd className="type-body tracking-[0.008em] text-bone/88">
                  {project.approach}
                </dd>
              </div>
              <div className="py-5">
                <dt className="type-label text-fog mb-2">
                  My role
                </dt>
                <dd className="type-body tracking-[0.008em] text-bone/88">
                  {project.role}
                </dd>
              </div>
              <div className="py-5">
                <dt className="type-label text-fog mb-2">
                  What it shows
                </dt>
                <dd className="type-body tracking-[0.008em] text-bone/88">
                  {project.shows}
                </dd>
              </div>
            </dl>

            {/* Studio work items with real live captures */}
            {project.studioItems && (
              <div className="space-y-8 pt-4 border-t border-bone/12">
                {project.studioItems.map((item) => (
                  <article key={item.id} className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className={`type-subhead ${VOICE_CLASSES[item.voice].title} text-bone`}>
                          {item.name}
                        </h3>
                        <p className="type-label text-fog mt-0.5">{item.client}</p>
                      </div>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-action type-label text-bone hover:text-sodium shrink-0"
                        >
                          <span>Visit</span>
                          <ArrowUpRightIcon />
                        </a>
                      ) : (
                        <span className="text-xs text-fog shrink-0">Link pending</span>
                      )}
                    </div>
                    {item.capture && (
                      <div className="overflow-hidden border border-bone/15 bg-slate max-h-72">
                        <img
                          src={item.capture.src}
                          alt={item.capture.alt}
                          className="w-full h-full object-cover object-top block"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <p className="type-body tracking-[0.008em] text-bone/84">
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {project.url && (
              <div className="pt-5 border-t border-bone/12">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-action type-label text-bone hover:text-sodium transition-colors"
                >
                  <span>{project.urlLabel ?? 'Open live deployment'}</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Origin narrative & real cross-industry experience */}
        {stop.id === 'origin' && (
          <div className="mt-7 space-y-7">
            <div className="space-y-4 type-body tracking-[0.008em] text-bone/88">
              {IDENTITY.origin.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-bone/12 space-y-4">
              <h3 className="type-subhead text-bone">
                Experience across industries
              </h3>
              <dl className="divide-y divide-bone/10">
                {IDENTITY.experience.map((exp) => (
                  <div key={exp.org} className="py-3.5">
                    <dt className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="type-body font-medium text-bone">{exp.org}</span>
                      <span className="type-label text-sodium">{exp.role}</span>
                    </dt>
                    <dd className="type-body text-bone/82 mt-1">{exp.context}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-bone/12">
              {IDENTITY.origin.disciplines.map((d) => (
                <div key={d.group}>
                  <h3 className="type-label text-sodium mb-2.5">
                    {d.group}
                  </h3>
                  <ul className="space-y-1.5 type-body text-bone/84">
                    {d.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
