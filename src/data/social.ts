import type { SocialLink } from '@/types';

/**
 * Social media and professional links
 * displayOrder determines position on contact page (lower = first)
 */
export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/kspriyanka14',
    icon: 'github',
    primary: true,
    username: 'kspriyanka14',
    displayText: 'github.com/kspriyanka14',
    displayOrder: 3,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/priyankaks0114',
    icon: 'linkedin',
    primary: true,
    username: 'priyankaks0114',
    displayText: 'linkedin.com/in/priyankaks0114',
    displayOrder: 2,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/priyanshi_k_s',
    icon: 'instagram',
    primary: true,
    username: 'priyanshi_k_s',
    displayText: 'instagram.com/priyanshi_k_s',
    displayOrder: 4,
  },
];

/**
 * Get primary social links (for footer, contact highlights)
 */
export function getPrimarySocialLinks(): SocialLink[] {
  return socialLinks.filter((link) => link.primary);
}

/**
 * Get footer social links (GitHub, LinkedIn, Instagram)
 */
export function getFooterSocialLinks(): SocialLink[] {
  const footerNames = ['GitHub', 'LinkedIn', 'Instagram'];
  return socialLinks.filter((link) => footerNames.includes(link.name));
}

/**
 * Get all social links sorted by displayOrder for contact page
 */
export function getContactPageLinks(): SocialLink[] {
  return [...socialLinks].sort((a, b) => a.displayOrder - b.displayOrder);
}
