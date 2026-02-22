import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

export const metadata: Metadata = {
  title: 'Contact | Priyanka K S',
  description:
    'Get in touch with Priyanka Kavali Subramanyam. Email, social links, and more.',
  alternates: {
    canonical: 'https://priyankaks.com/contact',
  },
  openGraph: {
    title: 'Contact | Priyanka K S',
    description:
      'Contact and social links for Priyanka Kavali Subramanyam.',
    url: 'https://priyankaks.com/contact',
  },
};

export default function ContactLayout({ children }: PropsWithChildren) {
  return <>{children}</>;
}
