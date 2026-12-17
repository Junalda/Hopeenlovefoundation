/**
 * Hope & Love Foundation — central site configuration.
 *
 * Everything here is content the foundation can edit without touching layout.
 *
 * ⚠️  PLACEHOLDERS: values marked `PLACEHOLDER` are NOT yet supplied by the
 * foundation. Replace them with the official information before going live.
 * Nothing here has been invented as fact — placeholders render as clearly
 * marked "to be confirmed" states in the UI.
 */

export const site = {
  name: 'Hope & Love Foundation',
  legalName: 'Stichting Hope & Love Foundation',
  slogan: 'Bringers of hope, carriers of love.',
  url: 'https://www.hopelovefoundation.nl',
  kvk: '42012653', // Dutch Chamber of Commerce (KvK) registration number
  // Founded March 2026 (exact day not supplied). Schema.org foundingDate only
  // accepts a valid date; "2026-03" (YYYY-MM) is a supported partial date.
  foundingDate: '2026-03',
  description:
    'Hope & Love Foundation helps children discover their identity, their own worth, and hope, love and meaningful connection.',
};

/**
 * Donations go straight to the foundation's Rabobank account via betaalverzoek.
 *
 * `openAmount` is the live payment request: the donor types the amount.
 * `amount25`, `amount50` and `amount100` stay empty until each amount has
 * its own link. While a fixed amount is empty, that button uses `openAmount`.
 * If `openAmount` is empty too, the button scrolls to the bank details below.
 */
export const donation = {
  paymentRequests: {
    amount25: '',
    amount50: '',
    amount100: '',
    openAmount:
      'https://betaalverzoek.rabobank.nl/betaalverzoek/?id=o39PGyxxSbuIhd2h7g6RAQ',
  },
  bank: {
    accountHolder: 'Stichting Hope & Love Foundation',
    iban: 'NL11 RABO 0175 3000 03',
    bic: 'RABONL2U',
  },
};

/** Web-sized photos from the Curaçao mission, 25 Sep to 7 Oct 2026. */
export const mission2026 = {
  hero: {
    src: '/images/2026/team-cactus-1200.jpg',
    srcset:
      '/images/2026/team-cactus-720.jpg 720w, /images/2026/team-cactus-1200.jpg 1200w',
    width: 1200,
    height: 900,
  },
  bay: {
    src: '/images/2026/team-bay-1000.jpg',
    srcset:
      '/images/2026/team-bay-680.jpg 680w, /images/2026/team-bay-1000.jpg 1000w',
    width: 1000,
    height: 1333,
  },
  cultureGroup: {
    src: '/images/2026/culture-group-960.jpg',
    srcset:
      '/images/2026/culture-group-640.jpg 640w, /images/2026/culture-group-960.jpg 960w',
    width: 960,
    height: 1280,
  },
  eventCraft: {
    src: '/images/2026/event-craft-960.jpg',
    srcset:
      '/images/2026/event-craft-640.jpg 640w, /images/2026/event-craft-960.jpg 960w',
    width: 960,
    height: 1280,
  },
  eventHall: {
    src: '/images/2026/event-hall-880.jpg',
    srcset:
      '/images/2026/event-hall-600.jpg 600w, /images/2026/event-hall-880.jpg 880w',
    width: 880,
    height: 1565,
  },
  beachWater: {
    src: '/images/2026/beach-water-880.jpg',
    srcset:
      '/images/2026/beach-water-600.jpg 600w, /images/2026/beach-water-880.jpg 880w',
    width: 880,
    height: 1565,
  },
  beachGames: {
    src: '/images/2026/beach-games-960.jpg',
    srcset:
      '/images/2026/beach-games-640.jpg 640w, /images/2026/beach-games-960.jpg 960w',
    width: 960,
    height: 1280,
  },
  beachLunch: {
    src: '/images/2026/beach-lunch-960.jpg',
    srcset:
      '/images/2026/beach-lunch-640.jpg 640w, /images/2026/beach-lunch-960.jpg 960w',
    width: 960,
    height: 1280,
  },
  hug: {
    src: '/images/2026/hug-bus-960.jpg',
    srcset: '/images/2026/hug-bus-640.jpg 640w, /images/2026/hug-bus-960.jpg 960w',
    width: 960,
    height: 1280,
  },
} as const;

export type MissionPhotoKey = keyof typeof mission2026;

/** Contact details. Leave empty to render a "coming soon" state. */
export const contact = {
  email: 'info@hopelovefoundation.nl',
  phone: '+31 6 18 08 49 14', // 0031618084914
  social: {
    instagram: 'https://www.instagram.com/hope_love_foundation',
    facebook: '', // PLACEHOLDER
    linkedin: '', // PLACEHOLDER
  },
};

/**
 * Leadership — names from the foundation vision document.
 * Roles are translated per language in src/i18n/ui.ts (leadership.roles),
 * matched to this list by order.
 */
export const founder = {
  name: 'Esther Macnack',
  photo: '/images/founder-1400.jpg',
};

export const board = [
  { name: 'Roxana Stephanie Telgt', photo: '/images/board-roxana-320.jpg' },
  { name: 'David Sefanja Anema', photo: '/images/board-david-320.jpg' },
  { name: 'Bianca Patricia Macnack', photo: '/images/board-bianca-320.jpg' },
  { name: 'Conor Peter Oisin Lont', photo: '/images/board-conor-320.jpg' },
];

/**
 * Media appearances shown in the "In de media" section. Each card is fully
 * clickable and opens `href` in a new tab.
 * `type` picks the action label (article → "Lees artikel op", podcast →
 * "Luister op", other → "Lees meer"); `source` is the shown destination.
 */
export const media = [
  {
    title: 'Esther in Lefwijf',
    type: 'article' as const,
    source: 'lefwijf.nl',
    href: 'https://share.google/0EVtxLkbAI5rsdNya',
  },
  {
    title: "Esther's Podcast",
    type: 'podcast' as const,
    source: 'Spotify',
    href: 'https://open.spotify.com/episode/45GFIqC4IeUW2kxqElu7GK?si=iIE9MZC_RAy0p-sIlbvkTg&utm_source=whatsapp',
  },
  {
    // TODO: confirm the correct title/source for this item (link could not be
    // opened here). Update `title` and `source` once known.
    title: 'Esther in de media',
    type: 'article' as const,
    source: '',
    href: 'https://share.google/NLjEWjJh7wRDbeIYO',
  },
];

/** Official registration details (public KvK register). */
export const foundationInfo = {
  legalName: 'Stichting Hope & Love Foundation',
  kvk: '42012653',
  address: 'Beneluxlaan 668, 1363 DA Almere',
};
