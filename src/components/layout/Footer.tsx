'use client';

import Link from 'next/link';
import { cn, getCurrentYear } from '@/lib/utils';
import Magnetic from '@/components/animations/magnetic';
import { SocialIcon } from '@/components/icons/SocialIcons';
import { getPrimarySocialLinks, personalInfo } from '@/data';

/**
 * Footer Component
 *
 * Site footer with copyright, tagline, and social links.
 * Common across all pages.
 *
 * @example
 * <Footer />
 */
export default function Footer() {
  const primaryLinks = getPrimarySocialLinks();
  const currentYear = getCurrentYear();

  return (
    <footer
      className={cn(
        'border-t border-border',
        'bg-background text-foreground',
        'px-5 py-12 lg:px-8 lg:py-16'
      )}
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          {/* Left - Tagline */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-warm">
              {personalInfo.name.split(' ')[0]}
            </h2>
            <p className="max-w-xs text-muted-foreground">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Center - Quick Links */}
          <nav className="space-y-4" aria-label="Footer navigation">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Work', href: '/work' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Magnetic>
                    <Link
                      href={link.href}
                      className={cn(
                        'inline-block text-muted-foreground hover:text-warm',
                        'transition-colors duration-200',
                        'focus-visible:outline-none focus-visible:text-warm'
                      )}
                    >
                      {link.label}
                    </Link>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right - Social Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Connect
            </h3>
            <ul className="flex gap-4">
              {primaryLinks.map((link) => (
                <li key={link.name}>
                  <Magnetic>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'flex h-10 w-10 items-center justify-center',
                        'rounded-full bg-muted text-muted-foreground',
                        'hover-bg-amber-gradient hover:text-primary-foreground',
                        'transition-colors duration-200',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
                      )}
                      aria-label={`Visit ${link.name}`}
                    >
                      <SocialIcon name={link.icon} />
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover-text-amber-gradient"
                aria-label={`Email ${personalInfo.email}`}
              >
                {personalInfo.email}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="shrink-0 text-xs text-muted-foreground/60">
            Built with Next.js, Tailwind CSS & GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}

