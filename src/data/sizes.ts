export type DumpsterSize = {
  yards: 15 | 20 | 30;
  name: string;
  href: string;
  price: number;
  dimensions: string;
  /** Compact L × W × H in feet */
  dimsShort: string;
  includes: string;
  tons: number;
  /** "Holds the equivalent of…" figure from each size page */
  loads: string;
  /** One-line summary for compact UI (size finder, header menu) */
  summary: string;
  image: string;
  imageAlt: string;
  goodFor: string[];
};

export const sizes: DumpsterSize[] = [
  {
    yards: 15,
    name: '15-Yard Dumpster',
    href: '/dumpsters/15-yard-dumpster-rentals/',
    price: 425,
    dimensions: '16′ long x 8′ wide x 3 1/2′ tall',
    dimsShort: '16 × 8 × 3½ ft',
    includes: 'Includes 1.5 Tons & 14 Days',
    tons: 1.5,
    loads: '4–5 pickup truck loads',
    summary: 'Cleanouts, small remodels, yard waste and roofing jobs',
    image: '2025/02/15-yard-1-1.jpg',
    imageAlt: '15-Yard Dumpster for rent',
    goodFor: ['Small Renovations', 'Home Cleanup Projects', 'Yard Waste Cleanup', 'Roofing Shingles'],
  },
  {
    yards: 20,
    name: '20-Yard Dumpster',
    href: '/dumpsters/20-yard-dumpster-rental/',
    price: 525,
    dimensions: '16′ long x 8′ wide x 5 1/2′ tall',
    dimsShort: '16 × 8 × 5½ ft',
    includes: 'Includes 2 Tons & 14 Days',
    tons: 2,
    loads: '6–7 pickup truck loads',
    summary: 'Kitchen and bath remodels, moves and multi-room cleanouts',
    image: '2025/02/20-yard.jpg',
    imageAlt: '20-yard dumpster for rent',
    goodFor: ['Mid-Size Renovations', 'Moving or Downsizing', 'Spring Cleaning', 'Large Landscaping Jobs'],
  },
  {
    yards: 30,
    name: '30-Yard Dumpster',
    href: '/dumpsters/30-yard-dumpster-rental/',
    price: 595,
    dimensions: '20′ long x 8′ wide x 6 1/2′ tall',
    dimsShort: '20 × 8 × 6½ ft',
    includes: 'Includes 3 Tons & 14 Days',
    tons: 3,
    loads: '9–10 pickup truck loads',
    summary: 'Major renovations, construction, demolition and commercial work',
    image: '2025/02/30-yard-2.jpg',
    imageAlt: '30-yard dumpster for rent',
    goodFor: ['Large Renovations', 'Construction Jobs', 'Demolition Projects', 'Commercial Projects'],
  },
];

/** Which size a /dumpsters/<slug>/ size page is about (type pages have none). */
export const sizeBySlug: Record<string, DumpsterSize> = {
  '15-yard-dumpster-rentals': sizes[0],
  '20-yard-dumpster-rental': sizes[1],
  '30-yard-dumpster-rental': sizes[2],
};

/** Fees beyond the base price, from the Terms & Conditions. */
export const extraFees = [
  { label: 'Extra weight', value: '$140 / ton', note: 'Over the included tonnage, prorated to the exact weight. We don’t round up.' },
  { label: 'Extra days', value: '$10 / day', note: 'After the 14 days included with every rental.' },
  { label: 'Tires', value: '$125 each', note: 'Per tire loaded without our written approval. Call us first if you have tires.' },
  { label: 'Dead run', value: '$125', note: 'If we can’t deliver for reasons outside our control, like a blocked or unsafe spot.' },
  { label: 'Late cancellation', value: '$100', note: 'Cancelling with less than 24 hours’ notice.' },
];
