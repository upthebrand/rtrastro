/**
 * People named on the site: Brady on the About page and as the founder in the
 * structured data.
 * Keep bios to facts the business has confirmed.
 */
export type Person = {
  slug: string;
  name: string;
  jobTitle: string;
  bio: string;
  knowsAbout: string[];
  /** Profiles that identify this person (LinkedIn etc.) */
  sameAs?: string[];
};

export const people = {
  brady: {
    slug: 'brady-franz',
    name: 'Brady Franz',
    jobTitle: 'Founder and Owner, Roger That Roll-Off',
    bio: 'Brady Franz started Roger That Roll-Off in Essex, Maryland in 2017 to give Baltimore-area homeowners and contractors a dumpster company that is easy to order from, fairly priced and personal.',
    sameAs: ['https://www.linkedin.com/in/brady-franz-87602427/'],
    knowsAbout: ['Roll-off dumpster rental', 'Debris weight and dumpster sizing', 'Dumpster placement and delivery access', 'Baltimore-area waste disposal rules'],
  },
} satisfies Record<string, Person>;

/** Who writes the Roll-Off Blog. Used as the BlogPosting author in the structured data only (no visible byline). */
export const blogAuthor = {
  slug: 'gary-thorn',
  name: 'Gary Thorn',
  org: { name: 'Up The Brand', url: 'https://upthebrand.com' },
};
