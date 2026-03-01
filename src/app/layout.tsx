import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Animations from './animations';
import Header from '@/components/layout/Header';


const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Priyanka K S',
  description:
    'Product Designer / UI/UX Designer & Researcher. Building user-centered digital experiences with thoughtful design.',
  keywords: [
    'Product Designer',
    'UI/UX Designer',
    'User Experience',
    'User Research',
    'Full Stack Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Figma',
    'Web Developer',
    'Priyanka Kavali Subramanyam',
  ],
  authors: [{ name: 'Priyanka Kavali Subramanyam' }],
  creator: 'Priyanka Kavali Subramanyam',
  metadataBase: new URL('https://priyankaks.com'),
  alternates: {
    canonical: 'https://priyankaks.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://priyankaks.com',
    siteName: 'Priyanka K S',
    title: 'Priyanka K S',
    description:
      'Product Designer / UI/UX Designer & Researcher. Building accessible, user-centered digital experiences with clean code and thoughtful design.',
    images: [
      {
        url: '/images/og/default.png',
        width: 1200,
        height: 630,
        alt: 'Priyanka K S Portfolio',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Priyanka K S',
    description:
      'Product Designer / UI/UX Designer & Researcher. Building accessible, user-centered digital experiences with clean code and thoughtful design.',
    images: ['/images/og/default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#141414',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`overflow-x-hidden ${inter.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Priyanka Kavali Subramanyam',
              jobTitle: 'Product Designer / UI/UX Designer & Researcher',
              url: 'https://priyankaks.com',
              email: 'mailto:priyankaks0114@gmail.com',
              sameAs: [
                'https://github.com/kspriyanka14',
                'https://www.linkedin.com/in/priyankaks0114',
                'https://www.instagram.com/priyanshi_k_s',
              ],
              knowsAbout: [
                'UI/UX Design',
                'User Research',
                'Product Design',
                'Full Stack Development',
                'React',
                'Next.js',
                'TypeScript',
                'Accessibility',
                'Design Thinking',
              ],
            }),
          }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Animations>
          <Header />
          <main
            id="main-content"
            className="flex flex-col bg-background text-foreground"
          >
            {children}
          </main>
        </Animations>
      </body>
    </html>
  );
}
