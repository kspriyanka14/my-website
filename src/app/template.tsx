'use client';

import { PropsWithChildren, useRef, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import ContactInfo from '@/components/home/ContactInfo';
import PreLoader from '@/components/animations/preLoader';

/**
 * Root Template
 *
 * Wraps all pages with:
 * - Elegant curved transition at bottom
 * - ContactInfo footer
 *
 * Case study pages bypass the preloader, curve, and ContactInfo footer
 * and render their own navigation and footer directly.
 *
 * Note: Logo is rendered conditionally in Header.tsx (not on homepage)
 */
export default function RootTemplate({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const isCaseStudy = pathname.startsWith('/case-study');

  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  });

  // Page load curtain animation state
  const [isLoading, setIsLoading] = useState(!isCaseStudy);

  // Check if mobile for responsive curve behavior
  const [isMobile, setIsMobile] = useState(false);

  // Handle curtain animation timing - fast reveal
  useEffect(() => {
    if (isCaseStudy) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
      window.scrollTo(0, 0);
    }, 400);
    return () => clearTimeout(timer);
  }, [isCaseStudy]);

  useEffect(() => {
    if (isCaseStudy) return;
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [isCaseStudy]);

  // Animate height from 50px to 0 based on scroll progress
  // Mobile needs earlier trigger (0.9), desktop can be later (1.2)
  const input = isMobile ? 0.9 : 1.2;
  const height = useTransform(scrollYProgress, [0, input], [50, 0]);

  // Case study pages: render children in a ref-attached container
  // but skip preloader, curve, and ContactInfo
  if (isCaseStudy) {
    return (
      <div ref={container} className="min-h-screen overflow-x-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Page load curtain animation */}
      <AnimatePresence mode="wait">
        {isLoading && <PreLoader />}
      </AnimatePresence>

      {/* Main content container - scroll tracked here */}
      <div ref={container} className="relative z-10">
        {/* Page content */}
        {children}

        {/* Curved transition - elegant curve into footer */}
        {/* Uses card bg to match section above */}
        <motion.div style={{ height }} className="relative bg-card">
          <div
            className="absolute left-[-10%] z-10 h-[1050%] w-[120%] rounded-b-[100%] bg-card"
            style={{
              boxShadow: '0 60px 50px rgba(0, 0, 0, 0.748)',
            }}
          />
        </motion.div>
      </div>

      {/* Footer - sits below the curved transition */}
      <ContactInfo />
    </div>
  );
}
