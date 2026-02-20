import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

export const metadata: Metadata = {
  title: 'Work | Priyanka K S',
  description:
    'Explore projects designed and built by Priyanka Kavali Subramanyam, from user research and prototyping to full-stack development.',
  alternates: {
    canonical: 'https://priyankaks.com/work',
  },
  openGraph: {
    title: 'Work | Priyanka K S',
    description:
      'Projects and work by Priyanka Kavali Subramanyam.',
    url: 'https://priyankaks.com/work',
  },
};

export default function WorkLayout({ children }: PropsWithChildren) {
  return <>{children}</>;
}
