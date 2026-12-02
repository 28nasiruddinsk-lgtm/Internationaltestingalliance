import { img } from './images';
import { news } from './news';
import { site, siteUrl } from './site';

// Structured data (JSON-LD) per page, on top of the Organization schema in app/layout.tsx,
// the BreadcrumbList on inner pages and the FAQPage that each FAQ section adds itself.

const org = { '@type': 'Organization', name: site.name, url: siteUrl, logo: `${siteUrl}/images/logo-ita.png` };
const abs = (src: string) => `${siteUrl}${src.replace(/^https?:\/\/[^/]+/, '')}`;

// "14 November 2026" → 2026-11-14; a month alone ("October 2026") → the 1st of that month
export const isoDate = (d: string) => {
  const t = Date.parse(/^\d/.test(d) ? `${d} UTC` : `1 ${d} UTC`);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
};

export const websiteSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: `${siteUrl}/` };

const services: Record<string, [name: string, description: string]> = {
  'exam-management': ['Exam management', 'Planning, venues, candidate checks and reporting for examinations, from the first call to the final report.'],
  'exam-venues': ['Secure exam venues', 'Standardised exam centres with controlled entry, CCTV and locked storage for papers.'],
  'technology-driven-solutions': ['Technology and quality assurance', 'Digital ID and QR checks, session logs and incident records that leave a clear audit trail for every examination.'],
  'professional-invigilation': ['Professional invigilation', 'Trained, impartial invigilators who check candidates in, supervise the room and report every sitting.'],
};

// 9 cities ITA works in; the posting is freelance, so it is listed for each
const cities = ['Karachi', 'Hyderabad', 'Lahore', 'Islamabad', 'Rawalpindi', 'Gujranwala', 'Multan', 'Faisalabad', 'Gilgit'];

export function pageSchemas(path: string): object[] {
  const out: object[] = [];
  const service = services[path];
  if (service) {
    out.push({
      '@context': 'https://schema.org', '@type': 'Service', name: service[0], description: service[1], provider: org,
      areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Country', name: 'United Arab Emirates' }],
      url: `${siteUrl}/${path}/`,
    });
  }
  const item = path.startsWith('news/') && news.find((n) => `news/${n.slug}` === path);
  if (item) {
    out.push({
      '@context': 'https://schema.org', '@type': 'NewsArticle', headline: item.title, datePublished: isoDate(item.date),
      image: [abs(img(item.image))], publisher: org, author: org, mainEntityOfPage: `${siteUrl}/${path}/`,
    });
  }
  // keep only while recruitment is open
  if (path === 'careers') {
    out.push({
      '@context': 'https://schema.org', '@type': 'JobPosting', title: 'Invigilator',
      description: 'Freelance invigilators for ITA examination sessions in Pakistan, 2026–27 examination cycle. Set up the venue, check candidates and ID, read instructions and keep timing, supervise the room, handle exam materials securely and report any irregularity. Minimum 14 years of education; compulsory online training and assessment.',
      datePosted: '2026-12-02', employmentType: ['CONTRACTOR', 'PART_TIME'], hiringOrganization: org,
      jobLocation: cities.map((c) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: c, addressCountry: 'PK' } })),
      directApply: true, url: `${siteUrl}/careers/`,
    });
  }
  return out;
}
