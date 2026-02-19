'use client';

import { useEffect, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { AboutHero } from '@/components/about/AboutHero';
import BioSection from '@/components/about/BioSection';
import Magnetic from '@/components/animations/magnetic';

/**
 * About Page
 *
 * Sections:
 * 1. Hero — text collision animation (dark bg)
 * 2. Bio — profile photo + bio text (white bg)
 * 3. Experience + Education + Certifications (white bg)
 *
 * template.tsx auto-wraps with curved transition + ContactInfo footer.
 */
export default function AboutPage() {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setShowScrollButton(true);
    }, 250);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window?.scrollY > 0) {
        setShowScrollButton(false);
      } else if (isVisible) {
        setShowScrollButton(true);
      }
    };

    window?.addEventListener('scroll', handleScroll);

    return () => {
      window?.removeEventListener('scroll', handleScroll);
    };
  }, [isVisible]);

  const scrollToBio = () => {
    const bioSection = document.getElementById('about-bio');
    if (bioSection) {
      bioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="overflow-x-hidden">
      <AboutHero />

      <AnimatePresence>
        {showScrollButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: [0, -8, 0],
            }}
            exit={{ opacity: 0, y: 10 }}
            transition={{
              opacity: { duration: 0.3 },
              y: {
                duration: 0.6,
                ease: 'easeOut',
                times: [0, 0.5, 1],
              },
            }}
            className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2 sm:bottom-8"
          >
            <Magnetic>
              <button
                type="button"
                className="flex cursor-pointer flex-col items-center text-xl font-semibold sm:text-2xl"
                onClick={scrollToBio}
                aria-label="Scroll to content"
              >
                <span className="text-amber-gradient">Scroll</span>
                <svg width="18" height="10" viewBox="0 0 18 10" className="mt-1">
                  <defs>
                    <linearGradient id="scrollTriGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FCD34D" />
                      <stop offset="33%" stopColor="#FBBF24" />
                      <stop offset="66%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 18,0 9,10" fill="url(#scrollTriGrad)" />
                </svg>
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      <div id="about-bio">
        <BioSection />
      </div>
    </div>
  );
}
