import { Sections } from '@/components/sections';
import { home } from '@/data/pages';
import { websiteSchema } from '@/data/schema';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <Sections list={home} path="" />
    </>
  );
}
