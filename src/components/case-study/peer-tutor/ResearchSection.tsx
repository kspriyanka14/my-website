'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import type { CaseStudyResearch } from '@/types';
import TabSelector from './TabSelector';
import CaseStudyPillButton from './CaseStudyPillButton';

/* ── Sub-components ─────────────────────────────────────────────────────────── */

function BulletDot() {
  return (
    <span
      className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500"
      aria-hidden="true"
    />
  );
}

function NumberCircle({ number }: { number: number }) {
  return (
    <span
      className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-white"
      aria-hidden="true"
    >
      {number}
    </span>
  );
}

/* ── Main Component ─────────────────────────────────────────────────────────── */

/**
 * ResearchSection
 *
 * Tabbed research section for Peer-Tutor Connect case study.
 * Displays competitive analysis, literature review, etc. as switchable tabs
 * with slide-in content transitions via Framer Motion AnimatePresence.
 */
export default function ResearchSection({ data }: { data: CaseStudyResearch }) {
  const [activeTab, setActiveTab] = useState(data.tabs[0]?.id ?? '');
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const activeContent = data.tabs.find((tab) => tab.id === activeTab);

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
            tabs={data.tabs.map((tab) => ({ id: tab.id, label: tab.label }))}
            activeId={activeTab}
            onSelect={setActiveTab}
            sectionId="research"
          />
        </div>

        {/* Tab content area */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeContent && (
              <motion.div
                key={activeContent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Paragraphs */}
                {activeContent.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="mb-4 text-base leading-relaxed text-gray-600 sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* Points (optional — numbered or bullet, with optional titles) */}
                {activeContent.points && activeContent.points.items.length > 0 && (
                  <div className="mt-6 space-y-4">
                    {activeContent.points.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        {activeContent.points?.numbered ? (
                          <NumberCircle number={idx + 1} />
                        ) : (
                          <BulletDot />
                        )}
                        <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
                          {item.title && (
                            <span className="font-medium text-gray-900">{item.title}: </span>
                          )}
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Conclusion (optional — teal highlight box) */}
                {activeContent.conclusion && (
                  <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4">
                    <p className="text-base font-medium text-teal-800 sm:text-lg">
                      {activeContent.conclusion}
                    </p>
                  </div>
                )}

                {/* Links (optional) */}
                {activeContent.links && activeContent.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {activeContent.links.map((link, idx) => (
                      <CaseStudyPillButton
                        key={idx}
                        href={link.url}
                        external
                        ariaLabel={`${link.label} (opens in new tab)`}
                      >
                        {link.label}
                      </CaseStudyPillButton>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
