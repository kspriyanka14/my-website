import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

export const metadata: Metadata = {
  title: 'About | Priyanka K S',
  description:
    'Learn about Priyanka Kavali Subramanyam, Product Designer, UI/UX Designer & Researcher.',
  alternates: {
    canonical: 'https://priyankaks.com/about',
  },
  openGraph: {
    title: 'About | Priyanka K S',
    description:
      'Experience, education, and certifications of Priyanka Kavali Subramanyam.',
    url: 'https://priyankaks.com/about',
  },
};

export default function AboutLayout({ children }: PropsWithChildren) {
  return <>{children}</>;
}
