import React, { useEffect, useRef, useState } from 'react';
import { HERO_MEDIA, PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectLineIcon } from './ProjectIcons';

interface ScrollHeroProps {
  onOpenMenu: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onJumpToSection: (sectionId: string) => void;
}

declare global {
  interface Window {
    __recTime?: (video: HTMLVideoElement | null, t: number) => number;
  }
}

const A_VIEWPORTS = 2.4;
const CLIP_W = 1920;
const CLIP_H = 1080;
const BAND_EDGE_RATIO = 0.448;

const clamp = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, val));

const cubicBezier = (p1x: number, p1y: number, p2x: number, p2y: number) => {
  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const cx = 3 * p1x;
      const bx = 3 * (p2x - p1x) - cx;
      const ax = 1 - cx - bx;
      const currentX = ((ax * t + bx) * t + cx) * t - x;
      const dx = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(dx) < 1e-6) break;
      t = clamp(t - currentX / dx, 0, 1);
    }
    const cy = 3 * p1y;
    const by = 3 * (p2y - p1y) - cy;
    const ay = 1 - cy - by;
    return ((ay * t + by) * t + cy) * t;
  };
};

const recEase = cubicBezier(0.4, 0.05, 0.55, 0.95);

function getRecProgress(normT: number): number {
  if (normT <= 0.04) return 0;
  if (normT >= 0.96) return 1;
  return recEase((normT - 0.04) / 0.92);
}

export const ScrollHero: React.FC<ScrollHeroProps> = ({
  onOpenMenu,
  onSelectProject,
  onJumpToSection,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const introTopRef = useRef<HTMLDivElement>(null);
  const introBottomRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [videoSrc, setVideoSrc] = useState<string>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 900
      ? HERO_MEDIA.video720
      : HERO_MEDIA.video1080
  );
  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.innerWidth < 768 || window.innerWidth <= window.innerHeight
      : false
  );

  useEffect(() => {
    const updateMediaTier = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setVideoSrc(vw <= 900 ? HERO_MEDIA.video720 : HERO_MEDIA.video1080);
      setIsMobileLayout(vw < 768 || vw <= vh);
    };
    updateMediaTier();
    window.addEventListener('resize', updateMediaTier);
    return () => window.removeEventListener('resize', updateMediaTier);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const scene = sceneRef.current;
    const video = videoRef.current;
    const letters = lettersRef.current;
    const strip = stripRef.current;
    const readout = readoutRef.current;
    const introTop = introTopRef.current;
    const introBottom = introBottomRef.current;
    if (!track || !scene || !video || !letters || !strip || !readout) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isRecorder = new URLSearchParams(window.location.search).get('rec') === '1';

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let stripWidth = 0;
    let lettersWidth = 0;
    let bViewports = 1.5;
    let cardOffsets: number[] = [];

    let curTime = 0;
    let targetTime = 0;
    let pendingSeek = false;
    let lastScrollY = window.scrollY;
    let lastTs = performance.now();
    let smoothSpeed = 0;
    let rafId = 0;
    let recStart = performance.now();

    const layout = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const isNarrowOrPortrait = vw < 768 || vw <= vh;

      let clipW: number;
      let clipH: number;
      let clipLeft: number;
      let clipTop: number;

      if (!isNarrowOrPortrait) {
        const scale = Math.max(vw / CLIP_W, vh / CLIP_H);
        clipW = CLIP_W * scale;
        clipH = CLIP_H * scale;
        clipLeft = (vw - clipW) / 2;
        clipTop = (vh - clipH) / 2;
      } else {
        clipW = 1.55 * vw;
        clipH = clipW * (CLIP_H / CLIP_W);
        clipLeft = vw * 0.5 - clipW * 0.4;
        clipTop = vh * 0.36 - clipH * BAND_EDGE_RATIO;
      }

      video.style.width = `${clipW}px`;
      video.style.height = `${clipH}px`;
      video.style.left = `${clipLeft}px`;
      video.style.top = `${clipTop}px`;

      const edgePx = clipTop + BAND_EDGE_RATIO * clipH;
      scene.style.setProperty('--edge-px', `${edgePx}px`);
      document.documentElement.style.setProperty('--edge-px', `${edgePx}px`);

      stripWidth = strip.scrollWidth;
      lettersWidth = letters.scrollWidth;
      cardOffsets = cardRefs.current.map((el) => (el ? el.offsetLeft : 0));

      bViewports = ((stripWidth + 0.45 * vw) / Math.max(vw, 1)) * 1.1;
      const totalHeight = (1 + A_VIEWPORTS + bViewports) * vh;
      track.style.height = `${Math.round(totalHeight)}px`;
    };

    const seekVideo = (time: number) => {
      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4.04;
      const clamped = clamp(time, 0, Math.max(0, duration - 1 / 48));
      if (video.readyState < 1) return;
      if (video.seeking) {
        pendingSeek = true;
        return;
      }
      if (Math.abs(video.currentTime - clamped) > 1 / 60) {
        try {
          video.currentTime = clamped;
          pendingSeek = false;
        } catch {
          // Ignore transient seek errors while buffering
        }
      }
    };

    const handleSeeked = () => {
      if (pendingSeek) {
        pendingSeek = false;
        seekVideo(curTime);
      }
    };

    const applyVisuals = (scrollY: number, speedValue: number) => {
      const aPx = A_VIEWPORTS * vh;
      const bPx = Math.max(1, bViewports * vh);
      const q = clamp(scrollY / Math.max(1, aPx), 0, 1);
      const r = clamp((scrollY - aPx) / bPx, 0, 1);

      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4.04;
      targetTime = q * Math.max(0, duration - 1 / 48);

      const settled = q >= 0.94 ? '1' : '0';
      scene.style.setProperty('--ph', settled);

      // Opening hero name + ground-band project strip fade smoothly as scroll starts
      const introOp = clamp(1 - q / 0.28, 0, 1);
      if (introTop) {
        introTop.style.opacity = introOp.toFixed(3);
        introTop.style.transform = `translate3d(0, ${((1 - introOp) * -22).toFixed(1)}px, 0)`;
        introTop.style.pointerEvents = introOp > 0.05 ? 'auto' : 'none';
      }
      if (introBottom) {
        introBottom.style.opacity = introOp.toFixed(3);
        introBottom.style.transform = `translate3d(0, ${((1 - introOp) * 20).toFixed(1)}px, 0)`;
        introBottom.style.pointerEvents = introOp > 0.05 ? 'auto' : 'none';
      }

      // Horizontal translations
      const stripX = vw - r * (stripWidth + 0.45 * vw);
      const lettersX = vw - r * (lettersWidth + vw);
      strip.style.transform = `translate3d(${stripX.toFixed(1)}px, 0, 0)`;
      letters.style.transform = `translate3d(${lettersX.toFixed(1)}px, -100%, 0)`;

      // Speed readout (NN KM/H)
      const kmh = Math.min(99, Math.max(0, Math.round(speedValue)));
      readout.textContent = `${String(kmh).padStart(2, '0')} KM/H`;

      // Per-card cobalt-to-white sweep gradient
      for (let i = 0; i < cardRefs.current.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        if (prefersReduced) {
          card.style.setProperty('--s', '160%');
          continue;
        }
        const cardLeft = stripX + (cardOffsets[i] ?? 0);
        const s = clamp((0.98 - cardLeft / Math.max(1, vw)) / 0.3, -0.4, 1.6) * 100;
        card.style.setProperty('--s', `${s.toFixed(1)}%`);
      }
    };

    const tick = (now: number) => {
      const dtSec = clamp((now - lastTs) / 1000, 0.008, 0.2);
      lastTs = now;

      let scrollY = window.scrollY;
      let instSpeed = 0;

      if (isRecorder) {
        const elapsed = ((now - recStart) / 11000) % 1;
        const p = getRecProgress(elapsed);
        const maxTrackScroll = (A_VIEWPORTS + bViewports) * vh;
        scrollY = p * maxTrackScroll;
        const pPrev = getRecProgress(Math.max(0, elapsed - 0.005));
        const dy = Math.abs((p - pPrev) * maxTrackScroll);
        instSpeed = dy / (0.005 * 11) / 32;
        window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
      } else {
        const dy = Math.abs(scrollY - lastScrollY);
        lastScrollY = scrollY;
        instSpeed = dy / dtSec / 32;
      }

      smoothSpeed += (instSpeed - smoothSpeed) * 0.14;
      if (smoothSpeed < 0.08) smoothSpeed = 0;

      applyVisuals(scrollY, smoothSpeed);

      if (prefersReduced) {
        curTime = targetTime;
      } else {
        curTime += (targetTime - curTime) * 0.2;
        if (Math.abs(targetTime - curTime) < 0.002) curTime = targetTime;
      }
      seekVideo(curTime);

      rafId = window.requestAnimationFrame(tick);
    };

    // Deterministic recorder hook matching the prompt specification
    window.__recTime = (vidEl, t) => {
      const norm = clamp(t / 11, 0, 1);
      const p = getRecProgress(norm);
      const maxTrackScroll = (A_VIEWPORTS + bViewports) * vh;
      const y = p * maxTrackScroll;
      const pPrev = getRecProgress(Math.max(0, norm - 0.004));
      const speed = (Math.abs(p - pPrev) * maxTrackScroll) / (0.004 * 11) / 32;
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
      applyVisuals(y, speed);
      const dur = vidEl && Number.isFinite(vidEl.duration) && vidEl.duration > 0 ? vidEl.duration : 4.04;
      const q = clamp(y / Math.max(1, A_VIEWPORTS * vh), 0, 1);
      const clipT = q * Math.max(0, dur - 1 / 48);
      if (vidEl && vidEl.readyState >= 1) {
        try {
          vidEl.currentTime = clipT;
        } catch {
          // ignore
        }
      }
      return clipT;
    };

    const handleLoadedMetadata = () => {
      layout();
      seekVideo(targetTime);
    };

    const handleResize = () => {
      layout();
    };

    // Initial layout after fonts settle as well
    layout();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        layout();
      });
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('resize', handleResize);

    // Pause explicitly so video is never played
    video.pause();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('resize', handleResize);
      delete window.__recTime;
    };
  }, [videoSrc, isMobileLayout]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section ref={trackRef} className="relative w-full bg-white" aria-label="Scroll-driven portfolio showcase">
      {/* Top nav sits absolute at the top of the track so it scrolls away */}
      <header
        className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-8"
        style={{
          padding: isMobileLayout
            ? '18px 20px'
            : 'calc(24 * var(--u)) calc(32 * var(--u))',
        }}
      >
        <button
          type="button"
          onClick={scrollToTop}
          className="font-sans-archivo font-semibold text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff]"
          style={{
            fontSize: isMobileLayout ? '26px' : 'calc(30 * var(--u))',
            letterSpacing: '-0.06em',
            lineHeight: 1,
          }}
        >
          {PROFILE.monogram}
        </button>

        <nav
          className="flex items-center shrink-0"
          style={{
            gap: isMobileLayout ? '16px' : 'calc(30 * var(--u))',
            fontSize: isMobileLayout ? '11px' : 'calc(10 * var(--u))',
            letterSpacing: '0.1em',
          }}
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={onOpenMenu}
            className="font-sans-archivo font-medium uppercase text-[#111111] hover:text-[#2f63ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff]"
          >
            → Menu
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block font-sans-archivo font-medium uppercase text-[#111111] hover:text-[#2f63ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff]"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={() => onJumpToSection('contact')}
            className="font-sans-archivo font-medium uppercase text-[#111111] border border-[#111111]/80 rounded-full hover:bg-[#111111] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff]"
            style={{
              padding: isMobileLayout
                ? '8px 14px'
                : 'calc(9 * var(--u)) calc(18 * var(--u))',
            }}
          >
            Work with me
          </button>
        </nav>
      </header>

      {/* Single sticky viewport scene */}
      <div
        ref={sceneRef}
        className="sticky top-0 w-full overflow-hidden"
        style={{
          height: '100lvh',
          background:
            'linear-gradient(to bottom, #ffffff 0px, #ffffff var(--edge-px), #111111 var(--edge-px), #111111 100%)',
        }}
      >
        {/* Layer 1: Scrubbed video clip — never played, no opacity transitions */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={HERO_MEDIA.poster}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute pointer-events-none select-none max-w-none"
          style={{
            zIndex: 1,
            objectFit: 'fill',
          }}
        />

        {/* Layer 2: Giant light-grey letters behind the truck via mix-blend-mode: darken */}
        <div
          ref={lettersRef}
          aria-hidden="true"
          className="absolute left-0 font-display uppercase whitespace-nowrap pointer-events-none select-none will-change-transform"
          style={{
            top: 'var(--edge-px)',
            zIndex: 2,
            color: '#e9e9e9',
            lineHeight: 0.8,
            fontSize: isMobileLayout
              ? 'calc(180 * var(--u))'
              : 'calc(330 * var(--u))',
            mixBlendMode: 'darken',
            transform: 'translate3d(100vw, -100%, 0)',
          }}
        >
          MY PROJECTS
        </div>

        {/* Layer 3a: Opening hero identity (visible on frame 1, fades as you scroll) */}
        <div
          ref={introTopRef}
          className="absolute left-0 will-change-transform"
          style={{
            zIndex: 6,
            top: isMobileLayout ? '72px' : 'calc(108 * var(--u))',
            left: isMobileLayout ? '20px' : 'calc(32 * var(--u))',
            maxWidth: isMobileLayout ? 'calc(100vw - 40px)' : 'calc(440 * var(--u))',
          }}
        >
          <p
            className="font-mono-readout uppercase text-[#111111]/60 m-0"
            style={{
              fontSize: isMobileLayout ? '10px' : 'calc(10.5 * var(--u))',
              letterSpacing: '0.08em',
            }}
          >
            SJBIT · Bengaluru · CGPA 8.35/10
          </p>
          <h1
            className="font-display uppercase m-0 text-[#111111]"
            style={{
              marginTop: isMobileLayout ? '8px' : 'calc(10 * var(--u))',
              fontSize: isMobileLayout ? '42px' : 'calc(66 * var(--u))',
              lineHeight: 0.94,
            }}
          >
            <span className="block">JAGANNATHA V</span>
            <span className="block text-[#2f63ff]">MURTHY</span>
          </h1>
          <p
            className="font-sans-archivo text-[#111111]/78 m-0"
            style={{
              marginTop: isMobileLayout ? '10px' : 'calc(14 * var(--u))',
              fontSize: isMobileLayout ? '13px' : 'calc(13.5 * var(--u))',
              lineHeight: 1.48,
              maxWidth: isMobileLayout ? '300px' : 'calc(360 * var(--u))',
            }}
          >
            AI &amp; IoT builder — circular waste platforms (94% YOLO + sensor accuracy),
            camera-based vision therapy, and multi-agent logistics.
          </p>
          <div
            className="flex flex-wrap items-center"
            style={{
              marginTop: isMobileLayout ? '14px' : 'calc(18 * var(--u))',
              gap: isMobileLayout ? '10px' : 'calc(12 * var(--u))',
            }}
          >
            <button
              type="button"
              onClick={() => onJumpToSection('projects-index')}
              className="rounded-full bg-[#111111] text-white font-sans-archivo font-medium uppercase hover:bg-[#2f63ff] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f63ff]"
              style={{
                fontSize: isMobileLayout ? '10.5px' : 'calc(10 * var(--u))',
                letterSpacing: '0.1em',
                padding: isMobileLayout ? '9px 16px' : 'calc(9 * var(--u)) calc(18 * var(--u))',
              }}
            >
              Projects ↓
            </button>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#111111]/35 bg-white/85 text-[#111111] font-sans-archivo font-medium uppercase hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f63ff]"
              style={{
                fontSize: isMobileLayout ? '10.5px' : 'calc(10 * var(--u))',
                letterSpacing: '0.1em',
                padding: isMobileLayout ? '9px 16px' : 'calc(9 * var(--u)) calc(18 * var(--u))',
              }}
            >
              Resume PDF ↗
            </a>
          </div>
        </div>

        {/* Layer 3b: Opening ground-band project bar (sits in the #111 lower band on frame 1) */}
        <div
          ref={introBottomRef}
          className="absolute left-0 right-0 bottom-0 text-white will-change-transform"
          style={{
            zIndex: 6,
            background:
              'linear-gradient(to top, rgba(17,17,17,0.98) 0%, rgba(17,17,17,0.94) 72%, rgba(17,17,17,0) 100%)',
            padding: isMobileLayout
              ? '26px 16px 18px'
              : 'calc(38 * var(--u)) calc(32 * var(--u)) calc(24 * var(--u))',
          }}
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-2">
              <span
                className="font-mono-readout uppercase text-white/55"
                style={{
                  fontSize: isMobileLayout ? '10px' : 'calc(10 * var(--u))',
                  letterSpacing: '0.09em',
                }}
              >
                06 Projects — Click any module or scroll to load
              </span>
              <span
                className="hidden sm:inline font-mono-readout uppercase text-[#2f63ff]"
                style={{
                  fontSize: 'calc(10 * var(--u))',
                  letterSpacing: '0.09em',
                }}
              >
                SIH 2025 Finalist · Scroll ↓
              </span>
            </div>

            <div
              className={
                isMobileLayout
                  ? 'grid grid-cols-2 gap-x-4 gap-y-2.5'
                  : 'grid grid-cols-6 divide-x divide-white/12'
              }
            >
              {PROJECTS.map((project, idx) => (
                <button
                  key={`intro-${project.id}`}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff] ${
                    !isMobileLayout
                      ? idx === 0
                        ? 'pr-4'
                        : idx === PROJECTS.length - 1
                        ? 'pl-4'
                        : 'px-4'
                      : ''
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-mono-readout text-[#2f63ff]"
                      style={{
                        fontSize: isMobileLayout ? '10px' : 'calc(10 * var(--u))',
                      }}
                    >
                      {project.index}
                    </span>
                    <span
                      className="font-display uppercase text-white group-hover:text-[#2f63ff] transition-colors truncate"
                      style={{
                        fontSize: isMobileLayout ? '15px' : 'calc(17 * var(--u))',
                        lineHeight: 1.05,
                      }}
                    >
                      {project.stripTitle[0]}
                    </span>
                  </div>
                  <p
                    className="font-sans-archivo text-white/60 m-0 truncate"
                    style={{
                      marginTop: isMobileLayout ? '2px' : 'calc(4 * var(--u))',
                      fontSize: isMobileLayout ? '11px' : 'calc(11 * var(--u))',
                    }}
                  >
                    {project.stripTitle[1]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Layer 3c: Scroll speed readout (top-left) */}
        <div
          ref={readoutRef}
          aria-hidden="true"
          className="settled-reveal absolute font-mono-readout text-[#111111] pointer-events-none select-none"
          style={{
            zIndex: 4,
            top: isMobileLayout ? '22px' : 'calc(52 * var(--u))',
            left: isMobileLayout ? '20px' : 'calc(26 * var(--u))',
            fontSize: isMobileLayout ? '11px' : 'calc(10.5 * var(--u))',
            letterSpacing: '0.06em',
          }}
        >
          00 KM/H
        </div>

        {/* Layer 4: Dark-band overlay holding horizontal strip and settled pill */}
        <div
          className="absolute left-0 right-0 bottom-0 overflow-visible"
          style={{
            top: 'var(--edge-px)',
            zIndex: 5,
            background: 'transparent',
          }}
        >
          {/* Horizontal scrolling lead block + project cards */}
          <div
            ref={stripRef}
            className="absolute left-0 flex flex-row items-start text-white will-change-transform"
            style={{
              top: isMobileLayout ? 'calc(44 * var(--u))' : 'calc(76 * var(--u))',
              gap: isMobileLayout ? 'calc(56 * var(--u))' : 'calc(120 * var(--u))',
              paddingLeft: isMobileLayout ? '22px' : '0px',
              paddingRight: isMobileLayout ? '48px' : '0px',
              transform: 'translate3d(100vw, 0, 0)',
            }}
          >
            {/* Lead block */}
            <div
              className={`flex shrink-0 ${
                isMobileLayout ? 'flex-col' : 'flex-row items-start'
              }`}
              style={{
                gap: isMobileLayout ? 'calc(22 * var(--u))' : 'calc(64 * var(--u))',
              }}
            >
              <h2
                className="font-display uppercase whitespace-nowrap m-0"
                style={{
                  fontSize: isMobileLayout
                    ? 'calc(46 * var(--u))'
                    : 'calc(64 * var(--u))',
                  lineHeight: 0.98,
                }}
              >
                <span className="block text-white">JAGANNATHA V</span>
                <span className="block text-white">MURTHY. AI &amp; IOT</span>
                <span className="block text-[#2f63ff]">BUILDER.</span>
              </h2>

              <div
                className="flex flex-col font-sans-archivo text-white/62"
                style={{
                  width: isMobileLayout
                    ? 'calc(300 * var(--u))'
                    : 'calc(260 * var(--u))',
                  fontSize: isMobileLayout
                    ? 'calc(13 * var(--u))'
                    : 'calc(12 * var(--u))',
                  lineHeight: 1.55,
                  gap: isMobileLayout
                    ? 'calc(12 * var(--u))'
                    : 'calc(14 * var(--u))',
                }}
              >
                <p className="m-0">{PROFILE.leadParagraphs[0]}</p>
                <p className="m-0">{PROFILE.leadParagraphs[1]}</p>
              </div>
            </div>

            {/* Project cards with cobalt-to-white sweep gradient */}
            {PROJECTS.map((project, idx) => (
              <button
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group relative flex flex-col items-start text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#2f63ff]"
                style={{
                  boxSizing: 'content-box',
                  width: isMobileLayout
                    ? 'calc(250 * var(--u))'
                    : 'calc(270 * var(--u))',
                  paddingLeft:
                    idx === 0
                      ? '0px'
                      : isMobileLayout
                      ? 'calc(24 * var(--u))'
                      : 'calc(30 * var(--u))',
                  paddingRight: isMobileLayout
                    ? 'calc(16 * var(--u))'
                    : 'calc(30 * var(--u))',
                  borderLeft:
                    idx === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <ProjectLineIcon
                  iconKey={project.iconKey}
                  className="text-white transition-transform duration-200 group-hover:-translate-y-0.5 shrink-0"
                  style={{
                    width: 'calc(38 * var(--u))',
                    height: 'calc(38 * var(--u))',
                  }}
                />
                <span className="sr-only">Open details for {project.title}</span>
                <span
                  aria-hidden="true"
                  className="block"
                  style={{
                    height: isMobileLayout
                      ? 'calc(18 * var(--u))'
                      : 'calc(22 * var(--u))',
                  }}
                />
                <h2
                  className="sweep-text font-display uppercase m-0"
                  style={{
                    fontSize: 'calc(26 * var(--u))',
                    lineHeight: 1.02,
                  }}
                >
                  <span className="block">{project.stripTitle[0]}</span>
                  <span className="block">{project.stripTitle[1]}</span>
                </h2>
                <p
                  className="sweep-text-muted font-sans-archivo m-0"
                  style={{
                    marginTop: isMobileLayout
                      ? 'calc(12 * var(--u))'
                      : 'calc(14 * var(--u))',
                    fontSize: isMobileLayout
                      ? 'calc(13 * var(--u))'
                      : 'calc(12.4 * var(--u))',
                    lineHeight: 1.5,
                  }}
                >
                  {project.stripDescription}
                </p>
                <span
                  className="sweep-accent font-sans-archivo font-medium uppercase inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-1"
                  style={{
                    marginTop: isMobileLayout
                      ? 'calc(14 * var(--u))'
                      : 'calc(18 * var(--u))',
                    fontSize: isMobileLayout
                      ? 'calc(11 * var(--u))'
                      : 'calc(10.5 * var(--u))',
                    letterSpacing: '0.08em',
                  }}
                >
                  View project →
                </span>
              </button>
            ))}
          </div>

          {/* Centered outline pill appearing after the truck settles */}
          <button
            type="button"
            onClick={() => onJumpToSection('projects-index')}
            className="settled-pill absolute left-1/2 font-sans-archivo font-medium uppercase text-white border border-white/40 rounded-full hover:bg-white hover:text-[#111111] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff]"
            style={{
              bottom: isMobileLayout ? '24px' : 'calc(36 * var(--u))',
              fontSize: isMobileLayout ? '11px' : 'calc(10 * var(--u))',
              letterSpacing: '0.1em',
              padding: isMobileLayout
                ? '10px 20px'
                : 'calc(10 * var(--u)) calc(22 * var(--u))',
              zIndex: 6,
            }}
          >
            Our projects ↓
          </button>
        </div>
      </div>
    </section>
  );
};
