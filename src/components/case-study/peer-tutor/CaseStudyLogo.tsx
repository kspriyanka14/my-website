'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Magnetic from '@/components/animations/magnetic';
import { cn } from '@/lib/utils';

/**
 * CaseStudyLogo
 *
 * Fixed logo in the top-left corner for case study pages.
 * Features:
 * - Magnetic hover effect (moves entire logo including background)
 * - "K S" with teal gradient text
 * - Inline SVG with teal gradient fill (instead of amber logo.svg)
 * - Scrolled state: rounded white background with blur
 */
export default function CaseStudyLogo() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed left-4 top-4 z-50 sm:left-6 sm:top-6">
      <Magnetic>
        <Link
          href="/"
          aria-label="Go to home page"
          className={cn(
            'flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 hover:opacity-80',
            scrolled ? 'bg-white/95 shadow-sm backdrop-blur-sm' : 'bg-transparent'
          )}
        >
          {/* Inline SVG with teal gradient — matches logo.svg shape */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 400 400"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cs-teal-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="33%" stopColor="#0D9488" />
                <stop offset="66%" stopColor="#059669" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>
            <rect width="400" height="400" rx="60" fill="url(#cs-teal-logo-grad)" />
          </svg>
          <span className="text-lg font-semibold tracking-tight sm:text-xl">
            <span className={scrolled ? 'text-gray-900' : 'text-white'}>Priyanka</span>{' '}
            <span className="text-teal-gradient">K S</span>
          </span>
        </Link>
      </Magnetic>
    </div>
  );
}
