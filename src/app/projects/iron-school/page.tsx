import type { Metadata } from 'next';
import { CaseStudyPage } from '../../../components/case-study';
import { SiteFooter } from '../../../components/site-footer';
import { SiteHeader } from '../../../components/site-header';
import { ironSchool } from '../../../data/case-studies/iron-school';

const TITLE = 'Iron School — Case study · Hassine Helmi';
const DESCRIPTION =
  'Iron School: a school management platform with a web admin for staff and an iOS and Android app for parents, built on NestJS, React and React Native.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/iron-school/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/projects/iron-school/',
    type: 'article',
    images: [{ url: '/img/iron-school-cover-1920.webp', width: 1920, height: 1320, alt: 'Iron School' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/img/iron-school-cover-1920.webp'],
  },
};

export default function IronSchoolPage() {
  return (
    <>
      <SiteHeader page="case-study" />
      <CaseStudyPage study={ironSchool} />
      <SiteFooter />
    </>
  );
}
