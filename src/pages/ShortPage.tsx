import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BridgeMark } from '../components/BridgeMark';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, SoundWaveIcon } from '../components/Icons';
import { IDENTITY, PROJECTS, STOPS, VOICE_CLASSES } from '../data/portfolio';
import { useObservatoryStore } from '../store/observatoryStore';
import { soundEngine } from '../audio/soundEngine';

interface ShortPageProps {
  webglFallback?: boolean;
}

function hostFromUrl(url?: string): string {
  if (!url) return '';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

/**
 * /short — The Architectural Monograph edition.
 * Archival cool paper (#E7E9E6) with tactile cotton fiber grain, sculptural
 * Melodrama + Zodiak Italic + Cabinet Grotesk + Azeret Mono typography,
 * exhibition plate colophons, and a full-bleed Two-Horizon Nocturnal Interlude
 * echoing the 3D Signal Observatory.
 */
export const ShortPage: React.FC<ShortPageProps> = ({ webglFallback = false }) => {
  const [copied, setCopied] = useState(false);
  const activeIndex = useObservatoryStore((s) => s.activeIndex);
  const audioEnabled = useObservatoryStore((s) => s.audioEnabled);
  const volume = useObservatoryStore((s) => s.volume);
  const setAudioEnabled = useObservatoryStore((s) => s.setAudioEnabled);

  const handleToggleAudio = async () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    await soundEngine.setEnabled(next, STOPS[activeIndex] ?? STOPS[0], volume);
  };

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
    <div className="paper-surface paper-grain min-h-screen bg-paper text-ink">
      {webglFallback && (
        <div className="bg-night text-bone type-label px-5 py-2.5 text-center">
          3D WebGL is unavailable in this session — displaying the complete short edition.
        </div>
      )}

      {/* Quiet sticky archival header */}
      <header className="sticky top-0 z-30 bg-paper/92 backdrop-blur-md border-b border-rule no-print">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <Link to="/short" className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
            <BridgeMark theme="light" accentColor="#854D0E" glowColor="#485159" width={40} animated />
            <span className="type-label text-ink">
              {IDENTITY.displayName}
            </span>
          </Link>

          <nav
            aria-label="Page sections"
            className="hidden md:flex items-center gap-7 type-label text-graphite whitespace-nowrap"
          >
            <a href="#work" className="hover:text-ink transition-colors">Work</a>
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-5 type-label whitespace-nowrap shrink-0">
            <button
              type="button"
              onClick={handleToggleAudio}
              aria-pressed={audioEnabled}
              aria-label={audioEnabled ? 'Mute soundscape' : 'Play atmospheric soundscape'}
              className="inline-flex items-center gap-1.5 text-graphite hover:text-ink transition-colors cursor-pointer"
            >
              {audioEnabled ? (
                <span className="inline-flex items-end gap-[2px] h-2.5" aria-hidden="true">
                  <span className="w-[2px] h-full bg-sodium-deep eq-1 origin-bottom" />
                  <span className="w-[2px] h-full bg-ink eq-2 origin-bottom" />
                  <span className="w-[2px] h-full bg-sodium-deep eq-3 origin-bottom" />
                </span>
              ) : (
                <SoundWaveIcon className="w-3.5 h-3.5 text-sodium-deep" />
              )}
              <span>{audioEnabled ? 'Mute' : 'Sound'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline text-graphite hover:text-ink transition-colors cursor-pointer"
            >
              Print
            </button>
            {!webglFallback && (
              <Link
                to="/"
                className="editorial-action text-ink hover:text-sodium-deep transition-colors"
              >
                <span>Open 3D studio</span>
                <ArrowRightIcon />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Opening thesis & Selected Work on archival cool paper */}
      <main>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 space-y-20">
          {/* Sculptural two-voice opening thesis — heading leads directly */}
          <section className="space-y-8">
            <div className="max-w-4xl space-y-6">
              <h1 className="type-display text-ink">
                Connecting commercial understanding,{' '}
                <span className="text-sodium-deep">human behaviour</span>, technology and{' '}
                <span className="text-sodium-deep">creative expression</span>.
              </h1>

              <p className="type-lead text-ink/88 max-w-[48ch]">
                {IDENTITY.intro}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-7 gap-y-3 type-label">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="editorial-action text-ink hover:text-sodium-deep transition-colors cursor-pointer"
                >
                  {copied && <CheckIcon className="w-3.5 h-3.5 text-sodium-deep" />}
                  <span>{copied ? 'Copied email' : IDENTITY.contact.email}</span>
                </button>
                <a
                  href={IDENTITY.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-graphite hover:text-ink transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={IDENTITY.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-graphite hover:text-ink transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
                {!webglFallback && (
                  <Link
                    to="/"
                    className="group inline-flex items-center gap-1.5 text-sodium-deep hover:text-ink transition-colors"
                  >
                    <span>Explore the 3D observatory</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            </div>

            {/* Architectural Exhibition Colophon Rail — zero cards, pure hairline index */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-ink/20 py-5">
              <div>
                <dt className="type-telemetry text-sodium-deep">25.97°S — 48.38°N</dt>
                <dd className="type-label text-ink mt-1">{IDENTITY.bridge}</dd>
              </div>
              <div className="sm:border-l sm:border-rule sm:pl-6">
                <dt className="text-xs font-medium text-graphite">Practice</dt>
                <dd className="type-label text-ink mt-1">{IDENTITY.role}</dd>
              </div>
              <div className="sm:border-l sm:border-rule sm:pl-6">
                <dt className="text-xs font-medium text-graphite">Pathways</dt>
                <dd className="type-label text-ink mt-1">Roles, ventures &amp; select studio builds</dd>
              </div>
            </dl>
          </section>

          {/* Selected work with real live captures & archival exhibition plate bars */}
          <section id="work" className="space-y-14">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/20 pb-3.5">
              <h2 className="type-headline text-ink">
                Selected work
              </h2>
              <span className="type-telemetry text-graphite">
                93.4 — 104.6 MHz · 05 plates
              </span>
            </div>

            <div className="divide-y divide-rule">
              {PROJECTS.map((project, index) => {
                const plateNum = `PL. ${String(index + 1).padStart(2, '0')}`;
                const voice = VOICE_CLASSES[project.voice];
                return (
                  <article
                    key={project.id}
                    className="py-12 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                  >
                    {/* Left title, telemetry, bespoke voice quote & links — heading leads directly */}
                    <div className="lg:col-span-4 space-y-3.5">
                      <h3 className={`type-headline ${voice.title} text-ink`}>
                        {project.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 type-label text-graphite">
                        <span className="type-telemetry text-sodium-deep">
                          {plateNum} · {project.freq.toFixed(1)} MHz
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.kind}</span>
                      </div>
                      <p className={`${voice.quote} text-ink/84 pt-1`}>
                        “{project.quote}”
                      </p>

                      <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 type-label">
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-action text-ink hover:text-sodium-deep transition-colors"
                          >
                            <span>{project.urlLabel ?? 'Visit site'}</span>
                            <ArrowUpRightIcon />
                          </a>
                        )}
                        {!webglFallback && (
                          <Link
                            to={`/#${project.id}`}
                            className="inline-flex items-center gap-1 text-graphite hover:text-ink transition-colors no-print"
                          >
                            <span>View in 3D</span>
                            <ArrowRightIcon />
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Right real screenshot + exhibition plate colophon + editorial breakdown */}
                    <div className="lg:col-span-8 space-y-6">
                      {project.capture && (
                        <figure className="overflow-hidden border border-ink/20 bg-white">
                          <img
                            src={project.capture.src}
                            alt={project.capture.alt}
                            className="w-full h-auto block"
                            loading="lazy"
                          />
                          <figcaption className="flex items-center justify-between gap-3 px-4 py-2 border-t border-rule bg-paper/75 type-telemetry text-graphite">
                            <span>{plateNum} · Live capture</span>
                            {project.url && (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-ink hover:text-sodium-deep transition-colors"
                              >
                                <span>{hostFromUrl(project.url)}</span>
                                <ArrowUpRightIcon className="w-3 h-3" />
                              </a>
                            )}
                          </figcaption>
                        </figure>
                      )}

                      <p className="type-body text-ink/90 max-w-[50ch]">
                        {project.summary}
                      </p>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-5 border-t border-rule/80">
                        <div>
                          <dt className="type-label text-graphite mb-1.5">
                            Problem
                          </dt>
                          <dd className="type-body text-ink/86">
                            {project.problem}
                          </dd>
                        </div>
                        <div>
                          <dt className="type-label text-graphite mb-1.5">
                            Approach
                          </dt>
                          <dd className="type-body text-ink/86">
                            {project.approach}
                          </dd>
                        </div>
                        <div>
                          <dt className="type-label text-graphite mb-1.5">
                            Role
                          </dt>
                          <dd className="type-body text-ink/86">
                            {project.role}
                          </dd>
                        </div>
                        <div>
                          <dt className="type-label text-graphite mb-1.5">
                            What it shows
                          </dt>
                          <dd className="type-body text-ink/86">
                            {project.shows}
                          </dd>
                        </div>
                      </dl>

                      {/* Studio client builds with real captures */}
                      {project.studioItems && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-rule/80">
                          {project.studioItems.map((sub) => (
                            <div key={sub.id} className="space-y-3">
                              {sub.capture ? (
                                <div className="aspect-[4/5] overflow-hidden border border-ink/20 bg-night">
                                  <img
                                    src={sub.capture.src}
                                    alt={sub.capture.alt}
                                    className="w-full h-full object-cover object-top block"
                                    loading="lazy"
                                  />
                                </div>
                              ) : (
                                <div className="aspect-[4/5] border border-dashed border-ink/30 flex items-center justify-center p-4 text-center type-label text-graphite">
                                  Meraki Photography — link pending
                                </div>
                              )}
                              <div>
                                <h4 className={`type-subhead ${VOICE_CLASSES[sub.voice].title} text-ink`}>
                                  {sub.name}
                                </h4>
                                <p className="type-label text-graphite mt-0.5">{sub.client}</p>
                              </div>
                              <p className="type-body text-ink/84">
                                {sub.summary}
                              </p>
                              {sub.url && (
                                <a
                                  href={sub.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="editorial-action type-label text-ink hover:text-sodium-deep"
                                >
                                  <span>Visit</span>
                                  <ArrowUpRightIcon />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        {/* Full-bleed Two-Horizon Nocturnal Interlude — echoes the 3D gallery directly inside /short */}
        <section id="about" className="nocturnal-band bg-night text-bone border-y border-bone/12 py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="type-headline text-bone">
                  {IDENTITY.origin.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5 type-telemetry text-fog">
                  <span className="text-sodium">90.8 MHz</span>
                  <span aria-hidden="true">·</span>
                  <span>25.97°S ↔ 48.38°N</span>
                </div>
                <div className="space-y-4 type-body tracking-[0.008em] text-bone/88 pt-2 max-w-[50ch]">
                  {IDENTITY.origin.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 lg:pt-2">
                {IDENTITY.origin.disciplines.map((d) => (
                  <div key={d.group} className="border-t border-bone/16 pt-3.5">
                    <h3 className="type-label text-sodium mb-2">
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

            <div className="pt-10 border-t border-bone/14">
              <h3 className="type-headline text-bone mb-7">
                Experience &amp; perspective
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
                {IDENTITY.experience.map((exp) => (
                  <div key={exp.org} className="border-t border-bone/16 pt-4">
                    <dt className="type-subhead text-bone">{exp.org}</dt>
                    <dd className="type-label text-sodium mt-1">{exp.role}</dd>
                    <dd className="type-body tracking-[0.008em] text-bone/82 mt-2">{exp.context}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact — returns cleanly to archival cool paper */}
        <section id="contact" className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 flex flex-col sm:flex-row sm:items-baseline justify-between gap-6">
          <div>
            <h2 className="type-headline text-ink">
              Start a conversation
            </h2>
            <p className="type-body text-graphite mt-2">
              Open to roles, collaborations, ventures and select client builds.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 type-label">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="editorial-action text-ink hover:text-sodium-deep transition-colors cursor-pointer"
            >
              {copied && <CheckIcon className="w-3.5 h-3.5 text-sodium-deep" />}
              <span>{copied ? 'Copied email' : IDENTITY.contact.email}</span>
            </button>
            <a
              href={IDENTITY.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-graphite hover:text-ink transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon />
            </a>
            <a
              href={IDENTITY.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-graphite hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-5 sm:px-8 py-8 border-t border-rule space-y-3 type-label text-graphite">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-ink">{IDENTITY.fullName}</span>
          <span className="type-telemetry">
            25.97°S Maputo — 48.38°N Thunder Bay
          </span>
        </div>
        <p className="text-xs leading-[1.6] text-graphite max-w-[52ch]">
          Gallery photography via Openverse, Wikimedia Commons (CC BY / CC BY-SA / CC0) and NASA: Inhambane Mozambique Sunset (rpriel), Katembe Bridge (Robel G. Fucadu), Wood Turner&apos;s Workshop (Indigo Skies Photography), Elgin Talkies 35mm Projection Booth (lecercle), Maputo Bay ISS Satellite (NASA), Into the Light (@Tuncay), Northern Lights Lake (Rawpixel).
        </p>
        <p className="text-xs leading-[1.6] text-graphite max-w-[52ch]">
          Observatory soundscape via Openverse, Jamendo, Freesound &amp; Wikimedia Commons (CC0 / CC BY / CC BY-SA): I Just Need to Close My Eyes (Alittlebitdrunkguy), Alternative Path (Donato Cafarelli), Overdriven Melancholic Guitar (Monplaisir), Shimmery Guitar Atmosphere (MichiJung), Reverb Guitar Atmosphere F Minor (deadrobotmusic), Pretty Soft (Bielebny).
        </p>
      </footer>
    </div>
  );
};
