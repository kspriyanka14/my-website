'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { CaseStudyData, CaseStudyItem, CaseStudyStat, ArchitectureLayer, DesignPhase } from '@/types';
import { cn } from '@/lib/utils';
import CaseStudyNav from './CaseStudyNav';
import CaseStudySection from './CaseStudySection';
import Footer from '@/components/layout/Footer';

/* ─── Shared sub-components ─── */

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 sm:mb-12">
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">{children}</h2>
      <div className="mt-3 h-1 w-16 rounded-full bg-teal-500" />
    </div>
  );
}

function StatCard({ stat, index }: { stat: CaseStudyStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <p className="text-3xl font-bold text-teal-600 sm:text-4xl">{stat.value}</p>
      <p className="mt-1 text-sm font-medium text-gray-700">{stat.label}</p>
      {stat.detail && <p className="mt-0.5 text-xs text-gray-500">{stat.detail}</p>}
    </motion.div>
  );
}

function ResultMetric({ stat, index }: { stat: CaseStudyStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <p className="text-4xl font-bold text-white sm:text-5xl">{stat.value}</p>
      <p className="mt-2 text-sm font-medium text-teal-100">{stat.label}</p>
      {stat.detail && <p className="mt-1 text-xs text-teal-200/80">{stat.detail}</p>}
    </motion.div>
  );
}

function TimelinePhase({ phase, index }: { phase: DesignPhase; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-10 last:pb-0 sm:pl-12"
    >
      {/* Timeline line */}
      <div className="absolute top-2 left-0 bottom-0 w-px bg-teal-200 sm:left-4" />
      {/* Timeline dot */}
      <div className="absolute top-1.5 left-[-4px] h-2.5 w-2.5 rounded-full border-2 border-teal-500 bg-white sm:left-2.5" />

      <div className="space-y-3">
        <div>
          <span className="inline-block rounded-full bg-teal-100 px-3 py-0.5 text-xs font-semibold text-teal-800">
            {phase.phase}
          </span>
          <h4 className="mt-2 text-lg font-semibold text-gray-900">{phase.name}</h4>
        </div>
        <p className="text-gray-600">{phase.description}</p>
        {phase.usersTested && (
          <p className="text-sm font-medium text-teal-600">
            {phase.usersTested} users tested
          </p>
        )}
        {phase.image && (
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <Image
              src={phase.image}
              alt={phase.imageAlt || phase.name}
              width={800}
              height={450}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 700px"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function FeatureCard({ feature, index }: { feature: CaseStudyItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-100">
        <svg className="h-5 w-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h4 className="mb-2 font-semibold text-gray-900">{feature.title}</h4>
      <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
    </motion.div>
  );
}

function ArchLayerCard({ layer, index }: { layer: ArchitectureLayer; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-xl border-l-4 border-teal-500 bg-gray-50 p-6"
    >
      <h4 className="font-semibold text-gray-900">{layer.name}</h4>
      <p className="mt-1 text-sm font-medium text-teal-600">{layer.tech}</p>
      <p className="mt-3 text-sm leading-relaxed text-gray-600">{layer.details}</p>
    </motion.div>
  );
}

/* ─── Main component ─── */

/**
 * CaseStudyPage
 *
 * Full editorial-style case study page. Renders all sections based on
 * CaseStudyData with scroll-triggered Framer Motion animations.
 *
 * Uses Tailwind teal classes inline for project-specific theming.
 */
export default function CaseStudyPage({ data }: { data: CaseStudyData }) {
  return (
    <>
      <CaseStudyNav />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 pt-24 pb-32 sm:pt-32 sm:pb-40">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          {/* Course badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-teal-100 backdrop-blur-sm">
              {data.hero.course} · {data.hero.institution}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {data.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mt-4 max-w-2xl text-lg text-teal-100/90 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            {data.subtitle}
          </motion.p>

          {/* Meta pills */}
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {[
              { label: 'Role', value: data.hero.role },
              { label: 'Duration', value: data.hero.duration },
              { label: 'Team', value: data.hero.teamSize },
            ].map((pill) => (
              <span
                key={pill.label}
                className="rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"
              >
                <span className="font-medium text-teal-200">{pill.label}:</span> {pill.value}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {data.hero.githubUrl && (
              <a
                href={data.hero.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50"
              >
                Source Code
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
            {data.hero.demoUrl && (
              <a
                href={data.hero.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Watch Demo
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </motion.div>
        </div>

        {/* Hero image overlapping into next section */}
        <div className="mx-auto -mb-24 mt-12 max-w-5xl px-6 sm:-mb-32 sm:mt-16 sm:px-8">
          <motion.div
            className="overflow-hidden rounded-xl shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <Image
              src={data.hero.image}
              alt={data.hero.imageAlt}
              width={1200}
              height={675}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* ── Overview ── */}
      <CaseStudySection className="bg-white px-6 pt-32 pb-16 sm:px-8 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading>Overview</SectionHeading>
          <p className="mb-10 max-w-3xl text-lg leading-relaxed text-gray-600">
            {data.overview.summary}
          </p>

          {/* Stats grid */}
          <div className="mb-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {data.overview.stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>

          {/* Tech stack */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.overview.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </CaseStudySection>

      {/* ── Problem ── */}
      <CaseStudySection className="bg-teal-50/50 px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading>The Problem</SectionHeading>

          <blockquote className="mb-8 border-l-4 border-teal-500 pl-5 text-xl leading-relaxed text-gray-700 italic sm:text-2xl">
            {data.problem.statement}
          </blockquote>

          <p className="mb-8 max-w-3xl text-gray-600">{data.problem.context}</p>

          {/* Pain points */}
          <div className="mb-10 grid gap-4 sm:grid-cols-2">
            {data.problem.painPoints.map((point, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm text-red-600" aria-hidden="true">
                  !
                </span>
                <p className="text-sm text-gray-700">{point}</p>
              </div>
            ))}
          </div>

          {/* Journey map */}
          {data.problem.journeyMapImage && (
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <Image
                src={data.problem.journeyMapImage}
                alt={data.problem.journeyMapAlt || 'User journey map'}
                width={1200}
                height={600}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 900px"
              />
            </div>
          )}
        </div>
      </CaseStudySection>

      {/* ── Design Process ── */}
      {data.designProcess && (
        <CaseStudySection className="bg-white px-6 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Design Process</SectionHeading>
            <p className="mb-10 max-w-3xl text-gray-600">{data.designProcess.description}</p>

            <div className="ml-1 sm:ml-4">
              {data.designProcess.phases.map((phase, i) => (
                <TimelinePhase key={phase.name} phase={phase} index={i} />
              ))}
            </div>
          </div>
        </CaseStudySection>
      )}

      {/* ── Solution ── */}
      <CaseStudySection className="bg-teal-50/50 px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading>The Solution</SectionHeading>
          <p className="mb-10 max-w-3xl text-gray-600">{data.solution.description}</p>

          {/* Feature cards */}
          <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.solution.features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>

          {/* Screenshots */}
          {data.solution.screenshots && data.solution.screenshots.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {data.solution.screenshots.map((screenshot) => (
                <div key={screenshot.src} className="space-y-2">
                  <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={600}
                      height={400}
                      className="h-auto w-full object-cover"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />
                  </div>
                  {screenshot.caption && (
                    <p className="text-center text-sm text-gray-500">{screenshot.caption}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </CaseStudySection>

      {/* ── Architecture ── */}
      <CaseStudySection className="bg-white px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading>Architecture</SectionHeading>
          <p className="mb-10 max-w-3xl text-gray-600">{data.architecture.description}</p>

          <div className="grid gap-5 sm:grid-cols-2">
            {data.architecture.layers.map((layer, i) => (
              <ArchLayerCard key={layer.name} layer={layer} index={i} />
            ))}
          </div>
        </div>
      </CaseStudySection>

      {/* ── Accessibility ── */}
      {data.accessibility && (
        <CaseStudySection className="bg-teal-50/50 px-6 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Accessibility</SectionHeading>

            {/* Highlight badges */}
            <div className="mb-8 flex flex-wrap gap-4">
              <div className="rounded-xl border border-teal-200 bg-white px-6 py-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-teal-600">{data.accessibility.level}</p>
                <p className="text-sm text-gray-500">Compliance Level</p>
              </div>
              <div className="rounded-xl border border-teal-200 bg-white px-6 py-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-teal-600">{data.accessibility.lighthouseScore}</p>
                <p className="text-sm text-gray-500">Lighthouse Score</p>
              </div>
              <div className="rounded-xl border border-teal-200 bg-white px-6 py-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-teal-600">0</p>
                <p className="text-sm text-gray-500">axe Violations</p>
              </div>
            </div>

            {/* Feature checklist */}
            <ul className="space-y-3">
              {data.accessibility.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-gray-700">
                  <svg className="mt-1 h-4 w-4 shrink-0 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </CaseStudySection>
      )}

      {/* ── Results & Impact ── */}
      <CaseStudySection className="bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Results & Impact
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-teal-300" />
          </div>

          <p className="mb-12 max-w-3xl text-lg text-teal-100/90">{data.results.description}</p>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-12">
            {data.results.metrics.map((metric, i) => (
              <ResultMetric key={metric.label} stat={metric} index={i} />
            ))}
          </div>
        </div>
      </CaseStudySection>

      {/* ── Team ── */}
      {data.team && (
        <CaseStudySection className="bg-white px-6 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>The Team</SectionHeading>

            <div className="grid gap-5 sm:grid-cols-3">
              {data.team.members.map((member) => (
                <div
                  key={member.name}
                  className={cn(
                    'rounded-xl border p-6',
                    member.name.includes('Priyanka')
                      ? 'border-teal-300 bg-teal-50'
                      : 'border-gray-200 bg-gray-50'
                  )}
                >
                  <h4 className="font-semibold text-gray-900">{member.name}</h4>
                  <p className="mt-1 text-sm font-medium text-teal-600">{member.role}</p>
                  {member.contributions && (
                    <p className="mt-3 text-sm text-gray-600">{member.contributions}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CaseStudySection>
      )}

      {/* ── Reflection ── */}
      <CaseStudySection className="bg-teal-50/50 px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading>Reflection</SectionHeading>

          <div className="mb-10 space-y-4">
            {data.reflection.lessons.map((lesson, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-semibold text-teal-700">
                  {i + 1}
                </span>
                <p className="text-gray-700">{lesson}</p>
              </div>
            ))}
          </div>

          {data.reflection.whatIdDoDifferently && (
            <div className="rounded-xl border border-teal-200 bg-white p-6 shadow-sm">
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-teal-600">
                What I&apos;d Do Differently
              </h4>
              <p className="text-gray-600 italic">{data.reflection.whatIdDoDifferently}</p>
            </div>
          )}

          {/* Bottom navigation */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-teal-200 pt-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
            >
              <span aria-hidden="true">←</span> Back to Home
            </Link>
            <Link
              href="/work"
              className="flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
            >
              View All Work <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </CaseStudySection>

      {/* ── Footer ── */}
      <Footer />
    </>
  );
}
