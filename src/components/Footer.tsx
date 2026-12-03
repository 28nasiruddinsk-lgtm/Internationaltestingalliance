import Link from 'next/link';
import { site } from '@/data/site';
import { img } from '@/data/images';
import { Wrap } from './ui';

// simple brand marks, drawn in the footer's text colour
const socialIcons = {
  Instagram: 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 2.1c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.6a4.1 4.1 0 1 1 0 8.2 4.1 4.1 0 0 1 0-8.2zm0 2.1a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm5.2-3.4a1 1 0 1 1 0 1.9 1 1 0 0 1 0-1.9z',
  Facebook: 'M13.5 21.9v-8.3h2.8l.4-3.2h-3.2V8.3c0-.9.3-1.6 1.6-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8v8.3h3.4z',
  LinkedIn: 'M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z',
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white/85">
      <Wrap className="pb-10 pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <img loading="lazy" decoding="async" src={img('logoW')} alt={site.name} className="h-20 w-auto" />
            <p className="mt-5 max-w-[320px] text-[14px] leading-relaxed">
              Independent examination delivery and invigilation. A subsidiary of International Testing Services.
            </p>
            <h3 className="mb-3 mt-8 text-[15px] font-semibold text-white">Offices</h3>
            <ul className="space-y-2 text-[14px]">
              {site.offices.map((o) => <li key={o}>{o}</li>)}
              <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            </ul>
            <ul className="mt-6 flex gap-3" aria-label="ITA on social media">
              {site.social.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-navy">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={socialIcons[name]} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {site.footer.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 text-[15px] font-semibold text-white">{col.title}</h3>
              <ul className="space-y-2.5 text-[14px]">
                {col.links.map(([label, href]) => (
                  <li key={label}><Link href={href} className="hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-[12.5px] text-white/70">
          <span>© {new Date().getFullYear()} International Testing Alliance · {site.ibccRef}</span>
          <span className="flex gap-5">
            {site.legal.map(([label, href]) => <Link key={label} href={href} className="hover:text-white">{label}</Link>)}
          </span>
        </div>
      </Wrap>
    </footer>
  );
}
