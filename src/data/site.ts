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
  title: 'Particalmist LLC | Software studio for auto dealerships',
  description:
    'Particalmist LLC is a two-person software studio. We build and run our own products, including Nitruz, and build custom software for auto dealerships.',

  // TODO: where the studio is based, for example "City, State".
  location: 'TODO: LOCATION',

  // TODO: the two founder names.
  founders: ['TODO: FOUNDER NAME 1', 'TODO: FOUNDER NAME 2'],

  // TODO: the contact address. The contact section links to it with mailto.
  email: 'TODO-EMAIL@example.com',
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
    // TODO: the date for the Nitruz spine label, for example its launch year.
    date: 'TODO: DATE',
    // Wording follows the title and description published on nitruz.com.
    blurb: 'AI vehicle photography for dealerships',
    body: [
      'Nitruz turns parking lot photos into showroom-quality images. It uses AI background replacement, so a dealership does not need a photographer.',
      'We built Nitruz and we run it.',
    ],
    href: 'https://nitruz.com/',
    linkLabel: 'Visit nitruz.com',
  },
];

export const emptySlots: string[] = ['002', '003'];

/**
 * TODO: confirm these lines. They were drafted from the project brief, which
 * says only that Particalmist builds custom software for auto dealerships.
 */
export const customWork: string[] = [
  'Web apps and internal tools for auto dealerships.',
  'AI photo and image workflows, like the one behind Nitruz.',
  'Every build is designed, written and shipped by the same two people you talk to.',
  'Tell us what slows your team down. We will tell you whether we can build the fix.',
];

/** Every placeholder that is still open, for the build warning. */
export const openTodos: string[] = [
  ['location', site.location],
  ['founder 1', site.founders[0]],
  ['founder 2', site.founders[1]],
  ['email', site.email],
  ...tapes.map((tape) => [`tape ${tape.catalog} date`, tape.date]),
]
  .filter(([, value]) => isTodo(value))
  .map(([label]) => label);
