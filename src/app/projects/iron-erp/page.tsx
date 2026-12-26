import type { Metadata } from 'next';
import { CaseStudyPage } from '../../../components/case-study';
import { SiteFooter } from '../../../components/site-footer';
import { SiteHeader } from '../../../components/site-header';
import { ironErp } from '../../../data/case-studies/iron-erp';

const TITLE = 'Iron ERP — Case study · Hassine Helmi';
const DESCRIPTION =
  'Iron ERP: an ERP for a textile trading company, with roll-level stock, ZKTeco attendance and a Claude MCP connector, built on NestJS and React.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects/iron-erp/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/projects/iron-erp/',
    type: 'article',
    images: [{ url: '/img/iron-erp-cover-1920.webp', width: 1920, height: 1200, alt: 'Iron ERP' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/img/iron-erp-cover-1920.webp'],
  },
};

export default function IronErpPage() {
  return (
    <>
      <SiteHeader page="case-study" />
      <CaseStudyPage study={ironErp} />
      <SiteFooter />
    </>
  );
}
