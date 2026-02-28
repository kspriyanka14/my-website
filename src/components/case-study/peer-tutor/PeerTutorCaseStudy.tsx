'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { PeerTutorCaseStudyData } from '@/types';
import CaseStudyLogo from './CaseStudyLogo';
import VideoHero from './VideoHero';
import ResearchSection from './ResearchSection';
import UserResearchSection from './UserResearchSection';
import PrototypingSection from './PrototypingSection';
import DesignResultsSection from './DesignResultsSection';
import CaseStudyContactInfo from './CaseStudyContactInfo';

/**
 * PeerTutorCaseStudy
 *
 * Main page renderer for the revamped Peer-Tutor Connect case study.
 * Assembles all sections in order:
 *   1. Video Hero (full-screen YouTube embed)
 *   2. Research (tabbed: Problem, Target E, Population, Metrics, Industry)
 *   3. User Research (tabbed: Persona, User Story + Storyboard)
 *   4. Prototyping (Paper, MedFi, HiFi iterations)
 *   5. Design Principles & Results (tabbed principles, metrics, reflection)
 *   6. Footer (teal-themed ContactInfo with curve transition)
 *
 * The content sections are wrapped in a z-10 container with a curved
 * transition divider at the bottom. The footer sits outside this container
 * and slides up from behind the curve as the user scrolls (matching the
 * main site's template.tsx pattern).
 */
export default function PeerTutorCaseStudy({ data }: { data: PeerTutorCaseStudyData }) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Animate height from 50px to 0 based on scroll progress
  const input = isMobile ? 0.9 : 1.2;
  const height = useTransform(scrollYProgress, [0, input], [50, 0]);

  return (
    <div className="min-h-screen">
      {/* Fixed logo — top-left, no nav, no menu */}
      <CaseStudyLogo />

      {/* Main content container — z-10 so footer slides up from behind */}
      <div ref={container} className="relative z-10">
        {/* Section 1: Full-screen YouTube video hero */}
        <VideoHero data={data.videoHero} />

        {/* Section 2: Research tabs */}
        <ResearchSection data={data.research} />

        {/* Section 3: User Research (Persona, User Story) + Storyboard */}
        <UserResearchSection data={data.userResearch} />

        {/* Section 4: Prototyping & Iterations */}
        <PrototypingSection data={data.prototyping} />

        {/* Section 5: Design Principles, Results & Reflection */}
        <DesignResultsSection data={data.designResults} />

        {/* Curved transition — elegant curve into footer */}
        <motion.div style={{ height }} className="relative bg-white">
          <div
            className="absolute left-[-10%] z-10 h-[1050%] w-[120%] rounded-b-[100%] bg-white"
            style={{
              boxShadow: '0 60px 50px rgba(0, 0, 0, 0.748)',
            }}
          />
        </motion.div>
      </div>

      {/* Footer — sits below the curved transition, slides up from behind */}
      <CaseStudyContactInfo />
    </div>
  );
}
