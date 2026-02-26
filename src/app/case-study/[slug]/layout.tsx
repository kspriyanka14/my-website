import type { Metadata } from 'next';
import { getAllCaseStudySlugs, getPeerTutorData } from '@/data';

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (slug === 'peer-tutor-connect') {
    const data = getPeerTutorData();
    const title = `${data.title} | Priyanka K S`;
    const description = data.subtitle;

    return {
      title,
      description,
      alternates: {
        canonical: `https://priyankaks.com/case-study/${slug}`,
      },
      openGraph: {
        title,
        description,
        url: `https://priyankaks.com/case-study/${slug}`,
        type: 'article',
      },
      twitter: {
        title,
        description,
      },
    };
  }

  return { title: 'Case Study | Priyanka K S' };
}

export default function CaseStudyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
