export interface FaqItem {
  question: string;
  answer: string;
}

export const WHY_ZERAPODS = [
  {
    number: '01',
    title: 'Deliberate Industrial Design',
    description:
      'Every enclosure, hinge, and dial is shaped around everyday ergonomics with matte finishes that resist fingerprints and glare.',
  },
  {
    number: '02',
    title: 'Transparent Specifications',
    description:
      'Clear battery capacities, wattage ratings, driver sizes, and exact dimensions are listed on every product page with no guesswork.',
  },
  {
    number: '03',
    title: 'Unified USB-C Ecosystem',
    description:
      'Our earbuds, speakers, power banks, and chargers are designed to share the same cables and travel cases seamlessly.',
  },
  {
    number: '04',
    title: 'Local-First Demo Storefront',
    description:
      'This storefront runs entirely in your browser with saved cart and wishlist state so you can explore the catalog cleanly and privately.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is this a real online store that processes orders?',
    answer:
      'No. This website is a static demonstration storefront for Zerapods. It does not accept real payments, collect card, UPI, or password details, or send orders to a server.',
  },
  {
    question: 'Where are my cart and wishlist items stored?',
    answer:
      'Your shopping cart, wishlist, and light/dark theme preference are stored locally in your browser using localStorage. Clearing your browser site data will reset them.',
  },
  {
    question: 'Are product prices inclusive of taxes?',
    answer:
      'All sample prices are displayed in Indian rupees (₹) for demonstration purposes. Replace these values in src/data/products.ts if you adapt this catalog for a real business.',
  },
  {
    question: 'Do Zerapods chargers support dual-voltage travel?',
    answer:
      'In the sample catalog specs, both the VoltCore GaN 65W and TriVolt GaN 100W list 100–240V AC (50/60 Hz) input ratings with India 2-pin plugs.',
  },
  {
    question: 'How does the demo checkout form work?',
    answer:
      'The checkout page lets you test the order summary flow with non-sensitive demo contact fields and generates a sample confirmation reference locally in your browser.',
  },
  {
    question: 'Can I edit products, categories, or policies?',
    answer:
      'Yes. Product definitions live in src/data/products.ts, site copy and FAQ items live in src/data/content.ts, and product SVG illustrations live in public/images/products/.',
  },
  {
    question: 'Are the shipping and return timelines final?',
    answer:
      'No. All shipping windows, warranty durations, and contact details on the policy pages are clearly marked placeholders to be replaced prior to live commercial launch.',
  },
];
