export const SITE_TITLE = 'Eastham Tennis & Pickleball';

/** The formal name of the legal entity behind the site. */
export const ORG_NAME = 'Duck Meadow Recreation Association';

export const SITE_DESCRIPTION =
  'Outdoor tennis and pickleball courts in Eastham, Massachusetts, on Cape Cod. Run by the Duck Meadow Recreation Association. Now accepting new members.';

/**
 * Prefixes a root-relative path with the site's base path.
 *
 * When the site is served from a subdirectory rather than a domain root — as
 * GitHub Pages does for a project site — a bare `href="/tennis/"` would 404.
 * Write paths as if the site were at the root and pass them through this helper
 * when rendering. `BASE_URL` comes from `base` in astro.config.ts, which reads
 * the deployment environment, so nothing here hard-codes a host or directory.
 */
export const url = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export interface NavLink {
  readonly href: string;
  readonly label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/tennis/', label: 'Tennis' },
  { href: '/pickleball/', label: 'Pickleball' },
  { href: '/membership/', label: 'Membership' },
];

import type { Sport } from './photos';

export interface Facility {
  readonly name: string;
  readonly href: string;
  readonly sport: Sport;
  readonly courts: string;
  readonly address: string;
  /** One string per bubble. A "\n" inside a string starts a new line within it. */
  readonly features: readonly string[];
}

/** Maps a street address to a Google Maps search URL. */
export const mapsUrl = (address: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const FACILITIES: readonly Facility[] = [
  {
    name: 'Pickleball courts on Ireland Way',
    href: '/pickleball/',
    sport: 'pickleball',
    courts: '3 courts',
    address: '345 Ireland Way, Eastham, MA 02642',
    features: [
      'Three recently renovated, dedicated pickleball courts with permanent posts and nets',
      'Several self-organizing groups use the courts, as well as many individuals',
      'Court reservations can be made online up to six days in advance',
      'Locked portable toilet',
      'Parking for 10 cars — we encourage carpooling',
      'Access from Rail Trail, bike rack',
    ],
  },
  {
    name: 'Tennis courts on Widgeon Drive',
    href: '/tennis/',
    sport: 'tennis',
    courts: '2 courts',
    address: '130 Widgeon Drive, Eastham, MA 02642',
    features: [
      'Hard-surfaced outdoor courts',
      'Sheltered from the wind',
      'Relatively slow playing surface',
      'Locked portable toilet',
      'Parking for 8 cars',
      'Several self-organizing groups use the courts, as well as many individuals',
      'Groups include Intermediate Women, Advanced Intermediate Women and Advanced Intermediate Men',
    ],
  },
];

export interface Officer {
  readonly name: string;
  readonly role: string;
}

/**
 * Officers are listed by name and role only. Enquiries go to the shared
 * association address below rather than to anyone's personal email, and
 * personal phone numbers live in the member handbook instead of on the public
 * site. See docs/website-review-plan.md.
 */
export const OFFICERS: readonly Officer[] = [
  { name: 'Robert Zitelli', role: 'President' },
  { name: 'Vicki Markuse', role: 'Secretary' },
  { name: 'Ellen Sicinski', role: 'Treasurer' },
];

/**
 * The association's shared mailbox, published for general enquiries in place
 * of any officer's personal address. Also printed on the application PDF, so
 * change both together.
 */
export const CONTACT_EMAIL = 'DMRAEastham@gmail.com';

/** Annual dues. Playing members may use the courts; supporting members fund
 *  the association without playing. */
export const PLAYING_DUES = '$300';
export const SUPPORTING_DUES = '$175';

export const GUEST_FEE = '$15';

/** Maximum guest visits one membership may host in a season. */
export const GUEST_VISITS_PER_SEASON = 8;

/** The page explaining how to pay a guest fee, linked from the header button
 *  and the Membership page's guest fee card. */
export const GUEST_FEE_PAGE = '/guest-fee/';

/** The membership year the published dues apply to. */
export const DUES_SEASON = '2027';

/**
 * Switch for the renewal window. While true, the Membership page shows a
 * renewal card just above How to join, and the announcement bar mentions
 * renewals. Set to
 * false when renewals close; both go back to new applications only.
 */
export const RENEWALS_OPEN = true;

/** When renewal fees are due, as printed on the board's application. */
export const RENEWAL_DUE_DATE = 'April 1, 2027';

/**
 * The association's Venmo business profile, shown on the guest fee page, on
 * the Membership page's renewal card while RENEWALS_OPEN is true, and printed
 * on the application PDF. Shown as plain text as well as a link: Venmo's brand guidelines ask for
 * the word "Venmo" in running text rather than their logo, and a visible
 * handle lets a member check it before paying.
 */
export const VENMO_HANDLE = 'DMRA_Tennis_Pickleball_2026';
export const VENMO_URL = `https://venmo.com/u/${VENMO_HANDLE}`;

/**
 * Switches the site-wide announcement bar on and off. Set to false when the
 * renewal window closes. The bar's wording lives in
 * src/components/Announcement.astro.
 */
export const SHOW_ANNOUNCEMENT = true;

/** Court reservation system. The old dmra.skedda.com address still redirects
 *  here, so links members already have keep working. */
export const BOOKING_URL = 'https://dmra.allbooked.com';

/**
 * PLACEHOLDER — the online membership application does not exist yet. Replace
 * with the real Google Form address before the site moves to its own domain;
 * until then this button goes nowhere useful. example.com is reserved for
 * documentation and cannot be a live site.
 */
export const MEMBERSHIP_FORM_URL =
  'https://example.com/dmra-membership-application';

/**
 * The printable application, served from public/. Each season, replace the
 * file but keep its name, so links people already have keep working and
 * always fetch the current form.
 */
export const APPLICATION_PDF = '/DMRA-membership-application.pdf';

/** Postal address, shown in the footer of every page. One line per element. */
export const MAILING_ADDRESS: readonly string[] = [
  'DMRA',
  'PO Box 521',
  'Eastham, MA 02642',
];
