'use client';

import { useEffect, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { ContactHero } from '@/components/contact/ContactHero';
import { ContactLinks } from '@/components/contact/ContactLinks';
import Magnetic from '@/components/animations/magnetic';

/**
 * Contact Page
 *
 * Displays hero section with letter collision animation and
 * a grid of all contact/social links.
 * Includes scroll button that appears after delay and hides on scroll.
 */
export default function ContactPage() {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Delay scroll button appearance by 0.25s
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setShowScrollButton(true);
    }, 250);

    return () => clearTimeout(timer);
  }, []);

  // Hide scroll button when user scrolls, show again when at top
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

  const scrollToLinks = () => {
    const linksSection = document.getElementById('contact-links');
    if (linksSection) {
      linksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section - Dark background with letter collision */}
      <ContactHero />

      {/* Scroll Button */}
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
                onClick={scrollToLinks}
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

      {/* Contact Links Section - White background with animated grid */}
      <div id="contact-links">
        <ContactLinks />
      </div>
    </div>
  );
}
