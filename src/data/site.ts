export const site = {
  name: 'Roger That Roll Off',
  legalName: 'Roger That Roll Off LLC',
  url: 'https://rogerthatrolloff.com',
  phone: '410-638-9673',
  phoneDisplay: '(410) 638-9673',
  phoneHref: 'tel:+14106389673',
  // The live site masks this behind CleanTalk ("co*****@**************ff.com").
  // Confirm before launch.
  email: 'contact@rogerthatrolloff.com',
  address: {
    street: '11 Ann Ave',
    city: 'Essex',
    region: 'MD',
    postalCode: '21221',
  },
  /** From the Google Business Profile pin. */
  geo: { latitude: 39.3153725, longitude: -76.4530423 },
  founded: 2017,
  /** Office hours. Used in the footer, on /contact/ and in the structured data. */
  hours: [
    { label: 'Monday to Friday', time: '7 am to 4 pm', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '16:00' },
    { label: 'Saturday', time: '7 am to noon', dayOfWeek: ['Saturday'], opens: '07:00', closes: '12:00' },
    { label: 'Sunday', time: 'Closed', dayOfWeek: [], opens: '', closes: '' },
  ],
  /**
   * Google Business Profile rating, shown as social proof (not marked up as
   * structured data: Google does not allow ratings copied from Google Maps).
   * Update the count from time to time.
   */
  google: {
    rating: '5.0',
    count: 118,
    reviewsUrl:
      'https://www.google.com/maps/place/Roger+That+Roll-Off,+LLC/@39.3153725,-76.4530423,17z/data=!4m8!3m7!1s0x89c7fd05c018b625:0x3da82af80c17463!8m2!3d39.3153725!4d-76.4530423!9m1!1b1!16s%2Fg%2F11jm68dpxh',
    mapsUrl: 'https://maps.google.com/?cid=277678017327756387',
  },
  /** Shown in the trust bar, footer, About page and FAQs. */
  licensedInsured: 'Fully licensed and insured',
  /** BBB rating. The business is rated A+ but is not BBB Accredited, so never say "accredited". */
  bbb: {
    rating: 'A+',
    url: 'https://www.bbb.org/us/md/essex/profile/dumpster-service/roger-that-roll-off-llc-0011-90376422',
  },
  tagline:
    'Locally owned and operated dumpster rental service in Maryland, offering transparent pricing, various dumpster sizes, same/next day deliveries, and eco-friendly options.',
  social: [
    { label: 'Facebook', href: 'https://facebook.com/RogerThatRollOffLLC/', color: 'bg-[#1877f2]' },
    { label: 'Google', href: 'https://g.co/kgs/WhsA8R1', color: 'bg-[#ea4335]' },
    { label: 'Instagram', href: 'https://www.instagram.com/rogerthatrolloff/', color: 'bg-[#e1306c]' },
  ],
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Dumpsters',
    href: '/dumpsters/',
    children: [
      { label: '15 Yard Dumpsters', href: '/dumpsters/15-yard-dumpster-rentals/' },
      { label: '20 Yard Dumpsters', href: '/dumpsters/20-yard-dumpster-rental/' },
      { label: '30 Yard Dumpsters', href: '/dumpsters/30-yard-dumpster-rental/' },
      { label: 'Residential Dumpster Rentals', href: '/dumpsters/residential-dumpster-rentals/' },
      { label: 'Commercial Dumpster Rentals', href: '/dumpsters/commercial-dumpster-rentals/' },
      { label: 'Construction Dumpster Rentals', href: '/dumpsters/construction-dumpster-rentals/' },
    ],
  },
  { label: 'Service Areas', href: '/service-areas/' },
  { label: 'Roll-Off Blog', href: '/roll-off-blog/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** Order of the "Service Areas" column in the footer. */
export const footerAreas = [
  'dumpster-rental-baltimore',
  'dumpster-rental-dundalk',
  'dumpster-rental-towson',
  'dumpster-rental-rosedale',
  'dumpster-rental-essex-middle-river',
  'dumpster-rental-perry-hall',
  'dumpster-rental-parkville',
  'dumpster-rental-edgewood',
  'dumpster-rental-bel-air',
  'dumpster-rental-aberdeen',
];

/**
 * Forms. The WordPress site posted to Kadence Blocks via admin-ajax; a static
 * site needs a form backend. Set PUBLIC_FORM_ENDPOINT (Formspree, Basin,
 * Web3Forms, a Netlify/Cloudflare function…) — the forms POST there and then
 * redirect to the matching thank-you page.
 */
export const forms = {
  endpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
};

/** SurvCart booking widget: any element with class "booking-track" opens it. */
export const survcart = {
  config: {
    id: 'Fb7QhSlVsAe2AAsjstks',
    selectors: [
      {
        default: true,
        id: 'i2LhjTyApPBUFGsbMa1U',
        configId: 'kI0zPi8r51yhKA3FOJ4i',
        classes: 'booking-track',
        workflowId: '8l4BflAN5oigtocbcTG3',
        tokens: ['Book Now'],
      },
    ],
    embedName: 'Embed Configuration 1',
    staged: false,
    companyId: 'qwvWhHEgvZKzneMVK9f2',
  },
};
