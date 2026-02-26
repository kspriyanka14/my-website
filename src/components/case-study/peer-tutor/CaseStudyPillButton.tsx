'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Magnetic from '@/components/animations/magnetic';
import { cn } from '@/lib/utils';

interface CaseStudyPillButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * CaseStudyPillButton
 *
 * Teal version of PillButton with GSAP sweep animation and Magnetic hover.
 * Renders as <a> when href is provided, <button> otherwise.
 * Uses teal gradient background with teal-900 sweep circle.
 */
export default function CaseStudyPillButton({
  children,
  href,
  external = false,
  className,
  onClick,
  ariaLabel,
}: CaseStudyPillButtonProps) {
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

  const sharedClasses = cn(
    'relative inline-flex cursor-pointer items-center gap-2 overflow-hidden',
    'rounded-full bg-teal-gradient px-5 py-2 sm:px-6 sm:py-2.5',
    'text-base font-medium transition-colors duration-200 sm:text-lg',
    'text-white',
    className
  );

  const innerContent = (
    <>
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative z-10 h-4 w-4 sm:h-5 sm:w-5"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
      <div
        ref={circle}
        className="absolute left-1/2 top-[100%] h-[150%] w-full -translate-x-1/2 rounded-full bg-emerald-900"
      />
    </>
  );

  if (href) {
    return (
      <Magnetic>
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={sharedClasses}
          onMouseEnter={manageMouseEnter}
          onMouseLeave={manageMouseLeave}
          aria-label={ariaLabel}
        >
          {innerContent}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic>
      <button
        type="button"
        className={sharedClasses}
        onMouseEnter={manageMouseEnter}
        onMouseLeave={manageMouseLeave}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {innerContent}
      </button>
    </Magnetic>
  );
}
