/**
 * Typed access to the page data migrated from WordPress
 * (src/data/areas/*.json and src/data/dumpsters/*.json).
 */
type Img = { src: string; alt: string } | null;

export type AreaSection =
  | { type: 'hero'; h1: string; subheading: string | null; body: string; image: Img }
  | { type: 'sizes'; eyebrow?: string | null; heading: string }
  | { type: 'partner'; eyebrow?: string | null; name: string; body: string; url: string; bg: string | null }
  | { type: 'local'; heading: string; subheading: string; body: string; image: Img; callout?: { title: string; body: string } }
  | { type: 'features'; items: { title: string; html: string }[] }
  | { type: 'rich'; eyebrow?: string | null; heading: string; html: string }
  | { type: 'reviews'; heading: string }
  | { type: 'gallery'; heading: string; images: { src: string; alt: string; caption?: string | null }[] }
  | { type: 'more'; eyebrow?: string | null; heading: string; body: string }
  | { type: 'nearby'; areas: string[]; labels: string[] }
  | { type: 'faq'; eyebrow?: string | null; heading: string; items: { q: string; a: string }[] }
  | { type: 'cta'; eyebrow?: string | null; heading: string; body: string };

export type DumpsterSection =
  | { type: 'hero'; h1: string; subheading: string | null; body: string; image?: Img }
  | { type: 'projects'; heading: string; items: string[]; notes: string[]; detailsHeading: string }
  | { type: 'steps'; eyebrow: string; heading: string; items: { title: string; html: string }[] }
  | { type: 'why'; heading: string; items: string[]; image: Img }
  | { type: 'sizes'; heading: string }
  | { type: 'different'; eyebrow: string; heading: string; body: string; image: Img }
  | { type: 'features'; items: { title: string; html: string }[] }
  | { type: 'pricing'; heading: string; body: string }
  /** Long-form guide section: heading on the left, article text on the right */
  | { type: 'article'; id?: string; eyebrow?: string; heading: string; html: string }
  | { type: 'faq'; eyebrow?: string; heading: string; items: { q: string; a: string }[] }
  | { type: 'quicknav' };

export type PageData<S> = {
  slug: string;
  title: string;
  meta: { title: string; description: string; ogImage: string };
  sections: S[];
};

const areaFiles = import.meta.glob<PageData<AreaSection>>('/src/data/areas/*.json', { eager: true, import: 'default' });
const dumpsterFiles = import.meta.glob<PageData<DumpsterSection>>('/src/data/dumpsters/*.json', { eager: true, import: 'default' });

export const areaPages = Object.values(areaFiles);
export const dumpsterPages = Object.values(dumpsterFiles);

/** Turn an og:image URL from WordPress into an uploads key. */
export const ogKey = (url: string) => {
  const m = url.match(/wp-content\/uploads\/(.+)$/);
  return m ? m[1].replace(/-\d+x\d+(\.\w+)$/, '$1') : undefined;
};
