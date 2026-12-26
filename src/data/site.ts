/**
 * Site facts and page copy that changes over time.
 *
 * Every value that still needs a real answer starts with "TODO".
 * The page shows those in a dashed box, the build prints a warning for each,
 * and they are left out of the JSON-LD until they are filled in.
 */

export const isTodo = (value: string): boolean => value.startsWith('TODO');

export const site = {
  name: 'Particalmist',
  legalName: 'Particalmist LLC',
  title: 'Particalmist LLC | Software products and solutions',
  description:
    'Particalmist LLC is a software company that makes products and software solutions, including Nitruz, AI vehicle photography for dealerships.',

  founders: [
    { name: 'Jase Sancrainte', role: 'Founder' },
    { name: 'Jon Plumb', role: 'Co-Founder' },
  ],

  // Contact email. While this is empty, the contact section, its menu link and
  // its button stay off the page. Add an address here to bring them back.
  email: '',
};

export interface Tape {
  /** Catalog number on the spine label. */
  catalog: string;
  name: string;
  status: string;
  date: string;
  /** One line on the spine, visible while the tape is closed. */
  blurb: string;
  /** Paragraphs shown when the tape is opened. */
  body: string[];
  href: string;
  linkLabel: string;
}

/**
 * The archive. One tape per product. To add a product, add an object here
 * and remove one catalog number from emptySlots.
 */
export const tapes: Tape[] = [
  {
    catalog: '001',
    name: 'Nitruz',
    status: 'Live',
    date: '2026',
    // Wording follows the title and description published on nitruz.com.
    blurb: 'AI vehicle photography for dealerships',
    body: [
      'Nitruz turns parking lot photos into showroom-quality images. It uses AI background replacement, so a dealership does not need a photographer.',
      'We built Nitruz and we run it.',
    ],
    href: 'https://nitruz.com/',
    linkLabel: 'Visit nitruz.com',
  },
  {
    catalog: '002',
    name: 'Merch',
    status: 'Soon',
    date: '2026',
    blurb: 'Shirts and stickers from the lab',
    body: [
      'Our merch has its own page. It puts the two Particalmist logos, the head and the bolt, on shirts and stickers.',
      'Nothing is for sale yet. The page shows the first ideas.',
    ],
    href: '/merch/',
    linkLabel: 'Open the merch page',
  },
];

export const emptySlots: string[] = ['003'];

export const merchTitle = 'Particalmist LLC Merch';

export interface MerchItem {
  /** Number on the label. */
  catalog: string;
  name: string;
  status: string;
  note: string;
  /** Which drawing to show. The drawings live in src/pages/merch.astro. */
  art: 'head-tee' | 'bolt-tee' | 'stickers';
  /** Where to buy it. While this is empty, the item has no buy button. */
  href: string;
}

/**
 * The merch page. While no item has an href, the page says that nothing is for
 * sale and stays out of search engines and the sitemap. When the first item goes
 * on sale, update its status here and the wording of tape 002 above.
 */
export const merch: MerchItem[] = [
  {
    catalog: 'M-01',
    name: 'Head tee',
    status: 'Idea',
    note: 'Black shirt, the head on the front in off-white.',
    art: 'head-tee',
    href: '',
  },
  {
    catalog: 'M-02',
    name: 'Bolt tee',
    status: 'Idea',
    note: 'Off-white shirt, the bolt on the front in black.',
    art: 'bolt-tee',
    href: '',
  },
  {
    catalog: 'M-03',
    name: 'Stickers',
    status: 'Idea',
    note: 'Two round stickers, one head and one bolt.',
    art: 'stickers',
    href: '',
  },
];

/** What we build for other companies. */
export const customWork: string[] = [
  'Web apps and internal tools.',
  'AI photo and image workflows, like the one behind Nitruz.',
  'You talk directly to the people who design and build it.',
  'Tell us what slows your team down. We will tell you whether we can build the fix.',
];

/** Every placeholder that is still open, for the build warning. */
export const openTodos: string[] = [
  ['email', site.email],
  ...tapes.map((tape) => [`tape ${tape.catalog} date`, tape.date]),
]
  .filter(([, value]) => isTodo(value))
  .map(([label]) => label);
