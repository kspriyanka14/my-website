'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * CaseStudyNav
 *
 * Fixed top navigation for case study pages.
 * Shows logo (left) and "Back to Home" link (right).
 * Becomes solid white with shadow on scroll.
 */
export default function CaseStudyNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 right-0 left-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/95 shadow-sm backdrop-blur-sm' : 'bg-transparent'
      )}
      aria-label="Case study navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Go to home page"
          className="flex items-center gap-2 rounded-full transition-opacity hover:opacity-80"
        >
          <Image
            src="/images/logo.svg"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7"
            priority
          />
          <span
            className={cn(
              'text-lg font-semibold tracking-tight sm:text-xl',
              scrolled ? 'text-gray-900' : 'text-white'
            )}
          >
            Priyanka <span className={scrolled ? 'text-teal-600' : 'text-teal-300'}>K S</span>
          </span>
        </Link>

        {/* Back to Home */}
        <Link
          href="/"
          className={cn(
            'flex items-center gap-1 text-sm font-medium transition-colors sm:text-base',
            scrolled ? 'text-gray-600 hover:text-teal-600' : 'text-white/80 hover:text-white'
          )}
        >
          <span aria-hidden="true">←</span> Back to Home
        </Link>
      </div>
    </nav>
  );
}
