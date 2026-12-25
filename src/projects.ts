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
  stage?: string;
  url: string;
  action: string;
  secondaryLinks?: readonly { label: string; url: string }[];
  image?: { src: string; alt: string };
  features: readonly string[];
  featureGroups?: readonly ProjectFeatureGroup[];
  gallery?: readonly ProjectGalleryGroup[];
  gallerySize?: { width: number; height: number };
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
    stack: 'PHP 8.4, Laravel 12, Laravel Actions, Inertia.js v3, React 19, TypeScript, MUI v7 with MUI X Date Pickers, Vite, Chart.js, Swiper, MySQL 8.2, Redis 7 for cache and queues, Mapbox GL with Mapbox Search, Laravel Breeze, spatie/laravel-permission, Laravel Telescope, Docker and nginx, and Pest and Vitest with Testing Library.',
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
    card: 'A stock research and portfolio app for US and Canadian investors. It scores companies with industry-specific rules, estimates intrinsic value with DCF and adds Gemini-powered analysis.',
    summary: 'ARCS is a web app for fundamental analysis of U.S. and Canadian public companies. You keep your own watchlist, and the server pulls in financial data, scores each company against a set of industry-specific rules and gives a BUY, HOLD or SELL recommendation with the reasoning behind it. Gemini-powered features add summaries, valuation and portfolio reviews on top.',
    intro: [
      'A recent redesign gave the app an overview dashboard, a dark Graphite & Steel theme, a dedicated phone layout and a card-based My Portfolio page.',
    ],
    status: 'Complete and live. Free, Pro and Premium plans.',
    url: 'https://arcs.dmytro-kovalenko.ca/',
    action: 'Explore ARCS live',
    image: { src: '/works/ARC.webp', alt: 'ARCS financial research dashboard showing a company analysis' },
    features: [
      'Scoring engine with 13 industry profiles layered on top of company types such as banks, insurers, midstream, energy and funds.',
      'Overview dashboard with portfolio value per currency, the average score and the top and bottom companies.',
      'Intrinsic value estimates with discounted cash flow (DCF), plus Buffett and Graham checklists.',
      'Gemini-powered company summaries, Q&A, competitor suggestions and portfolio reviews.',
    ],
    featureGroups: [
      {
        title: 'Research and scoring',
        items: [
          'Rules adapt to the company type (regular company, bank, insurer, midstream, energy, and index, metal or oil funds), with one of 13 industry profiles such as defensive, growth, cyclical, regulated or technology on top.',
          'BUY is only possible with a valuation score of 65 or higher. Hard rules, such as repeated losses or a weak Altman Z-score, block an automatic BUY and are shown as a separate note.',
          'The company page has section navigation, an “expand all” control, highlighting of metrics against healthy ranges, a formula glossary and quarterly financials.',
          'DCF valuation with bear, base and bull scenarios, converting currencies with daily Coinbase exchange rates.',
          'Gemini AI features: company summary, DCF assessment, Buffett checklist, Graham assessment, answers to questions about the company, competitor matching, portfolio review and diversification suggestions. Gemini uses Google Search grounding and falls back to backup models.',
          'Competitors can be opened for comparison without being added to your watchlist.',
        ],
      },
      {
        title: 'Watchlist and portfolio',
        items: [
          'Overview dashboard on tablet and desktop, shown as a strip above the company list on phones: portfolio value per currency, the average score and the three highest- and lowest-scoring companies.',
          'Watchlist with groups, drag-and-drop ordering on desktop, a filter, multi-select with bulk delete, and copying a company into another group.',
          'My Portfolio shows holdings as a card grid with a +/− share counter that saves automatically, plus an AI portfolio review.',
          'Diversification analysis, a sectors and industries explorer and a beginner’s guide.',
        ],
      },
      {
        title: 'Redesigned interface',
        items: [
          'Graphite & Steel dark theme with a steel-blue accent, a self-hosted Inter font and one shared set of design tokens.',
          'Metric, Buffett, Graham and DCF cards share one card anatomy, and the company score has a score ring.',
          'Phone layout with four tabs (Watchlist, My Portfolio, Compare, Diversification) plus a “More” menu. Company details open in a bottom sheet, and search and AI questions open full screen.',
          'Desktop top bar with a sliding active-tab indicator, a collapsible watchlist sidebar and an account menu.',
          'Animations respect the system reduce-motion setting, and controls are touch-sized.',
          'English and Ukrainian interface, public /welcome and /pricing pages, and an install-to-home-screen prompt.',
        ],
      },
      {
        title: 'Plans and limits',
        items: [
          'Free, Pro and Premium plans through Stripe: 5, 30 or 60 AI requests a day, and 2 or 5 years of price and financial history.',
          'Only successful AI requests count toward the daily quota, and endpoints are rate-limited.',
        ],
      },
      {
        title: 'Data, analytics and deployment',
        items: [
          'Companies load in phases (profile, analysis, logo, prices) through background queues, with statuses and automatic recovery of stuck jobs.',
          'All workers share one per-minute request budget for the ROIC data provider.',
          'Google Tag Manager with GA4 events for company views, AI requests, upgrades, checkout and errors. Frontend errors are logged on the server.',
          'One-command deploy with deploy.sh: it pushes to GitHub, then over SSH updates the server, installs dependencies, builds the frontend, runs migrations and restarts the queue workers.',
        ],
      },
      {
        title: 'Known issues and next steps',
        items: [
          'The Laravel scheduler may not be running on the server yet, so the nightly sync and the scheduled price refresh may not run in production until it is set up.',
          'A catalog sync endpoint is currently available to all signed-in users. It is being restricted to admins, with rate limiting.',
        ],
      },
    ],
    gallery: [
      {
        title: 'Signed-in app',
        description: 'The redesigned workspace: overview dashboard, company analysis, portfolio and reference pages. Personal holdings figures are blurred.',
        shots: [
          { src: '/works/arcs/08-overview-dashboard.webp', caption: 'Overview dashboard with average score and leaders', alt: 'ARCS overview dashboard with portfolio value, average score and leaders and laggards' },
          { src: '/works/arcs/09-company-score-price-history.webp', caption: 'Company page with score ring and price history', alt: 'ARCS company analysis page for NVIDIA with a score ring and stock price history chart' },
          { src: '/works/arcs/10-company-metric-cards.webp', caption: 'Analysis summary metric cards', alt: 'ARCS analysis summary cards for growth, dividends, valuation, profitability and financial health' },
          { src: '/works/arcs/11-company-financial-metrics.webp', caption: 'Multi-year financial metrics', alt: 'ARCS financial metrics table with multi-year income statement figures' },
          { src: '/works/arcs/12-my-portfolio-card-grid.webp', caption: 'My Portfolio card grid with share counters', alt: 'ARCS My Portfolio page showing holdings as a card grid with share counters' },
          { src: '/works/arcs/13-sectors-industries.webp', caption: 'Sectors and industries explorer', alt: 'ARCS sectors and industries explorer cross-referenced with tracked companies' },
          { src: '/works/arcs/14-beginner-metrics-glossary.webp', caption: 'Beginner’s metrics glossary', alt: 'ARCS beginner metrics glossary with formulas and plain-English explanations' },
        ],
      },
      {
        title: 'Public pages',
        description: 'The redesigned Graphite & Steel landing, pricing and sign-in pages.',
        shots: [
          { src: '/works/arcs/01-welcome-hero.webp', caption: 'Landing page in the Graphite & Steel theme', alt: 'ARCS landing page hero in the dark Graphite and Steel theme' },
          { src: '/works/arcs/02-welcome-feature-grid.webp', caption: 'Research workspace feature overview', alt: 'ARCS landing page grid of research features including DCF valuation and the Buffett checklist' },
          { src: '/works/arcs/03-pricing-plans.webp', caption: 'Free, Pro and Premium plans', alt: 'ARCS pricing page with Free, Pro and Premium plans' },
          { src: '/works/arcs/04-pricing-plan-limits.webp', caption: 'Plan limits: AI requests and history', alt: 'ARCS plan comparison table showing AI requests per day and years of price history' },
          { src: '/works/arcs/05-sign-in.webp', caption: 'Sign-in screen', alt: 'ARCS sign-in screen in the dark theme' },
        ],
      },
      {
        title: 'Phone layout',
        description: 'The signed-in app and the public pages on a phone, with tab navigation and a bottom sheet for company details.',
        shots: [
          { src: '/works/arcs/15-phone-overview-portfolio-company.webp', caption: 'Watchlist, portfolio and company sheet on a phone', alt: 'ARCS phone layout showing the watchlist overview, My Portfolio and a company bottom sheet with tab navigation' },
          { src: '/works/arcs/06-phone-welcome-pricing-sign-in.webp', caption: 'Landing, pricing and sign-in on a phone', alt: 'ARCS landing, pricing and sign-in pages on three phone screens' },
          { src: '/works/arcs/07-phone-features-plan-limits.webp', caption: 'Feature cards and plan limits on a phone', alt: 'ARCS feature cards and plan comparison table on two phone screens' },
        ],
      },
    ],
    stack: 'PHP 8.2+ (PHP 8.4 in Docker) and Laravel 12 with Laravel Cashier on the backend; React 19, TypeScript, MUI 7, TanStack Query, React Router 7 and Vite on the frontend; MySQL 8, Redis and Docker Compose for infrastructure. Integrations include Financial Modeling Prep, ROIC.AI, Yahoo Finance, Coinbase exchange rates, Google Gemini, Stripe and Google Tag Manager with GA4. Checks: PHPUnit, PHPStan (level 7), Vitest and ESLint.',
    role: [
      'Built the application end to end as the sole developer.',
      'Designed the scoring engine with 13 industry profiles.',
      'Built the financial data pipeline with phased background jobs, scheduled refreshes, a shared provider request budget and fallback providers.',
      'Redesigned the React interface around the Graphite & Steel design system, with an overview dashboard, a phone layout and a card-based portfolio page.',
      'Integrated Gemini, Stripe subscriptions with plan limits, and GTM/GA4 event tracking, and wrote the deploy.sh deployment script.',
    ],
    timeline: 'About four months of development and iteration, from July to November 2026.',
    numbers: 'Two markets, 13 scoring profiles, 343 commits and 117 automated test files.',
  },
  {
    slug: 'trackflow',
    name: 'TrackFlow',
    fullName: 'TrackFlow: Server‑Side Pixels',
    category: 'Shopify app',
    headline: 'Make store activity easier to understand.',
    card: 'A Shopify app that sends store events to Google Ads, Meta and GA4 from the server, checks purchases against orders and explains failed uploads.',
    summary: 'TrackFlow is a Shopify app for server-side conversion tracking. It uses a Shopify web pixel to capture product views, carts, searches, checkout steps and purchases, and sends them from the server to Google Ads, the Meta Conversions API and Google Analytics 4. Purchases are checked against real Shopify orders before they are sent.',
    intro: [
      'A health score and delivery rate show how tracking is doing. When a platform rejects events, TrackFlow explains why in plain language, so the merchant can fix the problem, mark it resolved or send it to support. TikTok support is planned.',
    ],
    status: 'Published on the Shopify App Store. Free to install.',
    url: 'https://apps.shopify.com/trackflow-1',
    action: 'View on Shopify App Store',
    image: { src: '/works/trackflow.webp', alt: 'TrackFlow overview dashboard showing tracking health and delivery rates for Google Ads, Meta and GA4' },
    features: [
      'Server-side delivery to Google Ads, the Meta Conversions API and GA4.',
      'Purchases verified against real Shopify orders before they are sent.',
      'Health score, delivery rates and plain-language explanations for rejected events.',
    ],
    featureGroups: [
      {
        title: 'Event capture',
        items: [
          'A strict-context Shopify web pixel extension covers 10 storefront events, mapped to 9 canonical event types such as View Item, Add to Cart, Begin Checkout and Purchase.',
          'Click IDs from Google, Meta and TikTok (gclid, fbclid, ttclid) are stored first-party so conversions can be attributed later.',
          'Purchases are verified against real Shopify orders through the GraphQL Admin API, with automatic, enforced or disabled modes and retries.',
        ],
      },
      {
        title: 'Platform integrations',
        items: [
          'Google Ads: click-conversion uploads matched by gclid, with conversion actions created automatically and Purchase set as the primary action.',
          'Meta: Conversions API delivery with a 7-day click-ID lookback, checked event by event.',
          'Google Analytics 4: Measurement Protocol events using the GA client ID captured by the pixel, with Key Events created automatically through the Admin API.',
          'TikTok Events API is planned and shown as coming soon.',
        ],
      },
      {
        title: 'Merchant dashboard',
        items: [
          'Overview with a tracking health score, KPI sparklines, delivery rate and issue cards that can be resolved or sent to support.',
          'Analytics with single-day and date-range views and per-platform delivery and attribution tables.',
          'A page per platform with attempts, accepted uploads, failures and the platform’s rejection code for each event.',
          'Settings with in-app setup guides for each connection.',
        ],
      },
      {
        title: 'Monitoring, security and privacy',
        items: [
          'Health alert emails for stale syncs, failure spikes, broken integrations and queue backlogs, followed by recovery emails.',
          'The store’s offline access token is encrypted at rest, platform secrets are write-only, and logs and error reports are redacted.',
          'Embedded admin secured with App Bridge session tokens and security headers.',
          'All three Shopify GDPR webhooks are handled, anonymising or deleting store and customer data.',
        ],
      },
    ],
    gallery: [
      {
        title: 'Dashboard',
        description: 'Tracking health, storefront analytics and delivery per platform.',
        shots: [
          { src: '/works/trackflow/01-overview-tracking-health.webp', caption: 'Know your tracking is healthy at a glance', alt: 'TrackFlow overview with a tracking health score, KPI sparklines and platform delivery rates' },
          { src: '/works/trackflow/02-analytics-event-breakdown.webp', caption: 'Every storefront event, counted and broken down', alt: 'TrackFlow analytics page with a breakdown of storefront events from the Shopify web pixel' },
          { src: '/works/trackflow/03-platform-delivery.webp', caption: 'Server-side delivery to Google Ads, Meta and GA4', alt: 'TrackFlow overview showing the web pixel status and delivery volume per platform' },
        ],
      },
      {
        title: 'Platforms',
        description: 'Event-by-event delivery details for each connected platform.',
        shots: [
          { src: '/works/trackflow/04-google-ads-uploads.webp', caption: 'See every Google Ads upload and why one failed', alt: 'TrackFlow Google Ads page with upload attempts, accepted uploads and a rejection code' },
          { src: '/works/trackflow/05-meta-conversions-api.webp', caption: 'Confirm every event reached Meta', alt: 'TrackFlow Meta Conversions API page with delivery by event' },
          { src: '/works/trackflow/06-ga4-measurement-protocol.webp', caption: 'Send GA4 events from the server', alt: 'TrackFlow Google Analytics 4 page with Measurement Protocol events by type' },
        ],
      },
      {
        title: 'App Store listing',
        shots: [
          { src: '/works/trackflow/07-app-store-promo.webp', caption: 'Store events, sent server-side to ad platforms', alt: 'TrackFlow App Store promotional image showing connections to Google Ads, Meta, GA4 and TikTok' },
        ],
      },
    ],
    gallerySize: { width: 1600, height: 900 },
    stack: 'PHP 8.3+, Laravel 13 with Laravel Octane on FrankenPHP, Laravel Actions and spatie/laravel-data; React 19, TypeScript, Material UI styled toward Shopify Polaris, Shopify App Bridge 4, TanStack Query, React Hook Form with Zod, Tailwind CSS 4 and Vite; the Shopify Web Pixels API and GraphQL Admin API; Pest for testing, with Sentry for error monitoring.',
    role: [
      'Built the app end to end as the sole developer, from the web pixel extension to the merchant dashboard.',
      'Implemented the Google Ads, Meta Conversions API and GA4 Measurement Protocol integrations, including automatic setup of conversion actions and Key Events.',
      'Built purchase verification against Shopify orders with retries, background delivery jobs, event deduplication and health alert emails.',
      'Secured the embedded app with session tokens, encrypted tokens, redacted logs and GDPR webhook handling.',
      'Deployed with a deploy.sh script over SSH, Supervisor and a Cloudflare cache purge, with a separate staging app.',
    ],
    timeline: 'Developed from May to November 2026, and launched on the Shopify App Store in July 2026.',
    numbers: '3 live platform integrations, 10 storefront events and about 516 automated test cases across 68 test files.',
  },
  {
    slug: 'changetrail',
    name: 'ChangeTrail',
    fullName: 'ChangeTrail: Activity & Audit Log',
    category: 'WordPress plugin',
    headline: 'Know what changed. Keep control of your site.',
    card: 'An open-source WordPress plugin that shows who changed what and when, with before-and-after diffs and filtering by device. It has 30+ active installations.',
    summary: 'ChangeTrail is an open-source WordPress plugin that shows site owners and agencies who changed what and when. It records sign-ins and failed sign-ins, user and role changes, content edits with a before-and-after view, plugin, theme and core updates, and key settings in a searchable log stored in the site’s own database.',
    intro: [
      'Every entry is tied to a device, so the owner can tell people apart even when several of them share one account. The log is private to one owner, can be locked with an extra password, and keeps data for as long as the owner chooses.',
      'Each entry also stores the IP address, and every device keeps its last IP. IP addresses appear in the log, the Devices tab and the CSV export, and are handled by WordPress’s personal data export and erase tools.',
    ],
    status: 'Published on WordPress.org · 30+ active installations',
    url: 'https://en-ca.wordpress.org/plugins/kovalenko-admin-change-audit/',
    action: 'View on WordPress.org',
    secondaryLinks: [{ label: 'Source on GitHub', url: 'https://github.com/KovalenkoDmytro/ChangeTrail-Activity-Audit-Log' }],
    image: { src: '/works/changetrail.webp', alt: 'ChangeTrail activity log showing a new device recognised as a known computer, with session details and coloured user and device labels' },
    features: [
      'Before-and-after changes: see exactly what changed in a post, page, custom field, category or tag.',
      'Device-aware log: name devices and filter events by them to tell activity apart, even on a shared account.',
      'Private log: owner-only access with an optional extra password, configurable retention and CSV export. Data stays in the site’s own database.',
    ],
    featureGroups: [
      {
        title: 'Activity log',
        items: [
          'All field changes from one save are grouped into a single log entry.',
          'Long text is compared in WordPress’s built-in revisions view.',
          'Yoast, Rank Math and AIOSEO SEO fields and the page template get readable labels.',
          'Noisy fields such as SEO scores, page builder data, backup sizes and ping flags are ignored by default. The list is editable and supports * wildcards.',
          'Plugin and theme updates record the version change from → to, and names are kept when items are deleted.',
        ],
      },
      {
        title: 'Devices and sessions',
        items: [
          'Each entry records the device, so the owner can name computers in the Devices tab and filter the log by device.',
          'A new device is flagged as probably the same as a known one when their browser fingerprints match.',
          'Every user and device gets a consistent colour, and clicking an IP address searches the log for it.',
          'WP-CLI and cron get no device cookies, but WP-CLI actions are still logged.',
        ],
      },
      {
        title: 'Access control',
        items: [
          'Only the owner can see the log. If the owner account is lost, ownership passes to the next administrator automatically.',
          'An optional extra password unlocks the log for the current login session, for 1, 4, 12 or 24 hours.',
          'An owner-only settings link on the Plugins screen, and old log page URLs redirect to the new page.',
        ],
      },
      {
        title: 'Privacy and data',
        items: [
          'Each entry stores the IP address, and each device keeps its last IP. They appear in the log, the Devices tab and the CSV export, and are covered by WordPress’s personal data export and erase tools.',
          'Fields that look like passwords, tokens or keys are shown as “(hidden)”, and post password protection is logged only as On or Off.',
          'CSV export is protected against spreadsheet formula injection and includes a UTF-8 BOM.',
          'Uninstalling cleans up every site on a multisite network, respecting each site’s “keep data” setting.',
        ],
      },
      {
        title: 'For developers',
        items: [
          'Filters for retention days, watched options, the access password and the IP address, for sites behind Cloudflare or a proxy.',
          'Existing entries are converted to the new event format in the background, in batches of 500.',
          'A build script creates the WordPress.org SVN trunk, the assets and a submission zip.',
        ],
      },
    ],
    gallery: [
      {
        title: 'Activity log',
        description: 'Searchable history of sign-ins, content edits, updates and settings.',
        shots: [
          { src: '/works/changetrail/01-activity-log-overview.webp', caption: 'Every change in one searchable log', alt: 'ChangeTrail activity log with filters and device and IP address columns on a WordPress test site' },
          { src: '/works/changetrail/02-before-after-changes.webp', caption: 'See exactly what changed, before and after', alt: 'ChangeTrail log entries with before-and-after tables for custom fields, a title and content, with a secret field shown as hidden' },
          { src: '/works/changetrail/03-session-details-colour-pills.webp', caption: 'Session details and a colour for every user and device', alt: 'ChangeTrail entry expanded to show the session, device ID, fingerprint and user agent, with coloured user and device labels' },
        ],
      },
      {
        title: 'Devices',
        description: 'Tell people apart, even when they share one account.',
        shots: [
          { src: '/works/changetrail/04-device-and-session-details.webp', caption: 'Know which computer was used for each action', alt: 'ChangeTrail log with device names, browser and operating system, and expanded device details for a failed login' },
          { src: '/works/changetrail/05-devices-tab-fingerprint.webp', caption: 'Name the computers that use the site', alt: 'ChangeTrail Devices tab with a named device and its browser fingerprint details' },
          { src: '/works/changetrail/06-log-filtered-by-device.webp', caption: 'Filter the log by device', alt: 'ChangeTrail activity log filtered to a single named device' },
        ],
      },
      {
        title: 'Settings and access',
        description: 'Retention, what to log, and who can open the log.',
        shots: [
          { src: '/works/changetrail/07-settings-retention-what-to-log.webp', caption: 'Choose how long to keep the log and what to record', alt: 'ChangeTrail settings for log retention, timezone, activity types, device recognition and ignored post types' },
          { src: '/works/changetrail/08-settings-access-owner-password.webp', caption: 'One owner, an optional extra password', alt: 'ChangeTrail access settings with the log owner, an extra password and how long the log stays unlocked' },
          { src: '/works/changetrail/09-access-password-lock-screen.webp', caption: 'The log stays locked until the password is entered', alt: 'ChangeTrail lock screen asking for the access password' },
        ],
      },
    ],
    gallerySize: { width: 1400, height: 782 },
    stack: 'PHP 8.1+, the WordPress Plugin API, WP_List_Table, WP-Cron, vanilla JavaScript, HTML/CSS and MySQL/MariaDB via $wpdb.',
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
    stage: 'In beta',
    url: 'https://demo.cooknext.ca/en/kitchens',
    action: 'Visit demo.cooknext.ca',
    image: { src: '/works/cooknext-public.webp', alt: 'CookNext public kitchen directory with a kitchen name search, food photos and the Sweet Workshop cook with sourdough bread, cupcakes and red velvet cake' },
    features: [
      'Cook storefront: a kitchen page with menu, photos, dish variants, portion sizes and delivery settings.',
      'Orders with time negotiation: the cook confirms or proposes another time, the system tracks statuses, confirmation deadlines and deposits, and the app sends push notifications.',
      'Custom price requests: customers request a dish without a fixed price and receive the cook’s offer.',
    ],
    gallery: [
      {
        title: 'Customer experience',
        description: 'Browsing kitchens, a cook’s storefront, a dish page and saved favorites from the customer’s side.',
        shots: [
          { src: '/works/cooknext/01-catalog.webp', caption: 'Catalog with search and category filters', alt: 'CookNext catalog with a search bar, category chips and Olena’s Kitchen dish cards with prices and Order buttons' },
          { src: '/works/cooknext/02-kitchen-storefront.webp', caption: 'Kitchen storefront with approximate pickup area', alt: 'CookNext storefront for Olena’s Kitchen with a banner, rating, description, approximate pickup area map, pickup and delivery options and a dish grid' },
          { src: '/works/cooknext/03-dish-detail.webp', caption: 'Dish page with price, availability and Add to cart', alt: 'CookNext dish page for cabbage rolls (holubtsi) from $12, with Available and pickup and delivery tags, a description and an Add to cart bar' },
          { src: '/works/cooknext/04-favorites.webp', caption: 'Saved favorite dishes and kitchens', alt: 'CookNext My favorites page with Dishes and Kitchens tabs, showing borscht, baked pies and pelmeni' },
        ],
      },
    ],
    stack: 'PHP 8.4, Laravel 13, a REST API, MariaDB, Redis, TypeScript, React, React Router with server-side rendering, Vite, NativePHP for iOS, Firebase Cloud Messaging, Docker and Nginx, with Microsoft Clarity for analytics.',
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
