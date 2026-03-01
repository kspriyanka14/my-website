import type { Work, WorkCategory } from '@/types';

/**
 * All work data
 *
 * Work items are ordered by the `order` field (lower = first)
 * Featured items appear on the home page
 */
export const work: Work[] = [
  {
    slug: 'peer-tutor-connect',
    title: 'Peer-Tutor Connect',
    shortDescription:
      'A peer tutoring platform that cuts the typical 24 to 48 hour wait for academic help down to minutes through course-specific forums. Designed through an iterative, human-centered process with multiple rounds of user testing.',
    featuredDescription:
      'A peer tutoring platform that cuts the typical 24 to 48 hour wait for academic help down to minutes through course-specific forums. Designed through an iterative, human-centered process starting with user research into how students actually seek help, followed by five prototype rounds, from paper sketches to a medium-fidelity Figma mockup to three high-fidelity builds. Each version was tested with real users (31 participants total), with feedback directly shaping the next iteration.',
    fullDescription: `Peer-Tutor Connect is a peer tutoring platform where students help each other with coursework through course-specific discussion forums. Students in online courses often face 24 to 48 hour delays when reaching out through emails, Canvas messages, or office hours. This platform brings that wait time down to minutes by connecting classmates who can answer questions directly.

Students log in and see forums for each course they are enrolled in. They can post questions, respond to others in threaded conversations, mark responses as helpful, and resolve questions once they get the answer they need. Anonymous posting is available for anyone who feels uncomfortable asking publicly. The platform also has a notification system that lets students know when someone responds to their question.

The design went through five prototype iterations: a low-fidelity paper prototype, a medium-fidelity Figma mockup, and three rounds of high-fidelity working builds, each tested with 8-10 real users. Feedback was collected through both qualitative and quantitative metrics, and every round directly shaped the next version. The final iteration reduced average question response time by 71%.

The application meets WCAG 2.2 AAA guidelines, scoring 100 out of 100 on Lighthouse accessibility with zero issues in axe DevTools and full keyboard and screen reader support verified through VoiceOver. The project was also evaluated against Nielsen's 10 usability heuristics and Maeda's Laws of Simplicity.

The frontend is built with React, Vite, and Tailwind CSS, and the backend runs on Node.js with Express and MongoDB, with Jest and Supertest for testing.`,
    mainImage: '/images/work/peer-tutor-connect/peertutorconnect.webp',
    githubUrl: 'https://github.com/kspriyanka14/peer-tutor-connect',
    caseStudyUrl: '/case-study/peer-tutor-connect',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Axios',
      'Node.js',
      'Express',
      'MongoDB',
      'express-session',
      'express-validator',
      'bcrypt',
      'Helmet',
      'Jest',
      'Supertest',
    ],
    topTech: ['MERN Stack', 'HCI'],
    category: ['fullstack', 'uiux'],
    featured: true,
    order: 1,
  },
  {
    slug: 'filetrace',
    title: 'FileTrace',
    shortDescription:
      'An audit-first file management platform that gives you complete visibility into how your files are used and shared. Upload, share, organize, rename, delete, every action gets logged with who did it, when, and from where.',
    fullDescription: `FileTrace is an audit-first file management platform that gives you complete visibility into how your files are accessed and shared.

You can upload and organize files into categories like Personal, Work, Documents, or Archive. Sharing works two ways: generate a public link for anyone to access, or share directly with another user by username or email. Both sharing methods support configurable expiration times, download limits, and can be revoked at any point.

The audit trail records every action taken on your files. Uploads, downloads, renames, shares, category changes, deletions, and even failed attempts to access expired links. Each entry logs who performed the action, when it happened, their IP address, and their location.

The frontend uses React with Vite and Tailwind CSS, and the backend is built with Node.js, Express, and MongoDB Atlas. The whole backend is containerized with Docker and deployed on AWS. EC2 runs the server, S3 handles file storage (encrypted with AES-256) and frontend hosting, and CloudFront handles CDN distribution. CI/CD pipelines run on both GitHub Actions and GitLab CI, with Trivy and npm audit scanning for vulnerabilities on every run.`,
    mainImage: '/images/work/filetrace/filetrace.webp',
    githubUrl: 'https://github.com/kspriyanka14/filetrace',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Axios',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'Zod',
      'JWT',
      'bcrypt',
      'Helmet',
      'AWS EC2',
      'AWS S3',
      'CloudFront',
      'CloudWatch',
      'Docker',
      'GitHub Actions',
      'GitLab CI',
      'Trivy',
      'Vitest',
    ],
    topTech: ['MERN Stack', 'AWS', 'Docker', 'CI/CD'],
    category: ['fullstack', 'devops'],
    featured: false,
    order: 2,
  },
    {
    slug: 'strava-lite',
    title: 'Strava Lite',
    shortDescription:
      'A Strava-inspired workout tracker that lets you log workouts, send friend requests, and keep up with your friends\' activities. Track duration, distance, and activity type for each session, and browse your friends\' feeds once connected.',
    fullDescription: `Strava Lite is a workout tracking app where you can log activities, connect with friends, and see what everyone has been up to. It started as a course project at Stevens and grew into a full-stack application.

You can log workouts across eight activity types including running, cycling, swimming, walking, hiking, yoga, gym, and a general "other" category. Each entry tracks duration, distance, date, and optional notes. The friend system lets you send requests to other users, accept or reject incoming ones, and browse your friends' recent workouts once connected. Your profile page shows your stats like total workouts and total friends.

The frontend uses React with Vite and Tailwind CSS, and Framer Motion handles UI animations. The backend runs on Flask with PostgreSQL hosted on Neon, using JWT tokens for authentication and bcrypt for password hashing.`,
    mainImage: '/images/work/strava-lite/stravalite.webp',
    githubUrl: 'https://github.com/kspriyanka14/strava-lite',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'Axios', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'bcrypt'],
    topTech: ['React', 'Flask', 'PostgreSQL'],
    category: ['fullstack'],
    featured: true,
    order: 3,
  },
  {
    slug: 'personal-website',
    title: 'Personal Website',
    shortDescription:
      'The website you are looking at right now. Originally built with React and Vite, then rebuilt from scratch using Next.js for fast performance, server-side rendering, and SEO.',
    fullDescription: `This is the site you are currently browsing. It was originally a static site built with React and Vite, and was later rebuilt from the ground up using Next.js with the App Router. TypeScript handles type safety across the codebase, and Tailwind CSS is used for all styling.

Animations are split across two libraries. GSAP with ScrollTrigger powers scroll-driven effects like the letter collision on page heroes and parallax sections. Framer Motion handles component-level transitions like page enters, filter animations, and modal overlays. Lenis provides the smooth scrolling foundation underneath.

The site is fully responsive across all screen sizes, built for fast performance, and follows WCAG 2.2 AAA accessibility standards.

All content lives in separate TypeScript data files, so adding a new project or updating a bio is just editing a file without touching any components. The site deploys automatically to Vercel whenever code is pushed to the main branch on GitHub.`,
    mainImage: '/images/work/personal-website/personalwebsite.webp',
    liveUrl: 'https://priyankaks.com',
    githubUrl: 'https://github.com/kspriyanka14/my-website',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'GSAP',
      'Framer Motion',
      'Lenis',
      'Vercel',
    ],
    topTech: ['Next.js', 'React', 'TypeScript'],
    category: ['frontend'],
    featured: false,
    order: 4,
  },
  {
    slug: 'smart-posture-monitoring',
    title: 'Smart Posture Monitoring, AKA Ducktor',
    shortDescription:
      'A desktop app that monitors your posture through your webcam and nudges you when you start slouching. Includes customizable break reminders and posture-improving exercises. All processing runs locally on your machine.',
    fullDescription: `Smart Posture Monitoring (also called Ducktor) is a desktop application that helps you maintain healthy posture while working at your computer. It uses your webcam to monitor how you are sitting and sends a notification when it detects slouching or poor alignment.

The app was built during the Quack Hacks hackathon using Electron for the desktop framework and TensorFlow.js with the MoveNet model for real-time pose estimation. All detection runs locally on your machine, so no webcam data is sent to any server.

Along with posture monitoring, the app includes customizable break reminders at intervals you set and a carousel of simple exercises like chest releases, shoulder rolls, and spine stretches. Notifications use a duck theme to keep things light.`,
    mainImage: '/images/work/smart-posture-monitoring/ducktor.webp',
    githubUrl: 'https://github.com/kspriyanka14/ducktor-smart-posture-monitoring-system',
    techStack: [
      'Electron',
      'TensorFlow.js',
      'MoveNet',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Node.js',
    ],
    topTech: ['Electron', 'TensorFlow.js', 'JavaScript'],
    category: ['aiml', 'desktop'],
    featured: true,
    order: 5,
  },
];

/** Returns all work items sorted by display order (ascending). */
export function getAllWork(): Work[] {
  return [...work].sort((a, b) => a.order - b.order);
}

/** Returns featured work items for the home page, sorted by order. */
export function getFeaturedWork(): Work[] {
  return work.filter((w) => w.featured).sort((a, b) => a.order - b.order);
}

/** Returns all unique categories present across work items. */
export function getAllCategories(): WorkCategory[] {
  const categories = new Set<WorkCategory>();
  work.forEach((w) => w.category.forEach((c) => categories.add(c)));
  return Array.from(categories);
}

/**
 * Category display names
 */
export const categoryLabels: Record<WorkCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  fullstack: 'Full Stack',
  aiml: 'AI/ML',
  desktop: 'Desktop',
  mobile: 'Mobile',
  devops: 'DevOps',
  uiux: 'UI/UX',
};
