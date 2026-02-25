/**
 * Data Layer Index
 *
 * Re-exports all data and helper functions for easy importing.
 *
 * @example
 * import { work, socialLinks, personalInfo, navLinks } from '@/data';
 */

// Work
export {
  work,
  getAllWork,
  getFeaturedWork,
  getAllCategories,
  categoryLabels,
} from './work';

// Social Links
export {
  socialLinks,
  getPrimarySocialLinks,
  getFooterSocialLinks,
  getContactPageLinks,
} from './social';

// Personal Info
export { personalInfo } from './personal';

// Navigation
export { navLinks } from './navigation';

// About page
export {
  getExperienceTimeline,
  getEducationTimeline,
  getCertificationsTimeline,
} from './about';

// Case Studies
export {
  peerTutorData,
  getPeerTutorData,
  getAllCaseStudySlugs,
} from './case-studies';
