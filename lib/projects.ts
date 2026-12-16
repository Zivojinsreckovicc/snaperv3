/**
 * Canonical portfolio list. Single source of truth for the /work gallery,
 * the /work/[slug] case-study pages, their JSON-LD and the sitemap, so
 * screenshots, copy and metadata never drift apart.
 *
 * Copy rule: describe only what is visible on the live site or confirmed by
 * the client. No invented metrics, results or testimonials.
 */

export type ProjectCategory =
  | "Hospitality"
  | "Fintech"
  | "Sports"
  | "Ecommerce"
  | "Real Estate"
  | "Personal Brand";

export type ProjectImage = {
  /** Path under /public. */
  src: string;
  alt: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectApp = {
  name: string;
  platform: string;
  /** schema.org applicationCategory, e.g. "SportsApplication". */
  schemaCategory: string;
  /** Free to download (drives the JSON-LD offer). */
  free: boolean;
  storeUrl: string;
  storeLabel: string;
  icon: ProjectImage;
  screens: ProjectImage[];
  summary: string;
  features: string[];
};

export type Project = {
  /** URL segment of the case study: /work/[slug]. */
  slug: string;
  /** Client / brand name. */
  title: string;
  /** Live domain without protocol. Doubles as the browser-frame label. */
  url: string;
  category: ProjectCategory;
  /** Panel colour behind the phone screenshot in portrait cards, taken
   * from the client site's own palette. */
  tone: string;
  /** Colour along the top edge of the mobile capture. The phone mockup
   * paints its iOS status bar in it, so the page reads as running under it. */
  statusBar: string;
  /** Short industry label, e.g. "Specialty coffee bar". */
  industry: string;
  location: string;
  year: number;
  languages: string[];
  /** What we delivered. Rendered as tags. */
  services: string[];
  /** Platform / stack, only where verified on the live site. */
  stack: string[];
  /** Service pages this project supports (internal links). */
  serviceLinks: { label: string; href: string }[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  mobile: ProjectImage;
  /** One-line summary for gallery cards. */
  blurb: string;
  /** Optional factual badge shown on cards, e.g. an award. */
  highlight?: string;
  award?: { name: string; href: string };
  app?: ProjectApp;
  /** Spotlighted as a full-width card on /work. Keep the count even with
   * the rest so the two-column rows pair up. */
  featured?: boolean;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  /** Case-study H1. */
  headline: string;
  /** Lead paragraph under the H1. */
  intro: string;
  brief: string[];
  solution: string[];
  features: ProjectFeature[];
};

const services = {
  web: { label: "Web Development", href: "/services/web-development" },
  landing: { label: "Landing Pages", href: "/services/landing-pages" },
  ecommerce: { label: "Headless Ecommerce", href: "/services/ecommerce" },
  seo: { label: "SEO Services", href: "/services/seo" },
  branding: { label: "Brand & Creative", href: "/services/branding" },
} as const;

/** Builds the four screenshot paths for a project folder. */
function shots(slug: string, base: string, name: string) {
  const dir = `/imgs/work/${slug}`;
  return {
    cover: {
      src: `${dir}/${base}-homepage.webp`,
      alt: `${name} website homepage, designed and built by Snaper Digital`,
    },
    gallery: [
      {
        src: `${dir}/${base}-section-1.webp`,
        alt: `${name} website, second section of the homepage`,
      },
      {
        src: `${dir}/${base}-section-2.webp`,
        alt: `${name} website, third section of the homepage`,
      },
    ],
    mobile: {
      src: `${dir}/${base}-mobile.webp`,
      alt: `${name} website on a mobile phone`,
    },
  };
}

export const projects: Project[] = [
  {
    slug: "kvart-cafe",
    tone: "#d9ccb4",
    statusBar: "#1a1615",
    title: "Kvart Cafe",
    url: "kvartobrenovac.rs",
    category: "Hospitality",
    industry: "Café",
    location: "Obrenovac, Serbia",
    year: 2026,
    languages: ["Serbian"],
    services: ["Web Design", "Web Development", "3D & Motion", "Mobile App"],
    stack: ["Next.js", "Three.js"],
    serviceLinks: [services.web],
    ...shots("kvart-cafe", "kvart-cafe-obrenovac-website", "Kvart Cafe"),
    blurb:
      "A 3D, scroll-driven website for a neighbourhood café in Obrenovac, nominated on Awwwards, plus the café's iOS app.",
    highlight: "Awwwards nominee",
    award: {
      name: "Awwwards Nominee",
      href: "https://www.awwwards.com/sites/kvart-cafe",
    },
    featured: true,
    app: {
      name: "Kvart Cafe",
      platform: "iOS",
      schemaCategory: "LifestyleApplication",
      free: true,
      storeUrl: "https://apps.apple.com/rs/app/kvart-cafe/id6829249856",
      storeLabel: "View on the App Store",
      icon: {
        src: "/imgs/work/kvart-cafe/kvart-cafe-app-icon.webp",
        alt: "Kvart Cafe app icon",
      },
      screens: [
        {
          src: "/imgs/work/kvart-cafe/kvart-cafe-app-home.webp",
          alt: "Kvart Cafe app home screen with the points card, weekly challenges and shortcuts",
        },
        {
          src: "/imgs/work/kvart-cafe/kvart-cafe-app-my-qr.webp",
          alt: "Kvart Cafe app personal QR code for collecting points at the till",
        },
        {
          src: "/imgs/work/kvart-cafe/kvart-cafe-app-menu.webp",
          alt: "Kvart Cafe app menu with coffee drinks and prices",
        },
        {
          src: "/imgs/work/kvart-cafe/kvart-cafe-app-reservations.webp",
          alt: "Kvart Cafe app table booking by day, time and number of guests",
        },
        {
          src: "/imgs/work/kvart-cafe/kvart-cafe-app-games.webp",
          alt: "Kvart Cafe app games screen with three coffee games",
        },
      ],
      summary:
        "The café's own app: points for every visit, the full menu, table bookings and games while you wait for friends. No ads, no tracking.",
      features: [
        "Points for every visit, with a QR code that changes daily",
        "Levels from Newcomer to Neighbourhood Legend, with rewards at the till",
        "Full menu with prices, always up to date",
        "Table bookings for yourself or the whole group",
        "Coffee games, weekly challenges and café news",
      ],
    },
    seo: {
      metaTitle: "Kvart Cafe: Awwwards-Nominated Café Website | Snaper Digital",
      metaDescription:
        "How Snaper Digital built Kvart Cafe's website and iOS app in Obrenovac: a 3D, scroll-driven café site nominated on Awwwards, plus a points and booking app.",
      keywords: [
        "café website design",
        "coffee shop website",
        "Awwwards nominated website",
        "3D website design",
        "Three.js website",
        "hospitality web design",
        "restaurant website Serbia",
        "Next.js website",
        "café loyalty app",
        "coffee shop app",
      ],
    },
    headline: "Kvart Cafe: an Awwwards-nominated café website and app",
    intro:
      "Kvart is a neighbourhood café in Obrenovac. We designed and built a website that feels like the place: warm, a little playful, and built around a 3D coffee cup that moves as you scroll. The site is an Awwwards nominee, and we also built the café's iOS app for points, the menu, table bookings and games.",
    brief: [
      "Kvart doesn't compete on price or a long menu. It sells a feeling: the regulars, the first espresso of the day, the table where everyone knows each other. A café template with a photo slider and a PDF menu would have flattened all of that.",
      "The goal was a site people remember and share that still answers the practical questions fast: what's on the menu, what it costs and how to get there.",
    ],
    solution: [
      "The site is built around one 3D object: a Kvart-branded cup that sits inside the oversized wordmark on load and follows the visitor down the page. The story runs as a day at the café, from the first espresso at 07:00 to Kvart at night, with a live Obrenovac clock in the header.",
      "Under the motion, the content stays simple. The menu is real text with prices, so search engines can read it and visitors never open a PDF. Directions, Instagram and the map sit one tap away at the end of the page.",
    ],
    features: [
      {
        title: "3D cup in Three.js",
        description:
          "A real-time 3D cup with rising steam that reacts to scroll, rendered in the browser instead of a heavy video.",
      },
      {
        title: "A day, told in scroll",
        description:
          "Four time-stamped scenes (07h, 12h, 18h, 22h) walk visitors through the café's rhythm.",
      },
      {
        title: "Readable, indexable menu",
        description:
          "Drinks and prices live on the page as text, so Google can read them and nobody has to download a menu.",
      },
      {
        title: "Local search basics",
        description:
          "Title, description and H1 are written around “kafić u Obrenovcu”, the phrase locals actually search.",
      },
    ],
  },
  {
    slug: "breinrock",
    tone: "#c5d3f1",
    statusBar: "#0f2243",
    title: "Breinrock",
    url: "breinrock.com",
    category: "Fintech",
    industry: "Global payments",
    location: "International",
    year: 2025,
    languages: ["English"],
    services: ["Web Design", "Web Development", "SEO"],
    stack: ["Next.js"],
    serviceLinks: [services.web, services.seo],
    ...shots("breinrock", "breinrock-fintech-website", "Breinrock"),
    blurb:
      "A product-led fintech site for a global payments company: multi-currency accounts, local rails and FX, explained clearly.",
    seo: {
      metaTitle: "Breinrock: Fintech Website Design & Build | Snaper Digital",
      metaDescription:
        "Case study: the Breinrock website, a fintech site for a global payments company with in-code account and FX visuals, built in Next.js for speed and SEO.",
      keywords: [
        "fintech website design",
        "payments company website",
        "financial services web design",
        "neobank website",
        "fintech web development",
        "Next.js fintech website",
        "B2B fintech website",
        "SEO for fintech",
      ],
    },
    headline: "Breinrock: a fintech website for global payments",
    intro:
      "Breinrock is a global payments company: corporate IBANs, local payment rails in the UK, EU, US, Canada and UAE, built-in FX and a dedicated relationship manager. We designed and built its marketing website.",
    brief: [
      "Payments is a crowded category where most sites look alike: stock photos of cards, vague promises and product pages that never say which currencies or rails are supported. Breinrock's edge is specific: 40+ currencies, 60+ local payment routes and real people on the other end of the line.",
      "The site had to make that concrete for finance teams, rank for product searches and move visitors toward signing up or talking to sales.",
    ],
    solution: [
      "The hero leads with “Making payments human again” next to the product itself: account balances in EUR, GBP, USD and CAD beside a USD to EUR converter. Visitors see the product before they read about it.",
      "Each product (local and cross-border payments, online FX, white-label BaaS and Rock “N” Pay prepaid cards) gets its own block with a visual of the rails it uses. A strip of supported networks, from SWIFT and SEPA to ACH, Fedwire and Interac, answers the first question finance teams ask.",
    ],
    features: [
      {
        title: "Product UI in the hero",
        description:
          "Multi-currency balances and an FX converter built in code, not screenshots, so they stay sharp on every screen.",
      },
      {
        title: "Rails, by region",
        description:
          "SEPA, FPS, CHAPS, ACH, Fedwire, EFT, Interac and local AED, each shown with its currency and region.",
      },
      {
        title: "Clear product architecture",
        description:
          "Four products, each with its own section and a route to a dedicated page.",
      },
      {
        title: "Built for search",
        description:
          "Descriptive titles, a blog and fast Next.js pages to support organic growth in a competitive niche.",
      },
    ],
  },
  {
    slug: "srk-coffee",
    tone: "#b8955a",
    statusBar: "#0b0907",
    title: "SRK Coffee",
    url: "srkcoffee.com",
    category: "Hospitality",
    industry: "Specialty coffee bar",
    location: "Subotica, Serbia",
    year: 2026,
    languages: ["Serbian"],
    services: ["Web Design", "Web Development", "3D & Motion"],
    stack: ["Next.js", "Three.js"],
    serviceLinks: [services.web],
    ...shots("srk-coffee", "srk-specialty-coffee-subotica-website", "SRK Coffee"),
    blurb:
      "A black-and-gold site for a specialty coffee bar in Subotica, with a 3D takeaway cup at its centre.",
    seo: {
      metaTitle: "SRK Coffee: Specialty Coffee Bar Website | Snaper Digital",
      metaDescription:
        "Case study: the SRK Coffee website, a 3D editorial site for a specialty coffee bar in Subotica, built in Next.js to tell the story of one house blend.",
      keywords: [
        "specialty coffee website",
        "coffee bar website design",
        "coffee shop web design",
        "3D product website",
        "Three.js website",
        "web design Subotica",
        "hospitality website Serbia",
        "Next.js website",
      ],
    },
    headline: "SRK Coffee: a specialty coffee bar website in Subotica",
    intro:
      "SRK is a specialty coffee bar on Trg Sinagoge in Subotica. We designed and built a site that sells the blend and the ritual around it, with a 3D SRK cup, gold typography and long-form copy about where the beans come from.",
    brief: [
      "SRK has one house blend, built from beans sourced in South America and India, and a hand-built espresso machine behind the bar. Those are the reasons people come back, and a few photos on Instagram couldn't explain any of it.",
      "The site needed to feel as premium as the cup, explain the blend properly and still get people to the door: opening hours, address and a clear “Svrati” (drop by) call to action.",
    ],
    solution: [
      "The design is black and gold with a serif display face, matched to the SRK cup. A 3D takeaway cup sits in front of the oversized SRK letters on load and turns through the page as visitors scroll.",
      "The manifesto, “Coffee. Culture. Character.”, is split into three numbered chapters so the long copy reads in short sections. The visit section highlights today's opening hours, and directions are one tap away.",
    ],
    features: [
      {
        title: "3D takeaway cup",
        description:
          "A branded SRK cup rendered in real time with Three.js, used as the hero and as a scroll companion.",
      },
      {
        title: "Editorial manifesto",
        description:
          "Coffee, Culture and Character as three chapters that explain the blend instead of listing adjectives.",
      },
      {
        title: "Today's hours at a glance",
        description:
          "The visit section shows today's opening hours and links straight to directions.",
      },
      {
        title: "Calls to action where people decide",
        description:
          "“Pronađi svoju kafu” and “Svrati” return at the points where visitors choose to come in.",
      },
    ],
  },
  {
    slug: "mis-private-residence",
    tone: "#d9d0c3",
    statusBar: "#454545",
    title: "MIS Private Residence",
    url: "misprivateresidence.com",
    category: "Hospitality",
    industry: "Luxury private residence",
    location: "Cyprus",
    year: 2026,
    languages: ["English", "Serbian"],
    services: ["Web Design", "Web Development", "Bilingual Site"],
    stack: ["Next.js"],
    serviceLinks: [services.web, services.landing],
    ...shots(
      "mis-private-residence",
      "mis-private-residence-cyprus-website",
      "MIS Private Residence",
    ),
    blurb:
      "A bilingual website for a private luxury residence in Cyprus, built to sell the stay and win direct reservations.",
    seo: {
      metaTitle: "MIS Private Residence: Luxury Villa Website | Snaper Digital",
      metaDescription:
        "Case study: a bilingual English and Serbian website for MIS Private Residence in Cyprus, designed to sell a private luxury stay and win direct reservations.",
      keywords: [
        "luxury villa website design",
        "vacation rental website",
        "holiday home website",
        "direct booking website",
        "hospitality web design",
        "bilingual website",
        "Cyprus villa website",
        "Next.js website",
      ],
    },
    headline: "MIS Private Residence: a luxury villa website for direct bookings",
    intro:
      "MIS Private Residence is a private luxury home in Cyprus, rented as a whole house. We designed and built a bilingual site that sells the experience of staying there and moves visitors toward one action: reserving their dates.",
    brief: [
      "On booking platforms, a luxury residence is one listing among hundreds, with the same photo grid and the same review widget. The owners wanted a home of their own online, where the residence is presented properly and guests can reserve directly.",
      "Guests come from across Europe, including Serbia, so the site had to work fully in English and Serbian.",
    ],
    solution: [
      "The site is structured like a stay: the residence, a day from morning to sunset, the outdoor spaces, the area around it and the gallery. Every section ends close to the same call to action, “Reserve Your Stay”.",
      "The copy is short and calm, paired with large photography and generous spacing. A language switch in the header serves the whole site in English or Serbian.",
    ],
    features: [
      {
        title: "Built for direct reservations",
        description:
          "“Reserve Your Stay” sits in the header and returns after each section, with a “Check your dates” prompt mid-page.",
      },
      {
        title: "English and Serbian",
        description:
          "A fully bilingual site with a language switch in the header.",
      },
      {
        title: "Morning, day, evening",
        description:
          "The experience is told as a day at the residence, so guests picture the stay rather than scan a list of amenities.",
      },
      {
        title: "Amenities without clutter",
        description:
          "Private pool, indoor-outdoor living and complete privacy, presented as six short cards.",
      },
    ],
  },
  {
    slug: "petar-milenkovic",
    tone: "#3b1519",
    statusBar: "#1a1214",
    title: "Petar Milenković",
    url: "petarmilenkovic.com",
    category: "Personal Brand",
    industry: "Finance executive",
    location: "International",
    year: 2026,
    languages: ["English"],
    services: ["Web Design", "Web Development", "Motion"],
    stack: ["GSAP"],
    serviceLinks: [services.web],
    ...shots(
      "petar-milenkovic",
      "petar-milenkovic-personal-brand-website",
      "Petar Milenković",
    ),
    blurb:
      "A cinematic personal brand website for a finance executive, CEO of MIS Investment Group and MISPAYWAY.",
    seo: {
      metaTitle: "Petar Milenković: Personal Brand Website | Snaper Digital",
      metaDescription:
        "Case study: a dark, motion-led personal brand website for finance executive Petar Milenković, presenting his ventures, leadership focus and career.",
      keywords: [
        "personal brand website",
        "executive website design",
        "CEO personal website",
        "personal website for entrepreneurs",
        "thought leadership website",
        "GSAP animation website",
      ],
    },
    headline: "Petar Milenković: a personal brand website for a finance leader",
    intro:
      "Petar Milenković is a financier with 18+ years in banking and investment, CEO of MIS Investment Group and MISPAYWAY. We designed and built his personal website: a dark, cinematic site that presents his ventures, leadership focus and career.",
    brief: [
      "Senior executives get searched by name before almost every meeting, deal and interview. What comes up is usually a LinkedIn profile and scattered press. Petar needed one place that tells the whole story on his terms and reflects the scale of the businesses he leads.",
    ],
    solution: [
      "The site opens with his name set large over a dark, moving background and three positioning lines: visionary financier, global entrepreneur, modern banking architect. A ventures strip introduces MISPAYWAY and MIS Group.",
      "Leadership Focus is a pinned, horizontal scroll sequence through three areas (strategic finance, global enterprise building and digital banking innovation), each with photography and a short list of focus points. A numbered journey, S1 to S3, covers his education, building the group and the move into digital banking.",
    ],
    features: [
      {
        title: "Scroll-driven storytelling",
        description:
          "GSAP-powered pinned sections move horizontally through his three leadership areas.",
      },
      {
        title: "Ventures up front",
        description:
          "MISPAYWAY and MIS Group appear on the first screen, with routes to each venture.",
      },
      {
        title: "Career as chapters",
        description:
          "Education, the group and digital banking told as three numbered stages.",
      },
      {
        title: "Room for insights",
        description:
          "A leadership insights section for articles and commentary as his profile grows.",
      },
    ],
  },
  {
    slug: "nk-izola",
    tone: "#2459d6",
    statusBar: "#1664c4",
    title: "NK Izola",
    url: "nk-izola.si",
    category: "Sports",
    industry: "Football club",
    location: "Izola, Slovenia",
    year: 2026,
    languages: ["Slovenian", "English", "Italian"],
    services: ["Web Design", "Web Development", "Mobile App"],
    stack: ["Next.js", "iOS app"],
    serviceLinks: [services.web],
    ...shots("nk-izola", "nk-izola-football-club-website", "NK Izola"),
    blurb:
      "The official website and mobile app of NK Izola, a Slovenian football club founded in 1923, with free matchday tickets in the app.",
    highlight: "Website + app",
    featured: true,
    app: {
      name: "NK Izola",
      platform: "iOS",
      schemaCategory: "SportsApplication",
      free: true,
      storeUrl: "https://apps.apple.com/si/app/nk-izola/id6787477172",
      storeLabel: "View on the App Store",
      icon: {
        src: "/imgs/work/nk-izola/nk-izola-app-icon.webp",
        alt: "NK Izola app icon",
      },
      screens: [
        {
          src: "/imgs/work/nk-izola/nk-izola-app-home.webp",
          alt: "NK Izola app home screen with the next match, table, fixtures and latest news",
        },
        {
          src: "/imgs/work/nk-izola/nk-izola-app-free-tickets.webp",
          alt: "NK Izola app screen for claiming a free matchday ticket",
        },
        {
          src: "/imgs/work/nk-izola/nk-izola-app-match-centre.webp",
          alt: "NK Izola app match centre with the score, scorers and starting eleven",
        },
        {
          src: "/imgs/work/nk-izola/nk-izola-app-league-table.webp",
          alt: "NK Izola app league table for the 3. SNL Zahod",
        },
        {
          src: "/imgs/work/nk-izola/nk-izola-app-fan-shop.webp",
          alt: "NK Izola app fan shop with clothing and merchandise",
        },
      ],
      summary:
        "One place for supporters: matchdays, squad updates, fixtures, events, standings, club news and the fan shop.",
      features: [
        "Free matchday tickets as offline QR codes",
        "Fixtures, live match centre and league table",
        "First team, U19 and U17 squads",
        "Club events, news and notifications",
        "Fan shop access",
      ],
    },
    seo: {
      metaTitle: "NK Izola: Football Club Website & App | Snaper Digital",
      metaDescription:
        "Case study: the official NK Izola website and mobile app, with fixtures, club news and free QR matchday tickets, in Slovenian, English and Italian.",
      keywords: [
        "football club website",
        "sports club website design",
        "football club app",
        "sports app development",
        "matchday ticketing app",
        "QR ticket app",
        "multilingual website",
        "club website Slovenia",
      ],
    },
    headline: "NK Izola: a football club website and mobile app",
    intro:
      "NK Izola has played on the Slovenian coast since 1923. We built the club's official website and its mobile app around one idea for the 2026/27 season: home matches are free, and your ticket lives in the app.",
    brief: [
      "Lower-league clubs live on local attendance, yet their websites are usually an afterthought: an outdated fixture list and a link to Facebook. NK Izola wanted a proper digital home for supporters and a simple way to fill the stands once home matches became free.",
      "The club's audience speaks Slovenian, Italian and English, so everything had to work in three languages.",
    ],
    solution: [
      "The website opens on a live countdown to the next home match with “Prevzemi brezplačno vstopnico” (claim a free ticket) right under it. Fixtures, results, news and squads follow, along with the general sponsor and a link to the club shop.",
      "The app carries matchday itself: fixtures, the league table, a live match centre, squads for the first team, U19 and U17, news and the shop. Free tickets are claimed in two taps and shown as a QR code that works offline, so a weak signal at the gate isn't a problem. One ticket covers up to 10 people.",
    ],
    features: [
      {
        title: "Free QR tickets",
        description:
          "Claimed in the app in two taps, valid for up to 10 people and scanned once at the gate. Works offline.",
      },
      {
        title: "Next-match countdown",
        description:
          "The homepage counts down to the next home match and links straight to the free ticket.",
      },
      {
        title: "Three languages",
        description: "Slovenian, English and Italian across the website.",
      },
      {
        title: "Website and app together",
        description:
          "Fixtures, results, squads and news on the web, with matchday, tickets and the shop in the app.",
      },
    ],
  },
  {
    slug: "forza-izola-shop",
    tone: "#f2c94c",
    statusBar: "#0d0d2b",
    title: "Forza Izola Shop",
    url: "forzaizolashop.com",
    category: "Ecommerce",
    industry: "Football club fan shop",
    location: "Izola, Slovenia",
    year: 2026,
    languages: ["Slovenian"],
    services: ["Headless Ecommerce", "Web Design", "Web Development"],
    stack: ["Next.js", "Shopify"],
    serviceLinks: [services.ecommerce, services.web],
    ...shots("forza-izola-shop", "forza-izola-shopify-store", "Forza Izola Shop"),
    blurb:
      "The official NK Izola fan shop: a headless Shopify store for jerseys, scarves and supporter gear.",
    highlight: "Headless Shopify",
    seo: {
      metaTitle: "Forza Izola: Headless Shopify Fan Shop | Snaper Digital",
      metaDescription:
        "Case study: the official NK Izola online shop, a headless Shopify store with a custom Next.js front end, built to sell jerseys, scarves and fan gear.",
      keywords: [
        "headless Shopify store",
        "football club online shop",
        "sports merchandise ecommerce",
        "fan shop website",
        "Shopify Next.js",
        "ecommerce web development",
        "club merchandise store",
      ],
    },
    headline: "Forza Izola Shop: a headless Shopify store for a football club",
    intro:
      "Forza Izola Shop is NK Izola's official online store for jerseys, scarves and supporter gear. We built it headless: Shopify runs the products and checkout, and a custom Next.js front end carries the club's identity.",
    brief: [
      "A standard Shopify theme would have looked like every other store. The club wanted a shop that feels like matchday (the blue and yellow, the stadium by the Adriatic, the supporters) while keeping the reliability of Shopify's checkout.",
      "The shop is also part of the club's wider setup, linked from the website and the app.",
    ],
    solution: [
      "The storefront opens with “Nosi barve Izole” (wear the colours of Izola) over matchday photography, then goes straight to the newest jerseys with prices and a direct route to sizes. Collections for accessories, clothing and supporter items are one scroll away.",
      "Between products, the page tells the club's story: club figures, a matchday section from the pitch and supporter stories. Every section ends with a route back to the products.",
    ],
    features: [
      {
        title: "Headless Shopify",
        description:
          "Shopify handles the catalogue and checkout. Next.js renders a fast, fully custom storefront.",
      },
      {
        title: "Products first",
        description:
          "New jerseys, prices and bundles appear right under the hero.",
      },
      {
        title: "Shop by collection",
        description:
          "Accessories, clothing and supporter items as visual collection tiles.",
      },
      {
        title: "Club story between products",
        description:
          "Club figures, matchday photography and supporter stories give fans a reason to buy beyond the product.",
      },
    ],
  },
  {
    slug: "procene-nepokretnosti",
    tone: "#e76d35",
    statusBar: "#364a68",
    title: "Procene Nepokretnosti",
    url: "procenenepokretnosti.rs",
    category: "Real Estate",
    industry: "Real estate appraisal",
    location: "Belgrade, Serbia",
    year: 2025,
    languages: ["Serbian", "English"],
    services: ["Web Design", "Web Development", "Bilingual Site"],
    stack: [],
    serviceLinks: [services.web],
    ...shots(
      "procene-nepokretnosti",
      "procene-nepokretnosti-appraisal-website",
      "Procene Nepokretnosti",
    ),
    blurb:
      "A bilingual website for a licensed real estate appraisal firm in Belgrade, built around one action: requesting an appraisal.",
    seo: {
      metaTitle: "Procene Nepokretnosti: Appraisal Website | Snaper Digital",
      metaDescription:
        "Case study: a Serbian and English website for Procene Nepokretnosti, a licensed real estate appraisal firm in Belgrade, built to win appraisal requests.",
      keywords: [
        "real estate appraisal website",
        "property valuation website",
        "appraiser website design",
        "procena nepokretnosti sajt",
        "bilingual website Serbia",
        "web design Belgrade",
      ],
    },
    headline: "Procene Nepokretnosti: a website for a Belgrade appraisal firm",
    intro:
      "Procene Nepokretnosti values apartments, houses, commercial property and land for banks, courts, investors and private clients. We designed and built its website in Serbian and English, with every page leading to one action: requesting an appraisal.",
    brief: [
      "People rarely look for a property valuation out of curiosity. They need one for a mortgage, a court case, an inheritance or an investment, and they want to know fast that the appraiser is licensed, that the report will hold up and how to get started.",
      "The firm also works in two languages, so the whole site had to run in Serbian and English.",
    ],
    solution: [
      "The homepage opens over the Belgrade skyline with the offer in one line, “Professional Real Estate Appraisal”, the standards behind it and a “Request an appraisal” button. Below it come the main valuation services, the reasons to choose the firm and a four-step process from submitting documents to the final report.",
      "The page closes with key figures, client testimonials and an appraisal request form. Phone, email and address sit in the header on every page, and a call button stays on screen as visitors scroll.",
    ],
    features: [
      {
        title: "One clear action",
        description:
          "“Request an appraisal” in the hero, again after the process steps, and as a full form at the end of the page.",
      },
      {
        title: "Four-step process",
        description:
          "Submitting documents, property inspection, market analysis and report preparation, so clients know what happens next.",
      },
      {
        title: "Request form by property type",
        description:
          "Apartment, house, office, retail unit, industrial property, land and more, so the firm gets the right details up front.",
      },
      {
        title: "Serbian and English",
        description:
          "The full site in both languages, with page titles and descriptions written around property valuation searches.",
      },
    ],
  },
  {
    slug: "mtx-finance",
    tone: "#a3bcbd",
    statusBar: "#355866",
    title: "MTX Finance",
    url: "mtx.finance",
    category: "Fintech",
    industry: "Payments and banking",
    location: "International",
    year: 2025,
    languages: ["English"],
    services: ["Web Design", "Web Development"],
    stack: [],
    serviceLinks: [services.web],
    ...shots("mtx-finance", "mtx-finance-payments-website", "MTX Finance"),
    blurb:
      "A corporate site for a fintech payments provider, presenting corporate and personal multi-currency accounts.",
    seo: {
      metaTitle: "MTX Finance: Fintech Payments Website | Snaper Digital",
      metaDescription:
        "Case study: the MTX Finance website, built to present corporate IBANs, multi-currency accounts and cross-border payments to businesses and partners.",
      keywords: [
        "fintech website",
        "payment provider website",
        "corporate banking website design",
        "multi-currency account website",
        "financial services website",
        "fintech web design",
      ],
    },
    headline: "MTX Finance: a website for a fintech payment provider",
    intro:
      "MTX Finance provides corporate and personal multi-currency accounts, local and cross-border payments and online FX. We designed and built the company's website to present those products to businesses and partners.",
    brief: [
      "MTX Finance sells to businesses that move money across borders and to partners who want to resell its services. Both groups need the same facts quickly: which accounts are available, which currencies and payment routes are covered, and how to get started.",
    ],
    solution: [
      "The homepage opens on a full-screen city skyline and the line “Where technology meets finance”. Corporate and personal accounts follow side by side, then the numbers that matter in payments: 40 currencies, 52 local payment routes and 170 payment countries.",
      "Cross-border payments, online FX and the partnership programme each get a short block, and client testimonials sit right before the contact call to action.",
    ],
    features: [
      {
        title: "Two audiences, one page",
        description:
          "Corporate and personal accounts presented side by side, each with its own route in.",
      },
      {
        title: "Coverage up front",
        description:
          "Currencies, local routes and payment countries shown as headline figures.",
      },
      {
        title: "Partner programme",
        description:
          "A dedicated path for introducers, affiliates and white-label partners.",
      },
      {
        title: "Proof before the ask",
        description:
          "Client testimonials placed directly before the contact call to action.",
      },
    ],
  },
  {
    slug: "nera-nekretnine",
    tone: "#bfd5e8",
    statusBar: "#ffffff",
    title: "Nera Nekretnine",
    url: "neranekretnine.com",
    category: "Real Estate",
    industry: "Real estate agency",
    location: "Serbia and Greece",
    year: 2025,
    languages: ["Serbian"],
    services: ["Web Design", "Web Development"],
    stack: ["WordPress"],
    serviceLinks: [services.web],
    ...shots(
      "nera-nekretnine",
      "nera-nekretnine-real-estate-website",
      "Nera Nekretnine",
    ),
    blurb:
      "A listings website for a Serbian real estate agency selling new builds in Obrenovac, Belgrade Waterfront and Greece.",
    seo: {
      metaTitle: "Nera Nekretnine: Real Estate Listings Site | Snaper Digital",
      metaDescription:
        "Case study: the Nera Nekretnine website, a WordPress real estate site with new-build listings in Obrenovac, Belgrade Waterfront and property in Greece.",
      keywords: [
        "real estate listings website",
        "real estate agency website",
        "WordPress real estate website",
        "property listings website",
        "new build apartments website",
        "web design Serbia",
      ],
    },
    headline: "Nera Nekretnine: a real estate listings website",
    intro:
      "Nera Nekretnine is a real estate agency selling and renting property in Serbia and Greece. We built its WordPress listings site, with new builds in Obrenovac, Belgrade Waterfront listings and a dedicated section for property in Greece.",
    brief: [
      "The agency's inventory spans three very different markets: new-build apartments in Obrenovac, Belgrade Waterfront and holiday property in Greece. Buyers need to find their market fast, see prices per square metre and reach an agent without friction.",
    ],
    solution: [
      "Navigation is organised by market: new builds, Belgrade Waterfront, properties and Greece. Featured new-build projects show the price per square metre, VAT included, right on the card.",
      "Owners can list their property through a “Ponudi nekretninu” (offer your property) button in the header, and click-to-call and chat buttons stay on screen on every page.",
    ],
    features: [
      {
        title: "Navigation by market",
        description:
          "New builds, Belgrade Waterfront, properties and Greece each have their own section.",
      },
      {
        title: "Prices on the card",
        description:
          "Price per m² with VAT shown before visitors open a listing.",
      },
      {
        title: "Seller lead capture",
        description:
          "A permanent “Ponudi nekretninu” button collects listings from property owners.",
      },
      {
        title: "Click-to-call and chat",
        description:
          "Fixed call and chat buttons, so mobile visitors reach an agent in one tap.",
      },
    ],
  },
];

/** Every case-study slug, for generateStaticParams and the sitemap. */
export const projectSlugs = projects.map((p) => p.slug);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Filter order on /work. Only categories with at least one project show. */
const categoryOrder: ProjectCategory[] = [
  "Hospitality",
  "Fintech",
  "Real Estate",
  "Sports",
  "Ecommerce",
  "Personal Brand",
];

export const projectCategories = categoryOrder.filter((c) =>
  projects.some((p) => p.category === c),
);

/** Projects that ship a mobile app, for the /work apps section. */
export const appProjects = projects.filter(
  (p): p is Project & { app: ProjectApp } => Boolean(p.app),
);

/**
 * Up to `count` other projects for a case study's "more work" row: the same
 * category first, then the rest in portfolio order.
 */
export function relatedProjects(slug: string, count = 3): Project[] {
  const current = getProjectBySlug(slug);
  const others = projects.filter((p) => p.slug !== slug);
  if (!current) return others.slice(0, count);
  const same = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, count);
}

/** Canonical path of a case study. */
export const projectPath = (slug: string) => `/work/${slug}`;

/* ------------------------------------------------------------------ */
/* Currently building                                                  */
/* ------------------------------------------------------------------ */

/**
 * A site we're building right now. Shown on /work with a link to the
 * preview. It gets a full case study (and moves into `projects`) at launch.
 */
export type BuildingProject = {
  title: string;
  previewUrl: string;
  industry: string;
  location: string;
  year: number;
  services: string[];
  blurb: string;
  /** Panel colour behind the phone screenshot. */
  tone: string;
  /** Colour along the top edge of the mobile capture. */
  statusBar: string;
  cover: ProjectImage;
  mobile: ProjectImage;
};

export const currentlyBuilding: BuildingProject[] = [
  {
    title: "Dejan Bugarski",
    previewUrl: "https://dekibugarski-sajt.vercel.app",
    industry: "Law office",
    location: "Novi Sad, Serbia",
    year: 2026,
    services: ["Web Design", "Web Development"],
    blurb:
      "A website for a criminal and commercial law practice in Novi Sad, staged like a museum exhibition, with marble exhibits, numbered rooms and captions, in Serbian and English.",
    tone: "#efe6d8",
    statusBar: "#1a0205",
    cover: {
      src: "/imgs/work/dejan-bugarski/dejan-bugarski-law-office-website-homepage.webp",
      alt: "Dejan Bugarski law office website homepage, in progress, by Snaper Digital",
    },
    mobile: {
      src: "/imgs/work/dejan-bugarski/dejan-bugarski-law-office-website-mobile.webp",
      alt: "Dejan Bugarski law office website on a mobile phone",
    },
  },
];
