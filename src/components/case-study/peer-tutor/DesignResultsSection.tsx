'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import type { CaseStudyDesignResults } from '@/types';
import TabSelector from './TabSelector';
import CaseStudyPillButton from './CaseStudyPillButton';

/* ── Sub-component: Teal Dot Icon ───────────────────────────────────────────── */

function BulletDot() {
  return (
    <span
      className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500"
      aria-hidden="true"
    />
  );
}

/* ── Sub-component: Teal Number Circle ───────────────────────────────────────── */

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
 * DesignResultsSection
 *
 * Three-area section for Peer-Tutor Connect case study:
 * 1. Design Principles (tabbed, on white background)
 * 2. Results (big metric cards on dark teal gradient)
 * 3. Reflection (paragraphs on white)
 */
export default function DesignResultsSection({ data }: { data: CaseStudyDesignResults }) {
  const [activeTab, setActiveTab] = useState(data.principlesTabs[0]?.id ?? '');

  /* Refs for fade-in animations */
  const principlesRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const reflectionRef = useRef<HTMLDivElement>(null);

  const principlesInView = useInView(principlesRef, { once: true, margin: '-80px' });
  const resultsInView = useInView(resultsRef, { once: true, margin: '-80px' });
  const reflectionInView = useInView(reflectionRef, { once: true, margin: '-80px' });

  const activeContent = data.principlesTabs.find((tab) => tab.id === activeTab);

  return (
    <>
      {/* ── Area 1: Design Principles (Tabbed) ────────────────────────────────── */}
      <section className="bg-white px-8 sm:px-12 lg:px-20">
        <motion.div
          ref={principlesRef}
          initial={{ opacity: 0, y: 40 }}
          animate={principlesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-7xl py-12 sm:py-16"
        >
          {/* Heading */}
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            Design Rationale
          </h2>

          {/* Tab selector */}
          <div className="mt-4">
            <TabSelector
              tabs={data.principlesTabs.map((tab) => ({ id: tab.id, label: tab.label }))}
              activeId={activeTab}
              onSelect={setActiveTab}
              sectionId="principles"
            />
          </div>

          {/* Tab content */}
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
                    <div className="mt-6 space-y-5">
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

                  {/* Conclusion box (optional) */}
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

      {/* ── Area 2: Results (Teal Gradient) ─────────────────────────────────── */}
      <section className="bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-700 px-8 sm:px-12 lg:px-20">
        <motion.div
          ref={resultsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={resultsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-7xl py-12 sm:py-16"
        >
          {/* Heading */}
          <div className="mb-6">
            <h2 className="pb-2.5 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              {data.results.title}
            </h2>
            <div className="border-b border-white/20" />
          </div>

          {/* Description */}
          <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
            {data.results.description}
          </p>

          {/* Iteration comparison table */}
          {data.results.iterationComparison && data.results.iterationComparison.length > 0 && (
            <div className="mt-10 overflow-x-auto rounded-xl bg-white/10 p-1">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/10">
                    <th className="rounded-tl-lg px-5 py-4 text-base font-semibold text-white sm:text-lg">Metric</th>
                    <th className="px-5 py-4 text-base font-semibold text-white sm:text-lg">Iter 1</th>
                    <th className="px-5 py-4 text-base font-semibold text-white sm:text-lg">Iter 2</th>
                    <th className="px-5 py-4 text-base font-semibold text-white sm:text-lg">Iter 3</th>
                    <th className="rounded-tr-lg px-5 py-4 text-base font-semibold text-white sm:text-lg">Improvement</th>
                  </tr>
                </thead>
                <tbody>
                  {data.results.iterationComparison.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? 'bg-white/5' : ''}
                    >
                      <td className="px-5 py-4 text-base font-medium text-white sm:text-lg">{row.metric}</td>
                      <td className="px-5 py-4 text-base text-white/90 sm:text-lg">{row.iteration1}</td>
                      <td className="px-5 py-4 text-base text-white/90 sm:text-lg">{row.iteration2}</td>
                      <td className="px-5 py-4 text-base text-white/90 sm:text-lg">{row.iteration3}</td>
                      <td className="px-5 py-4 text-base font-bold text-white sm:text-lg">
                        {row.improvement}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </section>

      {/* ── Area 3: Reflection ────────────────────────────────────────────────── */}
      <section className="bg-white px-8 sm:px-12 lg:px-20">
        <motion.div
          ref={reflectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={reflectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-7xl py-12 sm:py-16"
        >
          {/* Heading */}
          <div className="mb-6">
            <h2 className="pb-2.5 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
              {data.reflection.title}
            </h2>
            <div className="border-b border-gray-200" />
          </div>

          {/* Paragraphs */}
          <div className="mt-6">
            {data.reflection.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="mb-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Points (optional) */}
          {data.reflection.points && data.reflection.points.items.length > 0 && (
            <div className="mt-6 space-y-4">
              {data.reflection.points.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  {data.reflection.points?.numbered ? (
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

          {/* Conclusion (optional) */}
          {data.reflection.conclusion && (
            <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4">
              <p className="text-base font-medium text-teal-800 sm:text-lg">{data.reflection.conclusion}</p>
            </div>
          )}

          {/* Links (optional) */}
          {data.reflection.links && data.reflection.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {data.reflection.links.map((link, idx) => (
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
      </section>
    </>
  );
}
