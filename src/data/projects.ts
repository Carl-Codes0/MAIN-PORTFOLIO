export interface Shot {
  name: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  year?: string;
  cover: Shot;
  /** Add these when available; the UI hides what is missing. */
  liveUrl?: string;
  repoUrl?: string;
}

export interface CaseStudy extends Project {
  headline: string;
  overview: string;
  problem: string;
  objectives: string[];
  design: string;
  process: string;
  features: [string, string][];
  highlights: [string, string][];
  desktopShots: Shot[];
  mobileShots: Shot[];
}

const shot = (name: string, widths: number[], width: number, height: number, alt: string): Shot => ({ name, widths, width, height, alt });

const mlCover = shot('ml-suites', [720, 1280, 1900], 1900, 911, 'ML Suites home page: a hotel room with a booking search bar under the headline “Your Stay, elevated”');
const monitoCover = shot('monito', [720, 1280, 1900], 1900, 886, 'Monito pet store home page with the headline “One More Friend” beside a person holding a corgi');

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ml-suites',
    title: 'ML Suites',
    category: 'Hotel management system',
    summary: 'A hotel platform built from scratch: public website, guest dashboard and admin panel, with online payments and QR booking verification.',
    stack: ['Laravel 12', 'MySQL', 'PayMongo', 'Tailwind CSS'],
    year: '2026',
    cover: mlCover,
    headline: 'One system, from first look to checked-in guest.',
    overview: 'ML Suites is a hotel management system I built from scratch in Laravel. It serves three audiences: visitors browsing rooms, guests managing their bookings, and staff running the property.',
    problem: 'A hotel booking is more than a form. Rooms, dates, discounts, payment and proof of reservation all have to agree with each other, and staff need to manage them without touching the database.',
    objectives: ['Let visitors browse rooms and book directly', 'Take payment online and confirm bookings reliably', 'Give guests a dashboard and wishlist', 'Give staff an admin panel for daily operations'],
    design: 'The public site leads with the rooms themselves: full-bleed photography, a serif headline with a warm gold accent, and an availability search placed right where the decision happens.',
    process: 'I built it on Laravel 12 and MySQL, starting from authentication and growing into booking, payment and admin features. Along the way I worked through Laravel Breeze installer conflicts, layout mismatches and missing controllers.',
    features: [
      ['Public website', 'Rooms, gallery, about and contact pages, with availability search and booking.'],
      ['Guest dashboard', 'Signed-in guests can review and cancel bookings and keep a room wishlist.'],
      ['Admin panel', 'Rooms, bookings, check-in and check-out, customers, reviews, gallery, content, messages and reports.'],
      ['Coupons', 'Discount codes applied during booking and managed by staff.'],
      ['QR verification', 'Each booking can be verified from its QR code.'],
    ],
    highlights: [
      ['Payments through PayMongo', 'Checkout sessions support GCash, card and Maya. The secret key stays on the server.'],
      ['Status checked at the source', 'On return or webhook, the app asks PayMongo for the session status before marking a payment as paid, then emails the confirmation.'],
      ['Role-protected administration', 'Staff routes sit behind authentication and an admin role check.'],
    ],
    desktopShots: [], // add further screens here; the cover is already shown
    mobileShots: [],
  },
  {
    slug: 'monito',
    title: 'Monito',
    category: 'Pet e-commerce storefront',
    summary: 'A Shopify storefront for a pet shop, built with custom Liquid sections on the Dawn theme and a shared set of design variables.',
    stack: ['Shopify', 'Liquid', 'Dawn theme', 'CSS'],
    cover: monitoCover,
    headline: 'A friendly storefront on solid theme foundations.',
    overview: 'Monito is a pet e-commerce storefront on Shopify. I extended the Dawn theme with custom Liquid sections so the store could have its own character while keeping Shopify’s structure.',
    problem: 'A stock theme brings its own variables and layout rules. A custom design has to live alongside them without headers and hero sections fighting over the same values.',
    objectives: ['Give the store a distinct visual identity', 'Build custom sections for the storefront', 'Control styling from one place', 'Keep layouts consistent'],
    design: 'Warm cream, deep navy and soft rounded shapes keep the tone playful, with large pet photography and clear calls to explore.',
    process: 'I built custom Liquid sections on Dawn, centralized styling in a global stylesheet with CSS custom properties, and resolved conflicts between Dawn’s header and hero variables.',
    features: [
      ['Custom hero', 'A responsive opening section with headline, calls to action and imagery.'],
      ['Navigation', 'Customized header and navigation components.'],
      ['Typography', 'Custom fonts applied across the storefront.'],
      ['Product presentation', 'A home page section introducing the pets on offer.'],
    ],
    highlights: [
      ['Global stylesheet', 'Colors and spacing defined as custom properties, so a change happens once.'],
      ['Resolved variable conflicts', 'Untangled Dawn header and hero CSS variables to keep layouts consistent.'],
    ],
    desktopShots: [],
    mobileShots: [],
  },
];

export const archive: Project[] = [
  { slug: 'bean-scene', title: 'Bean Scene', category: 'Coffee brand website', summary: 'A landing experience for a coffee shop with a rich, dark hero.', stack: ['HTML', 'CSS'], year: '2026', cover: shot('bean-scene', [720, 1280], 1280, 616, 'Bean Scene coffee website hero with a steaming cup and coffee beans') },
  { slug: 'jhackys', title: 'Jhacky’s', category: 'Printing shop website', summary: 'Jhacky’s Graphic Ads: a multi-page site with product categories, cart, online request form and order tracking pages.', stack: ['HTML', 'CSS', 'JavaScript'], year: '2026', cover: shot('jhackys', [720, 1280], 1280, 614, 'Jhacky’s Graphic Ads printing shop home page') },
  { slug: 'tele-health', title: 'TeleHealth Hub', category: 'Health equipment store', summary: 'TeleHealth Gear Hub: a storefront interface with product browsing, cart, checkout and account pages.', stack: ['HTML', 'CSS'], year: '2026', cover: shot('tele-health', [720, 1280], 1280, 587, 'TeleHealth Gear Hub home page with search and a browse products button') },
  { slug: 'lauras-closet', title: 'Laura’s Closet', category: 'Fashion storefront', summary: 'A fashion shop front page with category navigation and a new-arrivals feature.', stack: [], cover: shot('lauras-closet', [720, 1224], 1224, 708, 'Laura’s Closet fashion store home page announcing new arrivals') },
];
