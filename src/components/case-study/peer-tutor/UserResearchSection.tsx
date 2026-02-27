'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import type { CaseStudyUserResearch } from '@/types';
import TabSelector from './TabSelector';

/* ── Main Component ─────────────────────────────────────────────────────────── */

/**
 * UserResearchSection
 *
 * Single section for user research in Peer-Tutor Connect case study.
 * Tabbed area switching between Persona and User Story,
 * with an integrated Storyboard subsection below the tabs.
 */
export default function UserResearchSection({ data }: { data: CaseStudyUserResearch }) {
  const [activeTab, setActiveTab] = useState<'persona' | 'user-story'>('persona');

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const tabs = [
    { id: 'persona', label: 'Persona' },
    { id: 'user-story', label: 'User Story' },
  ];

  return (
    <section className="bg-white px-8 sm:px-12 lg:px-20">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mx-auto max-w-7xl py-12 sm:py-16"
      >
        {/* Section heading */}
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
          {data.sectionTitle}
        </h2>

        {/* Tab selector */}
        <div className="mt-4">
          <TabSelector
            tabs={tabs}
            activeId={activeTab}
            onSelect={(id) => setActiveTab(id as 'persona' | 'user-story')}
            sectionId="user-research"
          />
        </div>

        {/* Tab content */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === 'persona' && (
              <motion.div
                key="persona"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Persona: two-column layout */}
                <div className="grid gap-8 md:grid-cols-[300px_1fr]">
                  {/* Left: Persona image — responsive: centers on mobile, left-aligned on desktop */}
                  <div className="mx-auto w-full max-w-[300px] md:mx-0">
                    <Image
                      src={data.persona.imageSrc}
                      alt={data.persona.imageAlt}
                      width={300}
                      height={300}
                      className="aspect-square h-auto w-full rounded-xl object-cover ring-1 ring-black/15 shadow-lg"
                      sizes="(max-width: 768px) 80vw, 300px"
                    />
                  </div>

                  {/* Right: Name, demographics, quote, description */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{data.persona.name}</h3>
                    <p className="mt-2 text-base text-gray-600 sm:text-lg">
                      {data.persona.demographics}
                    </p>

                    {/* Key quote */}
                    <blockquote className="mt-6 border-l-4 border-teal-500 pl-4 text-lg italic text-gray-700">
                      &ldquo;{data.persona.keyQuote}&rdquo;
                    </blockquote>

                    {/* Description paragraphs */}
                    {data.persona.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Key characteristics (optional) */}
                {data.persona.points && data.persona.points.length > 0 && (
                  <ul className="mt-8 space-y-3">
                    {data.persona.points.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500"
                          aria-hidden="true"
                        />
                        <span className="text-base leading-relaxed text-gray-600 sm:text-lg">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}

            {activeTab === 'user-story' && (
              <motion.div
                key="user-story"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {data.userStory.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="mb-4 text-base leading-relaxed text-gray-600 sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Storyboard — integrated subsection ── */}
        <div className="mt-12">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-xl ring-1 ring-black/15 shadow-lg">
            <Image
              src={data.storyboard.imageSrc}
              alt={data.storyboard.imageAlt}
              width={1400}
              height={800}
              className="h-auto w-full"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 900px"
            />
          </div>
          {data.storyboard.description && (
            <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-gray-600 sm:text-lg">
              {data.storyboard.description}
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
