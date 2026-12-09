/**
 * Structured data (JSON-LD), built as one connected @graph per page.
 *
 * Follows Google Search Central guidance:
 * - One LocalBusiness entity with a stable @id that every other node points at,
 *   instead of repeating the business on each page.
 * - Only facts that are visible on the site (hours, address, map pin). No
 *   aggregateRating: Google does not show review stars for a business rating
 *   itself, and the 5.0 Google rating shown on the site comes from Google Maps,
 *   which may not be marked up. The Google profile and BBB profile are linked
 *   through sameAs instead.
 * - Size pages describe the dumpster as a Product offered for rent (Offer with
 *   businessFunction LeaseOut), which is what the visitor is paying for.
 * - Service, area and project-type pages describe a Service with its area served.
 * - No sitelinks SearchAction (retired by Google in 2024) and no fake locations
 *   per town (one real address, many areas served).
 */
import { site } from '../data/site';
import { sizes, extraFees, type DumpsterSize } from '../data/sizes';
import { areaCards } from '../data/areas';
import { people, type Person } from '../data/people';

type Node = Record<string, unknown>;

export const abs = (path: string) => new URL(path, site.url + '/').href;
export const ids = {
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
  logo: `${site.url}/#logo`,
  person: (p: Person) => abs(`/about/#${p.slug}`),
  webpage: (url: string) => `${url}#webpage`,
  product: (href: string) => `${abs(href)}#product`,
  service: (url: string) => `${url}#service`,
};

const maryland = { '@type': 'State', name: 'Maryland', sameAs: 'https://en.wikipedia.org/wiki/Maryland' };

/** Wikipedia pages that identify each place served, so search engines know which Towson or Essex is meant. */
const wiki = (title: string) => `https://en.wikipedia.org/wiki/${title}`;
const placeWiki: Record<string, string> = {
  Baltimore: 'Baltimore',
  'Baltimore County': 'Baltimore_County,_Maryland',
  'Harford County': 'Harford_County,_Maryland',
  Towson: 'Towson,_Maryland',
  Essex: 'Essex,_Maryland',
  'Middle River': 'Middle_River,_Maryland',
  Parkville: 'Parkville,_Maryland',
  'Bel Air': 'Bel_Air,_Maryland',
  Dundalk: 'Dundalk,_Maryland',
  Rosedale: 'Rosedale,_Maryland',
  'Perry Hall': 'Perry_Hall,_Maryland',
  Edgewood: 'Edgewood,_Maryland',
  Aberdeen: 'Aberdeen,_Maryland',
};

const place = (name: string): Node => {
  const sameAs = placeWiki[name] ? { sameAs: wiki(placeWiki[name]) } : {};
  if (name === 'Baltimore') return { '@type': 'City', name: 'Baltimore', ...sameAs, containedInPlace: maryland };
  if (/County/.test(name)) return { '@type': 'AdministrativeArea', name: `${name}, Maryland`, ...sameAs, containedInPlace: maryland };
  return { '@type': 'City', name: `${name}, Maryland`, ...sameAs, containedInPlace: maryland };
};

/** Places for a service-area card; "Essex / Middle River" is two places. */
export const placesFor = (name: string): Node[] => name.split(' / ').map(place);
const areasServed = areaCards.flatMap((a) => placesFor(a.name));

/** A size as listed inside an offer: described inline, so no page points at a Product it doesn't contain. */
const sizeOffered = (s: DumpsterSize): Node => ({
  '@type': 'Service',
  name: `${s.yards} yard roll-off dumpster rental`,
  serviceType: 'Roll-off dumpster rental',
  url: abs(s.href),
});

const tons = (t: number) => `${t} ${t === 1 ? 'ton' : 'tons'}`;
const fee = (label: string) => extraFees.find((f) => f.label === label)!.value;

export function personNode(p: Person): Node {
  return {
    '@type': 'Person',
    '@id': ids.person(p),
    name: p.name,
    jobTitle: p.jobTitle,
    description: p.bio,
    url: abs('/about/'),
    worksFor: { '@id': ids.business },
    knowsAbout: p.knowsAbout,
    ...(p.sameAs ? { sameAs: p.sameAs } : {}),
  };
}

/** The business, the founder and the website: present on every page. */
export function siteGraph({ logoUrl, imageUrl }: { logoUrl: string; imageUrl: string }): Node[] {
  const founder = people.brady;
  return [
    {
      '@type': 'LocalBusiness',
      '@id': ids.business,
      name: site.name,
      alternateName: ['Roger That Roll-Off', 'Roger That Roll Off Dumpster Rental'],
      legalName: site.legalName,
      description: site.tagline,
      url: abs('/'),
      logo: { '@type': 'ImageObject', '@id': ids.logo, url: logoUrl, contentUrl: logoUrl, caption: site.name },
      image: [imageUrl],
      telephone: '+1-' + site.phone,
      email: site.email,
      foundingDate: String(site.founded),
      founder: { '@id': ids.person(founder) },
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: 'US',
      },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
      hasMap: site.google.mapsUrl,
      openingHoursSpecification: site.hours
        .filter((h) => h.opens)
        .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayOfWeek, opens: h.opens, closes: h.closes })),
      areaServed: areasServed,
      priceRange: `$${sizes[0].price}-$${sizes[sizes.length - 1].price}`,
      currenciesAccepted: 'USD',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-' + site.phone,
        email: site.email,
        contactType: 'customer service',
        areaServed: 'US-MD',
        availableLanguage: 'English',
      },
      // Hybrid: plain service terms, entity-linked topics, and the county
      // registration/inspection compliance that sets the fleet apart.
      knowsAbout: [
        'Roll-off dumpster rental',
        { '@type': 'Thing', name: 'Dumpster', sameAs: 'https://en.wikipedia.org/wiki/Dumpster' },
        { '@type': 'Thing', name: 'Construction waste', sameAs: 'https://en.wikipedia.org/wiki/Construction_waste' },
        'Construction debris removal',
        'Home cleanouts',
        'Roofing debris disposal',
        'Yard waste removal',
        'Baltimore County roll-off container registration and inspection',
        'Harford County roll-off container registration and inspection',
        { '@type': 'AdministrativeArea', name: 'Baltimore County, Maryland', sameAs: 'https://en.wikipedia.org/wiki/Baltimore_County,_Maryland' },
        { '@type': 'AdministrativeArea', name: 'Harford County, Maryland', sameAs: 'https://en.wikipedia.org/wiki/Harford_County,_Maryland' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Roll-off dumpster rentals',
        itemListElement: sizes.map((s) => ({
          '@type': 'Offer',
          itemOffered: sizeOffered(s),
          price: s.price.toFixed(2),
          priceCurrency: 'USD',
          url: abs(s.href),
        })),
      },
      sameAs: [...site.social.map((s) => s.href), site.google.mapsUrl, site.bbb.url],
    },
    personNode(founder),
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: abs('/'),
      name: site.name,
      alternateName: 'Roger That Roll-Off',
      publisher: { '@id': ids.business },
      inLanguage: 'en-US',
    },
  ];
}

export type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage' | 'ItemPage';

export function webPageNode(opts: {
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  type?: PageType;
  mainEntity?: string;
  about?: string;
  breadcrumb?: boolean;
}): Node {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': ids.webpage(opts.url),
    url: opts.url,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': ids.website },
    about: { '@id': opts.about ?? ids.business },
    primaryImageOfPage: { '@type': 'ImageObject', url: opts.imageUrl },
    inLanguage: 'en-US',
    ...(opts.breadcrumb ? { breadcrumb: { '@id': `${opts.url}#breadcrumb` } } : {}),
    ...(opts.mainEntity ? { mainEntity: { '@id': opts.mainEntity } } : {}),
  };
}

/** A dumpster size, offered for rent. */
export function sizeProductNode(size: DumpsterSize, imageUrl: string): Node {
  const [l, w, h] = size.dimsShort.replace(/\s*ft$/, '').split('×').map((n) => n.trim().replace('½', '.5'));
  const ft = (v: string) => ({ '@type': 'QuantitativeValue', value: Number(v), unitCode: 'FOT', unitText: 'ft' });
  return {
    '@type': 'Product',
    '@id': ids.product(size.href),
    name: `${size.yards} Yard Roll-Off Dumpster Rental`,
    description: `${size.yards} yard roll-off dumpster for rent in the Greater Baltimore area. ${size.dimsShort.replace('½', '.5')}, holds about ${size.loads}. Price includes delivery, pickup, disposal of up to ${tons(size.tons)} and 14 days on site.`,
    image: [imageUrl],
    url: abs(size.href),
    category: 'Roll-off dumpster rental',
    brand: { '@id': ids.business },
    depth: ft(l),
    width: ft(w),
    height: ft(h),
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Capacity', value: size.yards, unitText: 'cubic yards' },
      { '@type': 'PropertyValue', name: 'Weight included', value: size.tons, unitText: 'tons' },
      { '@type': 'PropertyValue', name: 'Rental period included', value: 14, unitText: 'days' },
      { '@type': 'PropertyValue', name: 'Extra weight', value: fee('Extra weight') },
      { '@type': 'PropertyValue', name: 'Extra days', value: fee('Extra days') },
    ],
    offers: {
      '@type': 'Offer',
      url: abs(size.href),
      price: size.price.toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
      eligibleDuration: { '@type': 'QuantitativeValue', value: 14, unitCode: 'DAY' },
      areaServed: areasServed,
      seller: { '@id': ids.business },
    },
  };
}

/** A service (project type, town, or the dumpster hub). */
export function serviceNode(opts: { url: string; name: string; serviceType: string; description: string; area?: Node[] }): Node {
  return {
    '@type': 'Service',
    '@id': ids.service(opts.url),
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: opts.url,
    provider: { '@id': ids.business },
    areaServed: opts.area ?? areasServed,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: sizes[0].price.toFixed(2),
      highPrice: sizes[sizes.length - 1].price.toFixed(2),
      offerCount: sizes.length,
      offers: sizes.map((s) => ({
        '@type': 'Offer',
        name: `${s.yards} yard dumpster rental`,
        price: s.price.toFixed(2),
        priceCurrency: 'USD',
        url: abs(s.href),
        itemOffered: sizeOffered(s),
      })),
    },
  };
}

const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export function faqNode(url: string, items: { q: string; a: string }[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    isPartOf: { '@id': ids.webpage(url) },
    mainEntity: items.map((i) => ({ '@type': 'Question', name: plain(i.q), acceptedAnswer: { '@type': 'Answer', text: plain(i.a) } })),
  };
}

export function breadcrumbNode(url: string, items: { label: string; href?: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: c.href ? abs(c.href) : url,
    })),
  };
}
