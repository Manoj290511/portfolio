import React, { useEffect, useMemo, useState } from 'react';
import { DEMOS, DemoItem, FrameworkFilter } from './data/demos';
import { PROFILE } from './data/profile';
import { RetroProjectCard } from './components/RetroProjectCard';
import { RetroCardArtwork } from './components/RetroCardArtwork';
import { PreviewModal } from './components/PreviewModal';

const FEATURED_REEL = [
  DEMOS[1], // Angular Glassmorphic OTP
  DEMOS[0], // React Split Auth
  DEMOS[4], // Angular Morphing CTA & Toasts
  DEMOS[5], // JS Magnetic & 3D Tilt
];

export const App: React.FC = () => {
  const [selectedDemo, setSelectedDemo] = useState<DemoItem | null>(null);
  const [filter, setFilter] = useState<FrameworkFilter>('all');
  const [reelIndex, setReelIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [introBeat, setIntroBeat] = useState<'hi' | 'im' | 'name'>('hi');
  const [introKey, setIntroKey] = useState(0);

  // Movie-style sequential title intro: HI -> I'M -> MANOJKUMAR (stays fixed)
  useEffect(() => {
    setIntroBeat('hi');
    const t1 = window.setTimeout(() => setIntroBeat('im'), 950);
    const t2 = window.setTimeout(() => setIntroBeat('name'), 1900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [introKey]);

  // Support ?demo=<id> deep linking for LinkedIn posts
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const demoId = params.get('demo');
    if (demoId) {
      const match = DEMOS.find((item) => item.id === demoId);
      if (match) {
        setSelectedDemo(match);
      }
    }
  }, []);

  const openDemo = (demo: DemoItem) => {
    setSelectedDemo(demo);
    const url = new URL(window.location.href);
    url.searchParams.set('demo', demo.id);
    window.history.replaceState({}, '', url.toString());
  };

  const closeDemo = () => {
    setSelectedDemo(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('demo');
    window.history.replaceState({}, '', url.toString());
  };

  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  // Core Projects (React & Angular 6-card showcase)
  const mainProjects = useMemo(() => {
    const core = DEMOS.filter((d) => d.framework !== 'vanilla');
    if (filter === 'all') return core;
    return DEMOS.filter((d) => d.framework === filter);
  }, [filter]);

  // "Just for Fun" section (JavaScript / TypeScript + CSS experiments)
  const funExperiments = useMemo(() => {
    return DEMOS.filter((d) => d.framework === 'vanilla');
  }, []);

  const activeReelDemo = FEATURED_REEL[reelIndex];

  return (
    <div className="lars-site">
      {/* Subtle retro dot-matrix backdrop + Glitching Spider-Verse Logo */}
      <div className="dot-matrix-bg" aria-hidden="true" />
      <div className="bg-spider-stage" aria-hidden="true">
        <div className="bg-spider-glitch">
          <img src="/spider-logo.png" alt="" className="spider-img base" />
          <img src="/spider-logo.png" alt="" className="spider-img slice-a" />
          <img src="/spider-logo.png" alt="" className="spider-img slice-b" />
        </div>
      </div>

      {/* Top Navigation */}
      <header className="lars-header">
        <a href="#top" className="lars-logo" aria-label={PROFILE.displayName}>
          <span className="dot-cluster-mini" aria-hidden="true">
            <i /><i /><i /><i /><i /><i />
          </span>
          <span className="logo-outline-text">{PROFILE.brandText}</span>
        </a>

        <nav className={`lars-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="lars-nav-links">
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>
              about
            </a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>
              projects
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.15v3.19c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
              </svg>
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-link">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9z" />
              </svg>
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="icon-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.6 7h14.8L12 12.2zm0 2.3L4 8.8V17h16V8.8l-8 5.7z" />
              </svg>
            </a>
          </div>
          {/* Signature Spider-Verse gradient wavy underline under nav */}
          <svg className="nav-wave-line" viewBox="0 0 260 12" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="navWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff1e42" />
                <stop offset="55%" stopColor="#ff4d6d" />
                <stop offset="100%" stopColor="#00e5ff" />
              </linearGradient>
            </defs>
            <path
              d="M0 6 Q 22 1, 44 6 T 88 6 T 132 6 T 176 6 T 220 6 T 260 6"
              fill="none"
              stroke="url(#navWaveGrad)"
              strokeWidth="2.2"
            />
          </svg>
        </nav>

        <button
          type="button"
          className="mobile-wave-burger"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="hero-section">
          {/* Subtle geometric Spider-Verse corner webs */}
          <svg className="corner-web web-tl" viewBox="0 0 260 260" aria-hidden="true">
            <defs>
              <linearGradient id="webGradTL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff1e42" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#webGradTL)" strokeWidth="1.2">
              <line x1="0" y1="0" x2="250" y2="55" />
              <line x1="0" y1="0" x2="215" y2="135" />
              <line x1="0" y1="0" x2="145" y2="215" />
              <line x1="0" y1="0" x2="55" y2="250" />
              <path d="M72 16 Q60 44 42 62 Q24 72 16 72" />
              <path d="M132 29 Q110 80 76 112 Q44 130 29 132" />
              <path d="M196 43 Q162 118 112 165 Q66 192 43 196" />
            </g>
          </svg>

          <svg className="corner-web web-br" viewBox="0 0 260 260" aria-hidden="true">
            <defs>
              <linearGradient id="webGradBR" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#ff1e42" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#webGradBR)" strokeWidth="1.2">
              <line x1="260" y1="260" x2="10" y2="205" />
              <line x1="260" y1="260" x2="45" y2="125" />
              <line x1="260" y1="260" x2="115" y2="45" />
              <line x1="260" y1="260" x2="205" y2="10" />
              <path d="M188 244 Q200 216 218 198 Q236 188 244 188" />
              <path d="M128 231 Q150 180 184 148 Q216 130 231 128" />
              <path d="M64 217 Q98 142 148 95 Q194 68 217 64" />
            </g>
          </svg>

          {/* Playful Memphis geometric shapes matching lars-olson.com */}
          <div className="memphis-shapes" aria-hidden="true">
            <span className="shape-squiggle s1" />
            <span className="shape-triangle s2" />
            <span className="shape-diamond s3" />
            <span className="shape-circle s4" />
            <span className="shape-squiggle s5" />
            <span className="shape-diamond s6" />
          </div>

          <div className="hero-window-stage">
            <div className="hero-window-offset" aria-hidden="true" />
            <div className="hero-window">
              <div className="hero-window-bar">
                <span className="hw-sq" />
                <span className="hw-sq" />
                <span className="hw-sq" />
                <button
                  type="button"
                  className="replay-intro-btn"
                  onClick={() => setIntroKey((k) => k + 1)}
                  title="Replay movie title intro"
                >
                  ↻ Replay
                </button>
              </div>

              <div className="hero-window-body">
                {introBeat === 'hi' && (
                  <div key={`hi-${introKey}`} className="movie-title-beat" data-text="HI">
                    HI
                  </div>
                )}

                {introBeat === 'im' && (
                  <div key={`im-${introKey}`} className="movie-title-beat" data-text="I'M">
                    I&apos;M
                  </div>
                )}

                {introBeat === 'name' && (
                  <div key={`name-${introKey}`} className="hero-final-reveal">
                    <div className="hero-name-lockup">
                      <h1 className="spider-glitch" data-text={PROFILE.name}>
                        {PROFILE.name}
                      </h1>
                    </div>

                    <p className="hero-subline">{PROFILE.heroSubline}</p>

                    <div className="hero-stack-lockup">
                      <span
                        className="stack-badge angular"
                        data-text={PROFILE.heroHighlightLeft}
                      >
                        {PROFILE.heroHighlightLeft}
                      </span>
                      <span className="stack-amp">&amp;</span>
                      <span
                        className="stack-badge react"
                        data-text={PROFILE.heroHighlightRight}
                      >
                        {PROFILE.heroHighlightRight}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Playful halftone-dot emblems flanking the window corners */}
            <div className="halftone-badge left" aria-hidden="true">
              <svg viewBox="0 0 110 110" width="110" height="110">
                <defs>
                  <pattern id="htDots1" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="2.5" cy="2.5" r="1.6" fill="#ff3b5c" />
                  </pattern>
                  <linearGradient id="htGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff1e42" />
                    <stop offset="100%" stopColor="#00e5ff" />
                  </linearGradient>
                </defs>
                <circle cx="55" cy="55" r="44" fill="url(#htDots1)" stroke="url(#htGrad1)" strokeWidth="2.5" />
                <text x="55" y="63" textAnchor="middle" fill="#ffffff" fontWeight="800" fontSize="24" fontFamily="Space Grotesk, sans-serif">
                  &lt;/&gt;
                </text>
              </svg>
            </div>

            <div className="halftone-badge right" aria-hidden="true">
              <svg viewBox="0 0 120 120" width="118" height="118">
                <defs>
                  <pattern id="htDots2" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="2.5" cy="2.5" r="1.5" fill="#00e5ff" />
                  </pattern>
                  <linearGradient id="htGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff1e42" />
                    <stop offset="100%" stopColor="#ff8fa3" />
                  </linearGradient>
                </defs>
                <polygon points="60,10 105,40 90,102 30,102 15,40" fill="url(#htDots2)" stroke="url(#htGrad2)" strokeWidth="2.5" />
                <text x="60" y="69" textAnchor="middle" fill="#ffffff" fontWeight="800" fontSize="19" fontFamily="Space Grotesk, sans-serif">
                  UI/UX
                </text>
              </svg>
            </div>
          </div>

          {/* Dashed Gradient Down Arrow */}
          <div className="hero-down-arrow" aria-hidden="true">
            <span className="dash-stem" />
            <span className="arrow-head">▼</span>
          </div>

          {/* Featured Interactive Demo Reel Box (mirrors Lars Olson's reel embed) */}
          <div className="reel-wrapper">
            <div className="reel-frame">
              <div className="reel-topbar">
                <div className="reel-title">
                  <span className="reel-avatar">&lt;/&gt;</span>
                  <div>
                    <strong>
                      {PROFILE.displayName} — {activeReelDemo.title} ({activeReelDemo.frameworkLabel})
                    </strong>
                    <span>Interactive Live Demo Preview</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="reel-launch-btn"
                  onClick={() => openDemo(activeReelDemo)}
                >
                  ▶ Open Live Demo
                </button>
              </div>

              <div className="reel-stage" onClick={() => openDemo(activeReelDemo)}>
                <RetroCardArtwork demo={activeReelDemo} />
                <div className="reel-play-overlay">
                  <span>Test {activeReelDemo.frameworkLabel} Demo Live</span>
                </div>
              </div>

              <div className="reel-switcher">
                {FEATURED_REEL.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`reel-tab ${idx === reelIndex ? 'active' : ''}`}
                    onClick={() => setReelIndex(idx)}
                  >
                    <span>{item.frameworkLabel}</span>
                    <b>{item.title}</b>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Spider-Verse Wavy Gradient Section Divider */}
        <div className="section-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
            <defs>
              <linearGradient id="bigWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff1e42" />
                <stop offset="50%" stopColor="#ff4d6d" />
                <stop offset="100%" stopColor="#00e5ff" />
              </linearGradient>
            </defs>
            <path
              d="M0 28 Q 90 6, 180 28 T 360 28 T 540 28 T 720 28 T 900 28 T 1080 28 T 1260 28 T 1440 28"
              fill="none"
              stroke="url(#bigWaveGrad)"
              strokeWidth="3.5"
            />
          </svg>
        </div>

        {/* PROJECTS SECTION */}
        <section id="projects" className="projects-section">
          <div className="lars-container">
            <h2 className="section-heading spider-heading-glitch" data-text="Projects">
              Projects
            </h2>

            <div className="projects-filter-row" role="tablist" aria-label="Filter projects by framework">
              {(
                [
                  { value: 'all', label: 'All' },
                  { value: 'react', label: 'React' },
                  { value: 'angular', label: 'Angular' },
                  { value: 'vanilla', label: 'JS / TS + CSS' },
                ] as { value: FrameworkFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.value}
                  className={`lars-filter-pill ${filter === tab.value ? 'active' : ''}`}
                  onClick={() => setFilter(tab.value)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="retro-3col-grid">
              {mainProjects.map((demo) => (
                <RetroProjectCard key={demo.id} demo={demo} onSelect={openDemo} />
              ))}
            </div>
          </div>
        </section>

        {/* JUST FOR FUN SECTION */}
        <section id="experiments" className="projects-section fun-section">
          <div className="lars-container">
            <h2 className="section-heading spider-heading-glitch" data-text="Just for Fun">
              Just for Fun
            </h2>

            <div className="retro-2col-grid">
              {funExperiments.map((demo) => (
                <RetroProjectCard key={demo.id} demo={demo} onSelect={openDemo} />
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT / "HEY THERE!" LIGHT RETRO CRT FOOTER */}
        <section id="about" className="hey-there-section">
          <div className="dither-edge" aria-hidden="true" />

          <div className="lars-container hey-layout">
            <div className="hey-copy">
              <h2 className="hey-script">{PROFILE.aboutHeading}</h2>
              <p className="hey-bio">{PROFILE.aboutBio}</p>

              <div className="hey-actions">
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hey-btn primary">
                  Connect on LinkedIn ↗
                </a>
                <button type="button" className="hey-btn" onClick={copyPortfolioLink}>
                  {copiedLink ? '✓ Portfolio Link Copied' : 'Copy Link for LinkedIn'}
                </button>
                <a href={`mailto:${PROFILE.email}`} className="hey-btn">
                  Email Me
                </a>
              </div>
            </div>

            <div className="crt-monitor">
              <div className="crt-bezel">
                <div className="crt-screen">
                  <span className="crt-badge">{PROFILE.role}</span>
                  <h3>{PROFILE.displayName}</h3>
                  <p>Angular · React · TypeScript · JavaScript · CSS</p>
                  <div className="crt-status">
                    <i /> {PROFILE.availability}
                  </div>
                </div>
                <div className="crt-controls" aria-hidden="true">
                  <span />
                  <span />
                  <span className="power-dot" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PreviewModal demo={selectedDemo} onClose={closeDemo} />
    </div>
  );
};

export default App;
