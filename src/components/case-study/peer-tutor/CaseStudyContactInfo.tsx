'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { personalInfo, getFooterSocialLinks } from '@/data';
import { SocialIcon } from '@/components/icons/SocialIcons';
import Magnetic from '@/components/animations/magnetic';
import CaseStudyPillButton from './CaseStudyPillButton';

/**
 * CaseStudyContactInfo
 *
 * Teal-themed footer for the Peer-Tutor Connect case study page.
 * Replicates the main site's ContactInfo layout (profile image, job-seeking
 * message, email link, pill button, tagline, social icons, copyright) but
 * replaces all amber colors with teal equivalents.
 */
export default function CaseStudyContactInfo() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end end'],
  });

  // Scroll-based transforms — content slides up from behind previous section
  const y = useTransform(scrollYProgress, [0, 1], [-500, 0]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const xRight = useTransform(scrollYProgress, [0, 1], [100, 0]);

  const { name, email, profileImage, footer } = personalInfo;
  const { jobSeekingMessage, tagline, contactButtonText, copyrightText, copyrightStartYear } =
    footer;
  const socialLinks = getFooterSocialLinks();
  const currentYear = new Date().getFullYear();
  const copyrightYears =
    currentYear === copyrightStartYear
      ? `${copyrightStartYear}`
      : `${copyrightStartYear}-${currentYear}`;

  return (
    <motion.div
      style={{ y }}
      ref={container}
      className="relative flex min-h-screen flex-col items-center bg-background px-6 pt-32 pb-24 text-white will-change-transform backface-hidden transform-gpu"
    >
      <div className="flex min-h-full w-[90%] flex-1 flex-col items-center pt-[100px] sm:pt-[150px]">
        {/* Top content */}
        <div className="flex flex-col items-center">
          {/* Profile picture */}
          <div className="pb-6">
            <div className="relative h-20 w-20 overflow-hidden rounded-full sm:h-[100px] sm:w-[100px]">
              <Image
                src={profileImage}
                alt={name}
                fill
                className="object-cover"
                priority
                sizes="100px"
              />
            </div>
          </div>

          {/* Message text */}
          <div className="max-w-3xl pb-8 text-center">
            <p className="text-base leading-relaxed text-white md:text-lg">
              {jobSeekingMessage}
            </p>
          </div>

          {/* Email and Button */}
          <div className="flex flex-col items-center gap-4">
            {/* Email — slides from left, teal hover */}
            <motion.div style={{ x: xLeft }} className="will-change-transform transform-gpu">
              <a
                href={`mailto:${email}`}
                className="hover-text-teal-gradient inline-block rounded-full border border-border px-4 py-1.5 text-base text-white transition-colors hover:border-teal-400 sm:px-5 sm:py-2 sm:text-lg"
                aria-label={`Send email to ${email}`}
              >
                {email}
              </a>
            </motion.div>

            {/* Pill button — slides from right, teal gradient with GSAP sweep */}
            <motion.div style={{ x: xRight }} className="will-change-transform transform-gpu">
              <CaseStudyPillButton href="/contact">
                {contactButtonText}
              </CaseStudyPillButton>
            </motion.div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-auto w-full pt-12 sm:pt-16">
          {/* Horizontal line */}
          <div className="w-full border-b border-border" />

          {/* Footer info section — Tagline | Social Icons | Copyright */}
          <div className="mt-8 flex w-full flex-col items-center gap-8 text-center sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            {/* Tagline — LEFT */}
            <p className="flex-1 text-sm text-muted-foreground sm:text-left">{tagline}</p>

            {/* Social Icons — CENTER, teal hover */}
            <div className="flex flex-1 items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <Magnetic key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-bg-teal-gradient flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-label={`Visit ${link.name}`}
                  >
                    <SocialIcon name={link.icon} className="h-5 w-5" />
                  </a>
                </Magnetic>
              ))}
            </div>

            {/* Copyright — RIGHT */}
            <div className="flex flex-1 flex-col items-center gap-0.5 sm:items-end">
              <p className="text-sm text-muted-foreground">
                &copy; {copyrightYears} {name}
              </p>
              <p className="text-xs text-muted-foreground/60">{copyrightText}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
