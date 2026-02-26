'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { CaseStudyVideoHero } from '@/types';
import Magnetic from '@/components/animations/magnetic';

/**
 * VideoHero
 *
 * Full-screen YouTube video hero section for case study pages.
 * Renders a muted autoplay loop with gradient overlay,
 * title/hook text in the bottom-left, and a mute/unmute toggle
 * with GSAP sweep animation and Magnetic hover effect.
 */
export default function VideoHero({ data }: { data: CaseStudyVideoHero }) {
  const [isMuted, setIsMuted] = useState(true);

  // GSAP sweep for mute button
  const circle = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const timeoutId = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    timeline.current = gsap.timeline({ paused: true });
    timeline.current
      .to(
        circle.current,
        { top: '-25%', width: '150%', duration: 0.2, ease: 'power3.in' },
        'enter'
      )
      .to(circle.current, { top: '-150%', width: '125%', duration: 0.12 }, 'exit');
  }, []);

  const manageMouseEnter = () => {
    if (timeoutId.current) clearTimeout(timeoutId.current);
    timeline.current?.tweenFromTo('enter', 'exit');
  };

  const manageMouseLeave = () => {
    timeoutId.current = setTimeout(() => {
      timeline.current?.play();
    }, 300);
  };

  // Extract videoId from embed URL (last segment after /embed/)
  const videoId = data.videoEmbedUrl.split('/embed/').pop() || '';

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* YouTube iframe -- fills viewport */}
      <iframe
        src={`${data.videoEmbedUrl}?autoplay=1&mute=${isMuted ? '1' : '0'}&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0&showinfo=0`}
        className="pointer-events-none h-full w-full"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title={data.title}
      />

      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-b from-transparent to-black/90" />

      {/* Title + Hook (bottom-left) */}
      <div className="absolute bottom-8 left-6 z-10 max-w-2xl sm:bottom-16 sm:left-8">
        <h1 className="text-3xl font-bold text-white sm:text-5xl lg:text-6xl">{data.title}</h1>
        <p className="mt-3 text-sm text-white/80 sm:text-base lg:text-lg">{data.hook}</p>
      </div>

      {/* Mute/Unmute button — GSAP sweep + Magnetic */}
      <div className="absolute bottom-8 right-6 z-10 sm:bottom-16">
        <Magnetic>
          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            onMouseEnter={manageMouseEnter}
            onMouseLeave={manageMouseLeave}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className={`relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-teal-gradient px-6 py-3 text-sm font-medium transition-colors duration-200 sm:px-7 sm:py-3.5 sm:text-base text-white`}
          >
            {isMuted ? (
              /* Volume off icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10 h-4 w-4 sm:h-5 sm:w-5"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              /* Volume on icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10 h-4 w-4 sm:h-5 sm:w-5"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
            <span className="relative z-10">{isMuted ? 'Unmute' : 'Mute'}</span>
            {/* Sweep circle */}
            <div
              ref={circle}
              className="absolute left-1/2 top-[100%] h-[150%] w-full -translate-x-1/2 rounded-full bg-emerald-900"
            />
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
