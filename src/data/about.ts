import type { TimelineItem } from '@/types';

/**
 * About Page Data
 *
 * All content for the about page journey sections.
 * To update content, edit the arrays below.
 */

/**
 * Work experience (newest first)
 */
const experienceData: TimelineItem[] = [
  {
    year: '2025',
    title: "Master's Peer Mentor",
    company: 'Stevens Institute of Technology',
    companyUrl: 'https://www.stevens.edu/',
    description:
      "Provided guidance, support, and advice to incoming master's students as they transitioned into graduate studies. I personally mentored 3 new students throughout their first semester. Met with them bi-weekly to check in, help them navigate academic and campus life, and serve as their first point of contact for connecting with relevant campus resources based on their needs. Also organized and attended campus events designed for new graduate students to help them build connections and expand their peer network.",
  },
];

/**
 * Education (newest first)
 */
const educationData: TimelineItem[] = [
  {
    year: '2025',
    title: 'Master of Science in Computer Science',
    company: 'Stevens Institute of Technology',
    companyUrl: 'https://www.stevens.edu/',
    description:
      "At Stevens, I started with programming, algorithms, and agile. Then I took HCI, and that's what drew me to design. It became my true calling and shaped the direction I want to take my career.",
  },
  {
    year: '2023',
    title: 'Bachelor of Technology in Electronics and Communications Engineering',
    company: 'Sree Vidyanikethan Engineering College',
    companyUrl: 'https://www.svec.education',
    description:
      "During my Bachelor's, I built a strong foundation in engineering fundamentals that set the stage for my graduate studies.",
  },
];

/**
 * Certifications (newest first)
 */
const certificationsData: TimelineItem[] = [
  {
    year: '2026',
    title: 'Google UX Design Professional Certificate',
    company: 'Google',
    companyUrl: 'https://www.coursera.org/account/accomplishments/specialization/UMT0A4EREU40',
    description:
      'Completed the full 7-course program covering design thinking, user research, empathy mapping, problem definition, ideation, storyboarding, wireframing, prototyping (low-fi through high-fi), usability testing, design systems, responsive design, and accessibility.',
  },
];

/** Returns work experience timeline entries */
export function getExperienceTimeline(): TimelineItem[] {
  return experienceData;
}

/** Returns education timeline entries */
export function getEducationTimeline(): TimelineItem[] {
  return educationData;
}

/** Returns certifications timeline entries */
export function getCertificationsTimeline(): TimelineItem[] {
  return certificationsData;
}
