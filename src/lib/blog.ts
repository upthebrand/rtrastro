import type { CollectionEntry } from 'astro:content';

export const categories = {
  'customer-of-the-month': { name: 'Customer of the Month', description: 'Every month we spotlight a Baltimore-area business we roll with: contractors, roofers, remodelers, landscapers and restaurants.' },
  'dumpster-tips': { name: 'Dumpster Tips', description: 'Advice for planning, placing and loading your roll-off dumpster, from picking the right size to getting your driveway ready.' },
} as const;

export type CategorySlug = keyof typeof categories;

/** Matches the WordPress permalink: /roll-off-blog/<category>/<slug>/ */
export const postUrl = (p: CollectionEntry<'blog'>) => `/roll-off-blog/${p.data.category}/${p.id}/`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
