'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import type { CaseStudyPrototyping, PrototypeIteration } from '@/types';
import ImageCarousel from './ImageCarousel';
import TabSelector from './TabSelector';
import CaseStudyPillButton from './CaseStudyPillButton';

/* ── Shared sub-components ─────────────────────────────────────────────────── */

/** Teal dot bullet list item */
function TealBullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
        aria-hidden="true"
      />
      <span className="text-base text-gray-700 sm:text-lg">{text}</span>
    </li>
  );
}

/** Key changes list with teal dots */
function KeyChanges({ changes }: { changes: string[] }) {
  return (
    <div className="mt-6">
      <h4 className="text-lg font-semibold text-gray-900">Key Changes</h4>
      <ul className="mt-3 space-y-2">
        {changes.map((change, i) => (
          <TealBullet key={i} text={change} />
        ))}
      </ul>
    </div>
  );
}

/** Flat user feedback list with teal dots */
function FeedbackList({ items, usersTested }: { items: string[]; usersTested: number }) {
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <h4 className="text-lg font-semibold text-gray-900">User Feedback</h4>
        <UsersBadge count={usersTested} />
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <TealBullet key={i} text={item} />
        ))}
      </ul>
    </div>
  );
}

/** "Tested with N users" teal pill badge */
function UsersBadge({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-700">
      Tested with {count} users
    </span>
  );
}

/* ── Fade-in wrapper — static bg + animated content ────────────────────────── */

function FadeInSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={className}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  );
}

/* ── Iteration content — stacked layout ─────────────────────────────────────── */

/**
 * Renders a single iteration with:
 * - Title + users badge (full width)
 * - Carousel centered below title
 * - Description, key changes, feedback, and link below carousel
 */
function IterationContent({
  iteration,
  carouselAspectRatio,
  showUnderline = false,
  subHeading = false,
}: {
  iteration: PrototypeIteration;
  carouselAspectRatio: string;
  showUnderline?: boolean;
  subHeading?: boolean;
}) {
  return (
    <>
      {/* Title — always full width */}
      {!subHeading && (
        <div className="mb-6">
          <h3 className="pb-2.5 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">{iteration.title}</h3>
          {showUnderline && <div className="border-b border-gray-200" />}
        </div>
      )}

      {/* Carousel */}
      <ImageCarousel images={iteration.images} aspectRatio={carouselAspectRatio} />

      {/* Description + optional sections */}
      <div className="mt-8">
        <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
          {iteration.description}
        </p>

        {iteration.keyChanges && iteration.keyChanges.length > 0 && (
          <KeyChanges changes={iteration.keyChanges} />
        )}

        {iteration.userFeedback && iteration.userFeedback.length > 0 && (
          <FeedbackList items={iteration.userFeedback} usersTested={iteration.usersTested} />
        )}

        {iteration.link && (
          <div className="mt-6">
            <CaseStudyPillButton
              href={iteration.link.url}
              external
              ariaLabel={`${iteration.link.label} (opens in new tab)`}
            >
              {iteration.link.label}
            </CaseStudyPillButton>
          </div>
        )}
      </div>
    </>
  );
}

/* ── HiFi tab content (extracted to avoid hooks inside .map()) ─────────────── */

function HiFiTabContent({ iteration }: { iteration: PrototypeIteration }) {
  return (
    <motion.div
      key={iteration.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <IterationContent iteration={iteration} carouselAspectRatio="5/4" subHeading />
    </motion.div>
  );
}

/* ── Main PrototypingSection component ─────────────────────────────────────── */

/**
 * PrototypingSection
 *
 * Renders the three prototyping subsections for the Peer-Tutor Connect case study:
 *   A. Paper Prototype (standalone, white bg)
 *   B. Medium Fidelity Prototype (standalone, white bg)
 *   C. High Fidelity Prototypes (tabbed, white bg)
 *
 * Each subsection fades in on scroll. All iterations use a stacked layout:
 * carousel on top (centered), text content below.
 */
export default function PrototypingSection({ data }: { data: CaseStudyPrototyping }) {
  const [activeHiFiTab, setActiveHiFiTab] = useState(data.hiFiIterations[0]?.id ?? '');

  const activeIteration = data.hiFiIterations.find((it) => it.id === activeHiFiTab);

  return (
    <div>
      {/* ── Subsection A: Paper Prototype ─────────────────────────────────────── */}
      <FadeInSection className="bg-white px-8 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl py-12 sm:py-16">
          <IterationContent iteration={data.paperPrototype} carouselAspectRatio="5/3" showUnderline />
        </div>
      </FadeInSection>

      {/* ── Subsection B: Medium Fidelity Prototype ───────────────────────────── */}
      <FadeInSection className="bg-white px-8 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl py-12 sm:py-16">
          <IterationContent iteration={data.medFiPrototype} carouselAspectRatio="5/3" showUnderline />
        </div>
      </FadeInSection>

      {/* ── Subsection C: High Fidelity Prototypes (Tabbed) ───────────────────── */}
      <FadeInSection className="bg-white px-8 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl py-12 sm:py-16">
          {/* Sub-heading */}
          <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            High Fidelity Prototypes
          </h3>

          {/* Tab selector */}
          <div className="mt-4 mb-6">
            <TabSelector
              tabs={data.hiFiIterations.map((it) => ({ id: it.id, label: it.label }))}
              activeId={activeHiFiTab}
              onSelect={setActiveHiFiTab}
              sectionId="hifi"
            />
          </div>

          {/* Tab content with AnimatePresence */}
          <AnimatePresence mode="wait">
            {activeIteration && (
              <HiFiTabContent key={activeIteration.id} iteration={activeIteration} />
            )}
          </AnimatePresence>
        </div>
      </FadeInSection>
    </div>
  );
}
