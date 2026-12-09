/** Card data for every service area, in the order of the /service-areas/ hub. */
export type AreaCard = {
  slug: string;
  name: string;
  /** Short label used in "More About …" buttons */
  short: string;
  blurb: string;
  image: string;
  alt: string;
};

export const areaCards: AreaCard[] = [
  { slug: 'dumpster-rental-baltimore', name: 'Baltimore', short: 'Baltimore', blurb: 'A city of history and hustle, where the harbor meets hardworking people.', image: '2025/02/photo-1611316491868-a683302aa917.jpeg', alt: 'Baltimore Inner Harbor skyline' },
  { slug: 'harford-county', name: 'Harford County', short: 'Harford Co.', blurb: 'Where small-town charm meets modern growth, from farmland to thriving communities.', image: '2025/07/20210728-DJI_0215-Edit.webp', alt: 'Aerial view of Harford County' },
  { slug: 'dumpster-rental-towson', name: 'Towson', short: 'Towson', blurb: 'A mix of old charm and new energy, home to students, businesses, and history.', image: '2025/02/photo-1723716034997-b6ee60d8771d.jpeg', alt: 'Cathedral in Towson' },
  { slug: 'dumpster-rental-essex-middle-river', name: 'Essex / Middle River', short: 'Essex', blurb: 'Once an aviation hub, now a mix of waterfront homes and suburban sprawl.', image: '2025/02/EssexMonolith.jpg', alt: 'Essex monolith' },
  { slug: 'dumpster-rental-parkville', name: 'Parkville', short: 'Parkville', blurb: 'A place where family homes, small businesses, and community still matter.', image: '2025/02/parkville-maryland.jpg', alt: 'Parkville Maryland School' },
  { slug: 'dumpster-rental-bel-air', name: 'Bel Air', short: 'Bel Air', blurb: 'Small-town charm with a growing pulse, where history meets progress.', image: '2025/02/bel-air.jpeg', alt: 'Main Street in Bel Air' },
  { slug: 'baltimore-county-dumpster-rental', name: 'Baltimore County', short: 'Baltimore Co.', blurb: 'Diverse communities, from bustling suburbs to historic neighborhoods.', image: '2025/07/AdobeStock_751095871.jpeg', alt: 'Baltimore County Maryland' },
  { slug: 'dumpster-rental-dundalk', name: 'Dundalk', short: 'Dundalk', blurb: 'Built on shipyards and steel, Dundalk stays true to its blue-collar roots.', image: '2025/02/Dundalk-Maryland.jpg', alt: 'Dundalk Maryland Parade' },
  { slug: 'dumpster-rental-rosedale', name: 'Rosedale', short: 'Rosedale', blurb: 'A quiet suburb with deep local pride, just a short drive from the city.', image: '2025/02/2022-08-25.jpg', alt: 'Angel Park in Rosedale Maryland' },
  { slug: 'dumpster-rental-perry-hall', name: 'Perry Hall', short: 'Perry Hall', blurb: 'A small town with a mix of homes and businesses, right off of US-1.', image: '2025/02/Perry-Hall-Sign-2021.jpg', alt: 'Perry Hall Community Sign' },
  { slug: 'dumpster-rental-edgewood', name: 'Edgewood', short: 'Edgewood', blurb: 'A military town with strong roots, built by those who serve and work hard.', image: '2025/02/Northbound_view_Edgewood_MARC_station.jpg', alt: 'MARC Train Station at Edgewood Maryland' },
  { slug: 'dumpster-rental-aberdeen', name: 'Aberdeen', short: 'Aberdeen', blurb: 'There’s more to Aberdeen than the Proving Grounds. There’s a strong sense of community.', image: '2025/02/aberdeen-maryland.jpg', alt: 'Mayor of Aberdeen Maryland planting a tree' },
];

export const areaBySlug = Object.fromEntries(areaCards.map((a) => [a.slug, a]));
export const areaByName = Object.fromEntries(areaCards.map((a) => [a.name.toLowerCase(), a]));

/** The six cities featured on the home page, in order. */
export const homeAreas = [
  'dumpster-rental-baltimore',
  'dumpster-rental-towson',
  'dumpster-rental-essex-middle-river',
  'dumpster-rental-dundalk',
  'dumpster-rental-bel-air',
  'dumpster-rental-parkville',
];
