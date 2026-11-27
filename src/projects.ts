export type ProjectFeatureGroup = { title: string; items: readonly string[] };

export type ProjectScreenshot = { src: string; alt: string; caption: string };

export type ProjectGalleryGroup = { title: string; description?: string; shots: readonly ProjectScreenshot[] };

export type Project = {
  slug: string;
  name: string;
  fullName?: string;
  category: string;
  headline: string;
  card: string;
  summary: string;
  intro?: readonly string[];
  status: string;
  url: string;
  action: string;
  secondaryLinks?: readonly { label: string; url: string }[];
  image?: { src: string; alt: string };
  features: readonly string[];
  featureGroups?: readonly ProjectFeatureGroup[];
  gallery?: readonly ProjectGalleryGroup[];
  stack: string;
  role: readonly string[];
  timeline?: string;
  numbers?: string;
};

export const projects = [
  {
    slug: 'estatehub',
    name: 'EstateHub',
    category: 'Real estate · Web application',
    headline: 'A smoother path from property search to closing.',
    card: 'A real estate transaction platform that takes buyers, sellers and their lawyers from property search and viewings through offers to closing, all in one workspace.',
    summary: 'EstateHub is a platform for buying and selling property directly, where the buyer, the seller and their lawyers work in one shared space. It covers the whole journey from the first look on the map to the key handover: viewing bookings, price offers, the deposit, Condition Day and Possession Day, deal documents and notifications at every step, without the chaos of email threads and messengers.',
    intro: ['Each role gets its own dashboard with its own tools and statistics, and every deal follows a clear, transparent process: Offer → Deposit → Condition Day → Possession Day.'],
    status: 'Live demo with demo accounts included. No signup required.',
    url: 'https://mprealestate.dmytro-kovalenko.ca/demo',
    action: 'Explore the live demo',
    image: { src: '/works/estatehub.webp', alt: 'EstateHub seller workspace showing appointments and property listings' },
    features: [
      'Map search built for 5,000+ pins, with listings in the same building grouped into one pin.',
      'Half-hour viewing slots that sellers approve with a property access code.',
      'Deals that open automatically when an offer is accepted, with lawyers invited by lawyer number.',
    ],
    featureGroups: [
      {
        title: 'Seller',
        items: [
          'Create and edit listings with a full property record: type, price, bedrooms, bathrooms, floor area, lot size, year built, garage, basement, HOA fees, property taxes, a price-reduced flag and keywords.',
          'Address autocomplete with Mapbox SearchBox, or pick a point on the map with automatic reverse geocoding (Canada).',
          'Photo gallery with a main photo and additional images that can be replaced or removed. The upload size limit follows the server’s PHP settings.',
          'Deactivate a listing as a soft delete: it leaves search, but its offer, viewing and deal history is kept.',
          'Manage viewing requests: approve with a property access code, or decline with a reason.',
          'Review incoming offers and accept or reject them. Accepting an offer automatically opens a deal and moves the listing to pending.',
          'Deal actions: set the security deposit amount, confirm the deposit payment, and set Condition Day and Possession Day.',
          'Analytics dashboard with listing views (total, unique, today and last 7 days), favorites, and offer, deal and viewing statistics with activity charts.',
        ],
      },
      {
        title: 'Buyer',
        items: [
          'Detailed search with filters for location (city, province, postal code, street), type, price, bedrooms, bathrooms, floor area, lot size, year built, garage, basement, HOA fees, taxes, price reductions, listing date and keywords.',
          'Interactive map backed by a lightweight JSON endpoint built for 5,000+ pins. Listings in the same building are grouped into one pin with a slider popup (photo, price in CAD, link), and the map has a fullscreen mode.',
          'Favorites on their own page and as a favorites-only filter. The dashboard shows how many were added in the last week, along with recently viewed listings.',
          'Book a viewing in 30-minute slots (:00 and :30), with protection against double-booking the same slot. Buyers can cancel a booking.',
          'Viewing calendar that highlights days with scheduled visits, with a summary of pending and approved viewings and the next one coming up.',
          'Send a price offer with a message and follow its status on the My Offers page.',
          'Deal actions: mark the deposit as paid and choose the Condition Day and Possession Day dates.',
          'Property gallery with separate desktop and mobile versions and a fullscreen lightbox.',
        ],
      },
      {
        title: 'Lawyer',
        items: [
          'Invited to a deal by lawyer number: the buyer or seller adds their own lawyer, and the system records which side the lawyer represents.',
          'Lawyer dashboard with assigned deals and statistics for closed and active deals.',
          'Deal timeline with dated stages: the deposit set, paid and confirmed, and Condition Day and Possession Day chosen and confirmed.',
          'Shared access to the deal files together with the buyer and seller.',
        ],
      },
      {
        title: 'Shared deal features',
        items: [
          'Deal documents: upload PDF, DOC and DOCX files up to 10 MB, then download or delete them. The uploader of each file is recorded.',
          'Deal termination: one side requests it and the other confirms or declines. Once confirmed, the deal documents are deleted and the property goes back on the market.',
          '18 notification types covering viewings, offers, the deposit, Condition Day, Possession Day, lawyer invitations and deal termination, delivered by email and in the app through a background queue.',
          'Notification centre with a bell, an unread counter, and marking one or all notifications as read.',
        ],
      },
      {
        title: 'Admin',
        items: ['A simple admin dashboard with total users, listings and deals. The admin role is not available at public sign-up.'],
      },
    ],
    gallery: [
      {
        title: 'Buyer',
        description: 'Search, favorites, viewings, offers and deals from the buyer’s side.',
        shots: [
          { src: '/works/estatehub/01-buyer-dashboard.webp', caption: 'Buyer dashboard with activity statistics', alt: 'EstateHub buyer dashboard showing activity statistics' },
          { src: '/works/estatehub/02-buyer-map-search.webp', caption: 'Map search with price pins', alt: 'EstateHub buyer map search with listing price pins on a Mapbox map' },
          { src: '/works/estatehub/03-buyer-favorites.webp', caption: 'Saved favorites with status badges', alt: 'EstateHub buyer favorites page with listing status badges' },
          { src: '/works/estatehub/04-buyer-property-detail.webp', caption: 'Property detail page with photo gallery', alt: 'EstateHub property detail page with a photo gallery and listing details' },
          { src: '/works/estatehub/05-buyer-deals-list.webp', caption: 'Buyer deals list', alt: 'EstateHub buyer deals list' },
          { src: '/works/estatehub/06-buyer-appointments-calendar.webp', caption: 'Viewing calendar with access code', alt: 'EstateHub buyer viewing calendar showing an approved viewing with its access code' },
          { src: '/works/estatehub/07-buyer-offers.webp', caption: 'Offers showing the percentage below asking', alt: 'EstateHub buyer offers page showing each offer as a percentage below the asking price' },
        ],
      },
      {
        title: 'Seller',
        description: 'Analytics, listings, incoming offers and viewing requests from the seller’s side.',
        shots: [
          { src: '/works/estatehub/08-seller-dashboard-analytics.webp', caption: 'Seller dashboard with analytics chart', alt: 'EstateHub seller dashboard with an activity analytics chart' },
          { src: '/works/estatehub/09-seller-listings.webp', caption: 'Listings with edit and deactivate actions', alt: 'EstateHub seller listings page with edit and deactivate actions' },
          { src: '/works/estatehub/10-seller-incoming-offers.webp', caption: 'Incoming offers to accept or reject', alt: 'EstateHub seller incoming offers with accept and reject actions' },
          { src: '/works/estatehub/11-seller-appointments-calendar.webp', caption: 'Viewing management with visitor and access code', alt: 'EstateHub seller viewing management calendar showing the visitor and access code' },
        ],
      },
      {
        title: 'Lawyer',
        description: 'Assigned deals, the shared deal workspace, its timeline and files.',
        shots: [
          { src: '/works/estatehub/12-lawyer-dashboard.webp', caption: 'Lawyer dashboard with lawyer number and deal counts', alt: 'EstateHub lawyer dashboard showing the lawyer number and deal counts' },
          { src: '/works/estatehub/13-lawyer-deals-list.webp', caption: 'Lawyer deals list', alt: 'EstateHub lawyer list of assigned deals' },
          { src: '/works/estatehub/14-lawyer-deal-workspace.webp', caption: 'Deal workspace', alt: 'EstateHub deal workspace as seen by the lawyer' },
          { src: '/works/estatehub/15-lawyer-deal-timeline-files.webp', caption: 'Deal timeline and files', alt: 'EstateHub deal timeline with dated stages and shared deal files' },
        ],
      },
    ],
    stack: 'PHP 8.4, Laravel 12, Laravel Actions, Inertia.js v3, React 19, TypeScript, MUI v7 with MUI X Date Pickers, Vite, Chart.js, Swiper, MySQL 8.2, Redis 7 for cache and queues, Mapbox GL with Mapbox Search, Laravel Breeze, spatie/laravel-permission, Laravel Telescope, Docker and nginx, and Pest and Vitest with Testing Library, with Sentry for error monitoring.',
    role: [
      'Built the application as a full-stack developer.',
      'Designed the MySQL data model and kept the deal business logic in dedicated Actions and services.',
      'Implemented role-based routes with spatie/laravel-permission and listing policies so only the owner can edit or deactivate a listing.',
      'Built the React dashboards, the Mapbox map and address search, the Chart.js analytics, and email and in-app notifications processed through Redis queues.',
      'Added a /demo page whose role cards open sign-in with a demo email already filled in, Laravel Telescope monitoring, a /up health check, and Pest and Vitest tests.',
    ],
    timeline: 'Developed iteratively from January 2025 to October 2026.',
    numbers: 'The demo includes 6 accounts across 4 roles (admin, buyer, seller and lawyer) and 9 presentation scenarios covering each deal stage, from a pending viewing request to a closed sale.',
  },
  {
    slug: 'arcs',
    name: 'ARCS',
    fullName: 'Adaptive Rules for Capital Score',
    category: 'Financial analytics · Web application',
    headline: 'Make sense of company fundamentals faster.',
    card: 'A stock research and portfolio app for US and Canadian investors. It scores companies with industry-specific rules across 13 sector profiles, estimates intrinsic value with DCF and flags portfolio concentration.',
    summary: 'ARCS is a web app that helps self-directed investors research U.S. and Canadian stocks and track their portfolios. It scores companies using industry-specific financial rules, estimates intrinsic value with discounted cash flow (DCF) and shows how concentrated a portfolio is by holding and sector.',
    status: 'Complete and live.',
    url: 'https://arcs.dmytro-kovalenko.ca/',
    action: 'Explore ARCS live',
    image: { src: '/works/ARC.webp', alt: 'ARCS financial research dashboard showing a company analysis' },
    features: [
      'Scoring engine with 13 industry profiles that adjust thresholds and weights for metrics such as return on invested capital and growth.',
      'Intrinsic value estimates with discounted cash flow (DCF).',
      'Watchlists, company research and portfolio analysis that shows concentration by holding and sector.',
      'Gemini-powered company summaries and Q&A.',
    ],
    stack: 'PHP 8.2+ and Laravel 12 on the backend; React 19, TypeScript, Material UI and Vite on the frontend; MySQL, Redis and Docker Compose for infrastructure. Integrations include Financial Modeling Prep, ROIC, Yahoo Finance, Google Gemini and Stripe, with Sentry for error monitoring.',
    role: [
      'Built the application end to end as the sole developer.',
      'Designed the scoring engine with 13 industry profiles.',
      'Built the financial data pipeline with scheduled refreshes, background jobs and fallback providers.',
      'Developed the React interface for watchlists, company research and portfolio analysis, and integrated Gemini, Stripe subscriptions and GA4 event tracking.',
    ],
    timeline: 'About four months of development and iteration, from July to November 2026.',
    numbers: 'Two markets, 13 scoring profiles, 343 commits and 117 automated test files.',
  },
  {
    slug: 'trackflow',
    name: 'TrackFlow',
    category: 'Shopify app',
    headline: 'Make store activity easier to understand.',
    card: 'A Shopify app that tracks store conversions server-side and sends them to Google Ads, Meta and GA4. Its dashboard shows event activity and the delivery status of each event.',
    summary: 'TrackFlow is a Shopify app that collects store events and sends conversion data to advertising and analytics platforms through server-side integrations. It gives merchants a dashboard to manage tracking and inspect event activity and delivery statuses. It is built for Shopify store owners, ecommerce teams and marketers who want to measure campaign results more accurately.',
    status: 'Published on the Shopify App Store.',
    url: 'https://apps.shopify.com/trackflow-1',
    action: 'View on Shopify App Store',
    features: [
      'Server-side tracking: collects Shopify events and sends conversions to Google Ads, Meta and Google Analytics 4.',
      'Analytics dashboard: a chart and table of events with date and period filters.',
      'Integration control: platform settings, pixel management and event delivery statuses.',
    ],
    stack: 'PHP, Laravel 13, Laravel Octane, MySQL, React, TypeScript, Material UI, Vite, Shopify App Bridge, the Shopify Web Pixels API and Pest, with Sentry for error monitoring.',
    role: [
      'Built the Shopify integration and the event-tracking workflow as a full-stack developer.',
      'Implemented the integrations with Google Ads, Meta and GA4.',
      'Developed the dashboard for managing the tracking pixel, platform connections and analytics.',
      'Worked on API authentication, background jobs, event deduplication, testing and deployment.',
    ],
  },
  {
    slug: 'changetrail',
    name: 'ChangeTrail',
    fullName: 'ChangeTrail: Activity & Audit Log',
    category: 'WordPress plugin',
    headline: 'Know what changed. Keep control of your site.',
    card: 'An open-source WordPress plugin that shows who changed what and when, with before-and-after diffs and filtering by device. It has 30+ active installations.',
    summary: 'ChangeTrail is an open-source WordPress plugin that helps site owners and agencies see who changed what and when. It captures sign-ins, content edits, user changes and administrative updates, including plugin and theme installs and updates, in a searchable audit log stored in the site’s own database. It is built for WordPress site owners, agencies and freelancers who maintain client sites, especially when several people work on one site.',
    status: 'Published on WordPress.org · 30+ active installations',
    url: 'https://en-ca.wordpress.org/plugins/kovalenko-admin-change-audit/',
    action: 'View on WordPress.org',
    secondaryLinks: [{ label: 'Source on GitHub', url: 'https://github.com/KovalenkoDmytro/ChangeTrail-Activity-Audit-Log' }],
    features: [
      'Before-and-after changes: see exactly what changed in a post, page, custom field, category or tag.',
      'Device-aware log: name devices and filter events by them to tell activity apart, even on a shared account.',
      'Private log: owner-only access with an optional extra password, configurable retention and CSV export. Data stays in the site’s own database.',
    ],
    stack: 'PHP 8.1+, the WordPress Plugin API, vanilla JavaScript, HTML/CSS and MySQL/MariaDB via $wpdb, with Sentry for error monitoring.',
    role: [
      'Built the plugin end to end as the sole developer.',
      'Used WordPress hooks to capture events, designed custom tables for audit logs and devices, and migrated existing records to a structured event schema in background batches.',
      'Built the admin interface with WP_List_Table, before-and-after diffs, search, filters and CSV export.',
      'Implemented owner-only access with an optional password, scheduled log cleanup with WP-Cron, and integration with WordPress’s personal data export and erasure tools.',
    ],
    timeline: 'Developed iteratively from January 2025 to November 2026.',
    numbers: '30+ active WordPress installations, as reported by the WordPress.org plugin directory.',
  },
  {
    slug: 'cooknext',
    name: 'CookNext',
    category: 'Local marketplace · Web & iOS',
    headline: 'Home-cooked food from cooks nearby.',
    card: 'A mobile-first local marketplace where customers order home-cooked food from nearby cooks for pickup or delivery. It is live on the web, and the iOS app is approaching App Store launch.',
    summary: 'CookNext is a mobile-first local marketplace where customers discover nearby home cooks and order meals for pickup or delivery. Cooks get their own storefront, where they manage their menus, prices, availability and incoming orders.',
    status: 'Production-ready on the web and in early user testing. The iOS app is being prepared for App Store launch, and development is ongoing.',
    url: 'https://cooknext.ca/',
    action: 'Visit cooknext.ca',
    features: [
      'Cook storefront: a kitchen page with menu, photos, dish variants, portion sizes and delivery settings.',
      'Orders with time negotiation: the cook confirms or proposes another time, the system tracks statuses, confirmation deadlines and deposits, and the app sends push notifications.',
      'Custom price requests: customers request a dish without a fixed price and receive the cook’s offer.',
    ],
    stack: 'PHP 8.4, Laravel 13, a REST API, MariaDB, Redis, TypeScript, React, React Router with server-side rendering, Vite, NativePHP for iOS, Firebase Cloud Messaging, Docker and Nginx, with Sentry for error monitoring.',
    role: [
      'Designed the database schema and built the Laravel API as a full-stack developer.',
      'Built the React storefront, the cook dashboard and the order workflow.',
      'Used a shared React codebase for web and iOS.',
      'Implemented safeguards against duplicate orders, automatic expiry for unanswered requests and mobile push notifications.',
    ],
    timeline: 'The current version has been in active development since October 2026.',
    numbers: '2 languages (English and Ukrainian) and 2 platforms (web and iOS).',
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof projects)[number]['slug'];

export const projectPath = (slug: string) => `/projects/${slug}`;

export const findProject = (slug: string): Project | undefined => projects.find(project => project.slug === slug);
