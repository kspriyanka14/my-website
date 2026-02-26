'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { getPeerTutorData } from '@/data';
import PeerTutorCaseStudy from '@/components/case-study/peer-tutor/PeerTutorCaseStudy';

export default function CaseStudyRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  // Peer-Tutor Connect uses the revamped page
  if (slug === 'peer-tutor-connect') {
    const data = getPeerTutorData();
    return <PeerTutorCaseStudy data={data} />;
  }

  // No other case studies exist yet
  notFound();
}
