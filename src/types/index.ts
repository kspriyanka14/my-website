/**
 * Type definitions for the portfolio website
 */

/**
 * Work category for filtering
 */
export type WorkCategory = 'frontend' | 'backend' | 'fullstack' | 'aiml' | 'desktop' | 'mobile' | 'devops' | 'uiux';

/**
 * Work item data structure
 */
export interface Work {
  /** URL-friendly identifier */
  slug: string;
  /** Work title */
  title: string;
  /** Short description for cards (< 150 words) */
  shortDescription: string;
  /** Featured description for homepage showcase (falls back to shortDescription) */
  featuredDescription?: string;
  /** Full description for modal (multi-paragraph) */
  fullDescription: string;
  /** Path to main image in /public/images/work/ */
  mainImage: string;
  /** GitHub repository URL */
  githubUrl?: string;
  /** Live deployment URL */
  liveUrl?: string;
  /** Case study page route (e.g. '/case-study/peer-tutor-connect') */
  caseStudyUrl?: string;
  /** Complete list of technologies used */
  techStack: string[];
  /** Top technologies shown on card (1–5 items) */
  topTech: string[];
  /** Categories for filtering */
  category: WorkCategory[];
  /** Show on home page featured section */
  featured: boolean;
  /** Sort order (lower = first) */
  order: number;
}

/**
 * Timeline item for the about page journey sections
 * Used for experience, education, and certifications
 */
export interface TimelineItem {
  /** Display year (e.g., '2025', 'Now') */
  year: string;
  /** Role, degree, or paper title */
  title: string;
  /** Company, institution, or publisher */
  company: string;
  /** Optional link for the company/institution/DOI */
  companyUrl?: string;
  /** Conversational description */
  description: string;
  /** Highlight with accent color (use for current/active items) */
  highlight?: boolean;
}

/**
 * Social link data structure
 */
export interface SocialLink {
  /** Platform name */
  name: string;
  /** Full URL */
  url: string;
  /** Icon identifier */
  icon: string;
  /** Show prominently on main pages */
  primary: boolean;
  /** Display username (e.g., "kspriyanka14", "@priyanka") */
  username: string;
  /** Text to display on contact page button (e.g., "github.com/kspriyanka14") */
  displayText: string;
  /** Order for contact page display (lower = first) */
  displayOrder: number;
}

/**
 * Navigation item
 */
export interface NavItem {
  /** Display label */
  label: string;
  /** Route path */
  href: string;
}

/**
 * Home page description section content
 */
export interface DescriptionContent {
  /** First phrase line (animated word-by-word) */
  phrase1: string;
  /** Second phrase line (animated word-by-word) */
  phrase2: string;
  /** First right-side paragraph */
  rightText1: string;
  /** Second right-side paragraph */
  rightText2: string;
  /** CTA button text */
  buttonText: string;
  /** CTA button link */
  buttonLink: string;
}

/**
 * Footer section content
 */
export interface FooterContent {
  /** Job seeking message displayed in footer */
  jobSeekingMessage: string;
  /** Skills tagline (e.g., "UI/UX Design • User Research • Product Design • Full Stack") */
  tagline: string;
  /** Contact button text */
  contactButtonText: string;
  /** Copyright additional text */
  copyrightText: string;
  /** Year the site was first published */
  copyrightStartYear: number;
}

/**
 * Case study stat metric displayed in a grid
 */
export interface CaseStudyStat {
  /** Display value (e.g. "81s", "34", "100") */
  value: string;
  /** Metric label (e.g. "Avg Response Time") */
  label: string;
  /** Optional detail text (e.g. "Down from 24 to 48 hours") */
  detail?: string;
}

/**
 * Case study item (pain point, feature, architecture layer, etc.)
 */
export interface CaseStudyItem {
  /** Item title */
  title: string;
  /** Item description */
  description: string;
}

/**
 * Design process phase/iteration
 */
export interface DesignPhase {
  /** Phase label (e.g. "Low-Fidelity", "High-Fidelity v1") */
  phase: string;
  /** Phase title (e.g. "Paper Prototypes") */
  name: string;
  /** Phase description */
  description: string;
  /** Number of users tested in this phase */
  usersTested?: number;
  /** Optional image path */
  image?: string;
  /** Image alt text */
  imageAlt?: string;
}

/**
 * Case study team member
 */
export interface TeamMember {
  /** Full name */
  name: string;
  /** Role/title */
  role: string;
  /** Key contributions */
  contributions?: string;
}

/**
 * Architecture layer with technology details
 */
export interface ArchitectureLayer {
  /** Layer name (e.g. "Frontend", "Backend API") */
  name: string;
  /** Technology stack for this layer */
  tech: string;
  /** Detailed description */
  details: string;
}

/**
 * Complete case study data structure.
 * Flexible enough for design-focused (Peer Tutor) and engineering-focused (FileTrace) case studies.
 */
export interface CaseStudyData {
  /** URL-friendly identifier */
  slug: string;
  /** Project title */
  title: string;
  /** Subtitle/tagline */
  subtitle: string;

  /** Hero section */
  hero: {
    role: string;
    duration: string;
    teamSize: string;
    course: string;
    institution: string;
    image: string;
    imageAlt: string;
    githubUrl?: string;
    liveUrl?: string;
    demoUrl?: string;
  };

  /** Overview section */
  overview: {
    summary: string;
    stats: CaseStudyStat[];
    techStack: string[];
  };

  /** Problem section */
  problem: {
    statement: string;
    context: string;
    painPoints: string[];
    journeyMapImage?: string;
    journeyMapAlt?: string;
  };

  /** Design process (optional — design-focused projects) */
  designProcess?: {
    description: string;
    phases: DesignPhase[];
  };

  /** Solution section */
  solution: {
    description: string;
    features: CaseStudyItem[];
    screenshots?: { src: string; alt: string; caption?: string }[];
  };

  /** Architecture section */
  architecture: {
    description: string;
    layers: ArchitectureLayer[];
  };

  /** Accessibility section (optional) */
  accessibility?: {
    level: string;
    lighthouseScore: number;
    features: string[];
  };

  /** Results & impact */
  results: {
    description: string;
    metrics: CaseStudyStat[];
  };

  /** Team (optional) */
  team?: {
    members: TeamMember[];
  };

  /** Reflection & lessons learned */
  reflection: {
    lessons: string[];
    whatIdDoDifferently?: string;
  };
}

/* ── Peer-Tutor Connect Revamped Case Study Types ── */

/** Video hero section data */
export interface CaseStudyVideoHero {
  title: string;
  hook: string;
  videoEmbedUrl: string;
}

/** Points/list — either numbered or bullet, with optional per-item titles */
export interface ContentPoints {
  numbered?: boolean;
  items: { title?: string; description: string }[];
}

/** Base content block — used by Research tabs, Design Principles tabs, Reflection */
export interface ContentBlock {
  title: string;
  paragraphs: string[];
  points?: ContentPoints;
  links?: { label: string; url: string }[];
  conclusion?: string;
}

/** Tab content extending ContentBlock with tab metadata */
export interface TabContentItem extends ContentBlock {
  id: string;
  label: string;
}

/** Research section data */
export interface CaseStudyResearch {
  sectionTitle: string;
  tabs: TabContentItem[];
}

/** Persona data */
export interface CaseStudyPersona {
  name: string;
  demographics: string;
  imageSrc: string;
  imageAlt: string;
  keyQuote: string;
  paragraphs: string[];
  points?: string[];
}

/** User story data */
export interface CaseStudyUserStory {
  title: string;
  paragraphs: string[];
}

/** User research section data */
export interface CaseStudyUserResearch {
  sectionTitle: string;
  persona: CaseStudyPersona;
  userStory: CaseStudyUserStory;
  storyboard: {
    imageSrc: string;
    imageAlt: string;
    description?: string;
  };
}

/** Image for carousels */
export interface CarouselImage {
  src: string;
  alt: string;
  caption?: string;
}

/** Prototype iteration data */
export interface PrototypeIteration {
  id: string;
  label: string;
  title: string;
  description: string;
  images: CarouselImage[];
  usersTested: number;
  keyChanges?: string[];
  userFeedback?: string[];
  link?: { label: string; url: string };
}

/** Prototyping section data */
export interface CaseStudyPrototyping {
  sectionTitle: string;
  paperPrototype: PrototypeIteration;
  medFiPrototype: PrototypeIteration;
  hiFiIterations: PrototypeIteration[];
}

/** Result metric card data */
export interface ResultMetricCard {
  value: string;
  label: string;
  detail?: string;
}

/** Design results section data */
export interface CaseStudyDesignResults {
  sectionTitle: string;
  principlesTabs: TabContentItem[];
  results: {
    title: string;
    description: string;
    metrics?: ResultMetricCard[];
    iterationComparison?: {
      metric: string;
      iteration1: string;
      iteration2: string;
      iteration3: string;
      improvement: string;
    }[];
  };
  reflection: ContentBlock;
}

/** Complete revamped Peer-Tutor Connect case study data */
export interface PeerTutorCaseStudyData {
  slug: string;
  title: string;
  subtitle: string;
  videoHero: CaseStudyVideoHero;
  research: CaseStudyResearch;
  userResearch: CaseStudyUserResearch;
  prototyping: CaseStudyPrototyping;
  designResults: CaseStudyDesignResults;
}

/**
 * Personal/bio data
 */
export interface PersonalInfo {
  /** Full name */
  name: string;
  /** Job title/role */
  title: string;
  /** Short tagline */
  tagline: string;
  /** Extended bio for about page */
  fullBio: string;
  /** Contact email */
  email: string;
  /** Location */
  location: string;
  /** Profile image path */
  profileImage: string;
  /** About page image path */
  aboutImage: string;
  /** Home page description section */
  description: DescriptionContent;
  /** Footer section content */
  footer: FooterContent;
}
