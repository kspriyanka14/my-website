'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import PillButton from '@/components/animations/pillButton';
import { getAllWork } from '@/data';
import { cn } from '@/lib/utils';
import type { Work } from '@/types';

const fadeIn = {
  initial: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.5 } },
  closed: { opacity: 0, transition: { duration: 0.5 } },
};

const slideUp = {
  initial: { opacity: 0, y: 20 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.1 * i },
  }),
  closed: { opacity: 0, y: 20, transition: { duration: 0.5 } },
};

function ProjectShowcase({ project, first }: { project: Work; first: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-100px' });

  return (
    <section
      ref={ref}
      className={cn('px-8 py-6 sm:px-20 sm:py-10', first && 'pt-0 sm:pt-0')}
      aria-label={`Featured project: ${project.title}`}
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
        {/* Image */}
        <motion.div
          className="overflow-hidden rounded-xl shadow-lg md:flex-1"
          variants={fadeIn}
          initial="initial"
          animate={inView ? 'open' : 'closed'}
        >
          <div className="relative aspect-video">
            <Image
              src={project.mainImage}
              alt={`${project.title} application interface`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>

        {/* Text + CTA */}
        <div className="md:flex-1">
          <motion.p
            className="mb-6 font-light leading-relaxed text-card-foreground sm:text-lg lg:text-xl"
            variants={slideUp}
            custom={0}
            initial="initial"
            animate={inView ? 'open' : 'closed'}
          >
            {project.featuredDescription || project.shortDescription}
          </motion.p>
          <motion.div
            variants={slideUp}
            custom={1}
            initial="initial"
            animate={inView ? 'open' : 'closed'}
          >
            <Link href={project.caseStudyUrl!}>
              <PillButton>View Case Study</PillButton>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * FeaturedProjects
 *
 * Homepage section showcasing projects that have case studies.
 * Pulls data from work.ts — no hardcoded content.
 */
export default function FeaturedProjects() {
  const projectsWithCaseStudies = getAllWork().filter((w) => w.caseStudyUrl);

  return (
    <div className="relative z-10 bg-card text-card-foreground">
      {projectsWithCaseStudies.map((project, i) => (
        <ProjectShowcase key={project.slug} project={project} first={i === 0} />
      ))}

      {/* View All Work button */}
      <div className="flex w-full justify-center px-8 pb-8 pt-4 sm:px-20 sm:pb-16 sm:pt-6">
        <Link href="/work">
          <PillButton>View All My Work</PillButton>
        </Link>
      </div>
    </div>
  );
}
