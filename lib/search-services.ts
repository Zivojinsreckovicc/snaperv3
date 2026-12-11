/**
 * Content for the search-visibility service landings: SEO and Generative
 * Engine Optimization (GEO). One typed object per page drives the page
 * sections, metadata, FAQ and JSON-LD, so copy never drifts between them.
 *
 * Plain module (no icon imports, no client directive) so server-rendered
 * structured data can import it. Icons are referenced by key and mapped
 * inside the section component.
 *
 * Mirrored in snaperv3-rs (lib/search-services.ts) with Serbian copy; keep
 * the two in sync. Paths are paired for hreflang in lib/routes.ts.
 */

export type SearchServiceIcon =
  | "search"
  | "target"
  | "gauge"
  | "code"
  | "pencil"
  | "link"
  | "map"
  | "chart"
  | "robot"
  | "quote"
  | "shield"
  | "tree";

type IconItem = { icon: SearchServiceIcon; title: string; desc: string };
type Faq = { question: string; answer: string };

export type SearchServicePage = {
  id: "seo" | "geo";
  path: string;
  metaTitle: string;
  metaDescription: string;
  /** Short page name for breadcrumbs and schema. */
  name: string;
  serviceType: string;
  /** Author profile slug from lib/authors.ts (EEAT byline + Person schema). */
  authorSlug: string;
  /** ISO date the copy was last reviewed. Shown in the byline. */
  dateModified: string;
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    cta: string;
    ctaNote: string;
    trustPoints: string[];
  };
  answer: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    keyPoints: { title: string; desc: string }[];
  };
  problems: { badge: string; heading: string; lead: string; items: IconItem[] };
  services: { eyebrow: string; heading: string; lead: string; items: IconItem[] };
  technical: {
    eyebrow: string;
    heading: string;
    lead: string;
    items: { term: string; plain: string; check: string }[];
  };
  proof: {
    eyebrow: string;
    heading: string;
    resultLabel: string;
    resultValue: string;
    resultClient: string;
    resultText: string;
    principles: { title: string; desc: string }[];
  };
  process: { eyebrow: string; heading: string; steps: { title: string; desc: string }[] };
  fit: {
    heading: string;
    lead: string;
    forYou: string[];
    notYet: string[];
    note: string;
  };
  audit: {
    badge: string;
    heading: string;
    body: string;
    includes: string[];
    footnote: string;
    formHeading: string;
    formSubject: string;
    submitLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
  };
  faqHeading: string;
  faqIntro: string;
  faqs: Faq[];
  related: { href: string; title: string; desc: string }[];
};

const breinrockResult = {
  resultLabel: "Client result",
  resultValue: "2x organic traffic",
  resultClient: "Breinrock · Fintech platform",
};

export const seoPage: SearchServicePage = {
  id: "seo",
  path: "/services/seo",
  metaTitle: "SEO Services for B2B & Small Businesses | Snaper Digital",
  metaDescription:
    "SEO services in plain English: technical fixes, indexing, content and links that bring the right visitors from Google. Get a free SEO audit from Snaper.",
  name: "SEO Services",
  serviceType: "Search engine optimization",
  authorSlug: "mihailo-dencev",
  dateModified: "2026-12-11",
  hero: {
    eyebrow: "SEO services",
    title: "SEO services that get your business",
    titleAccent: "found on Google.",
    lead: "We fix what stops Google from reading your site, write pages that answer your customers' questions and earn links that build trust. You get monthly reports in plain language.",
    cta: "Get a free SEO audit",
    ctaNote: "We review your site by hand and send you the top fixes. No obligation.",
    trustPoints: [
      "Technical SEO, content and links in one team",
      "Plain-language reports you can act on",
      "Run by the team that builds our fast websites",
    ],
  },
  answer: {
    eyebrow: "The short answer",
    heading: "What is SEO, and what do SEO services include?",
    paragraphs: [
      "SEO (search engine optimization) is the work of making your website easy for Google to find, understand and trust. When it works, Google shows your pages to people searching for what you sell.",
      "Good SEO services cover three areas. Technical SEO makes sure search engines can crawl and index your pages. On-page SEO and content make each page answer a real question better than the competition. Off-page SEO builds links and mentions from other trusted websites.",
    ],
    keyPoints: [
      {
        title: "Technical",
        desc: "Your site loads fast, Google can crawl it and every important page is indexed.",
      },
      {
        title: "Content & on-page",
        desc: "Each page targets one clear search topic and answers it fully.",
      },
      {
        title: "Authority",
        desc: "Relevant websites link to you and mention your brand.",
      },
    ],
  },
  problems: {
    badge: "Why you are not ranking",
    heading: "Most ranking problems come down to a few fixable things.",
    lead: "We find the same issues on most sites we audit, and you can fix most of them within a few weeks.",
    items: [
      {
        icon: "search",
        title: "Google can't see some of your pages",
        desc: "A wrong robots.txt rule, a stray noindex tag or a broken sitemap can hide pages from search without anyone noticing.",
      },
      {
        icon: "target",
        title: "Your pages don't match what people search for",
        desc: "If your page says \"business solutions\" and your customers search \"bookkeeping for small business\", Google has little reason to show you.",
      },
      {
        icon: "gauge",
        title: "Your site is slow or awkward on mobile",
        desc: "Google ranks the mobile version of your site. Slow, jumpy pages lose both rankings and visitors.",
      },
    ],
  },
  services: {
    eyebrow: "What we do",
    heading: "SEO services, from technical fixes to content that ranks.",
    lead: "One team handles the full picture, so fixes, content and links all work toward the same goals.",
    items: [
      {
        icon: "target",
        title: "Keyword research",
        desc: "We find the exact phrases your customers type into Google and match each one to the right page.",
      },
      {
        icon: "code",
        title: "Technical SEO",
        desc: "Indexing, robots.txt, sitemaps, redirects, speed and structured data, fixed directly in your code.",
      },
      {
        icon: "pencil",
        title: "On-page SEO & content",
        desc: "We rewrite titles, headings and page copy, and write new pages and articles that answer real questions.",
      },
      {
        icon: "link",
        title: "Link building",
        desc: "We earn links from relevant, trusted websites through outreach and content worth citing. No paid link schemes.",
      },
      {
        icon: "map",
        title: "Local SEO",
        desc: "Google Business Profile, reviews and location pages for businesses that serve a specific city or region.",
      },
      {
        icon: "chart",
        title: "Tracking & reporting",
        desc: "Search Console and Analytics set up properly, plus a monthly report on rankings, traffic and leads.",
      },
    ],
  },
  technical: {
    eyebrow: "Technical SEO, explained",
    heading: "The technical side of SEO, in plain words.",
    lead: "You don't need to learn these terms. You should know what we check and why it affects your rankings.",
    items: [
      {
        term: "Indexing",
        plain: "Google keeps a huge list of pages it can show in results. A page that isn't on that list can't rank, however good it is.",
        check: "We go through the Page indexing report in Google Search Console and fix every page that should be indexed but isn't.",
      },
      {
        term: "robots.txt",
        plain: "A small file that tells search engine bots which parts of your site they may visit. One wrong line can block your whole site.",
        check: "We make sure it blocks only what it should, like admin or checkout pages, and that it points to your sitemap.",
      },
      {
        term: "XML sitemap",
        plain: "A list of all the pages you want Google to find, in a format Google reads directly.",
        check: "We keep it updated automatically, remove broken or redirected URLs and submit it in Search Console.",
      },
      {
        term: "Canonical tags",
        plain: "When the same content sits on several URLs, a canonical tag tells Google which version is the original.",
        check: "We find duplicate and near-duplicate pages and point Google to the version you want ranked.",
      },
      {
        term: "Redirects & broken links",
        plain: "Old URLs should send visitors and Google to the new page. Broken links waste both.",
        check: "We map 301 redirects for moved pages and fix 404 errors, especially after a redesign or migration.",
      },
      {
        term: "Core Web Vitals",
        plain: "Google's measures of how fast your page loads, how quickly it reacts to clicks and how much it jumps around while loading.",
        check: "We look at real-user data and fix slow images, heavy scripts and layout shifts.",
      },
      {
        term: "Structured data",
        plain: "Extra code that tells search engines what a page is: a service, an article, a FAQ or a business with an address.",
        check: "We add schema markup that matches your content and test it with Google's Rich Results Test.",
      },
      {
        term: "JavaScript rendering",
        plain: "If your text only appears after JavaScript runs, search engines may see an empty page or index it late.",
        check: "We make sure your key content is in the HTML your server sends, so Google sees it on the first visit.",
      },
    ],
  },
  proof: {
    eyebrow: "Proof & expertise",
    heading: "Real results, and a real person behind the work.",
    ...breinrockResult,
    resultText:
      "Since we took over SEO for Breinrock, a fintech platform, its organic search traffic has doubled. Our client agreement keeps the exact figures private, but we're happy to walk you through the approach on a call.",
    principles: [
      {
        title: "No ranking guarantees",
        desc: "Nobody controls Google. Anyone who promises first place is guessing.",
      },
      {
        title: "No shortcuts",
        desc: "We follow Google's Search Essentials, so your site never risks a penalty.",
      },
      {
        title: "You own everything",
        desc: "Content, accounts and data stay yours if we stop working together.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    heading: "How our SEO process works.",
    steps: [
      {
        title: "Audit",
        desc: "We crawl your site, check Search Console and review your competitors to find what holds you back.",
      },
      {
        title: "Plan",
        desc: "You get a clear roadmap: which pages to fix, which to create and the keywords each one targets.",
      },
      {
        title: "Fix & create",
        desc: "We fix technical issues in the code, improve existing pages and publish new content.",
      },
      {
        title: "Measure & improve",
        desc: "Every month we report rankings, traffic and leads, then adjust the plan based on what works.",
      },
    ],
  },
  fit: {
    heading: "Is SEO right for your business right now?",
    lead: "SEO pays off best when people already search for what you offer and you can give it a few months.",
    forYou: [
      "People already search Google for the service or product you sell.",
      "You want steady leads that keep coming when you pause ad spend.",
      "Your website is live, or you're planning a rebuild and want SEO built in.",
      "You can give us access to Google Search Console and Analytics.",
    ],
    notYet: [
      "You need leads this week. Paid ads work faster for that.",
      "Your product category is so new that nobody searches for it yet.",
      "You want a guaranteed first place. No honest agency can promise that.",
      "Your offer or website is about to change completely.",
    ],
    note: "If that's you, we'll say so on the call and suggest what will work better.",
  },
  audit: {
    badge: "Free SEO audit",
    heading: "Find out what's holding your site back, for free.",
    body: "Send us your website. We check it by hand, alongside our tools, and send you a short report with the biggest issues and how to fix them.",
    includes: [
      "Indexing and crawl check (robots.txt, sitemap, noindex tags)",
      "Speed and Core Web Vitals review",
      "Quick keyword and competitor snapshot",
      "Your top 5 fixes, ranked by impact",
    ],
    footnote: "Best for businesses with a live website and a clear service or product.",
    formHeading: "Request your free SEO audit",
    formSubject: "Free SEO Audit Request from snaperdigital.com",
    submitLabel: "Request my free audit",
    messageLabel: "Tell us about your website and goals",
    messagePlaceholder:
      "Your website URL, your main services and the searches you want to show up for.",
  },
  faqHeading: "SEO questions, answered.",
  faqIntro: "Straight answers to what business owners ask us most about SEO.",
  faqs: [
    {
      question: "How long does SEO take to work?",
      answer:
        "Google's own guidance says SEO usually needs four months to a year to show results. Technical fixes can show up sooner, often within a few weeks, once Google re-crawls the fixed pages. New content and links take longer to build momentum.",
    },
    {
      question: "How much do SEO services cost?",
      answer:
        "It depends on the size of your site, how competitive your market is and how much content you need. We price each project after the free audit, so you know the scope and cost before you commit to anything.",
    },
    {
      question: "Can you guarantee first place on Google?",
      answer:
        "No, and be careful with anyone who does. Google itself says no one can guarantee a #1 ranking. We commit to the work, clear reporting and steady progress on the numbers that matter to your business.",
    },
    {
      question: "What is technical SEO?",
      answer:
        "Technical SEO covers everything that helps search engines crawl, read and index your site: robots.txt, XML sitemaps, redirects, canonical tags, page speed, structured data and clean HTML. If the technical side is broken, great content still struggles to rank.",
    },
    {
      question: "Why are my pages not indexed by Google?",
      answer:
        "The most common causes are a noindex tag, a robots.txt rule that blocks the page, a canonical tag pointing to another URL, or content Google sees as thin or duplicate. The Page indexing report in Google Search Console shows the reason for each page, and we fix them one by one.",
    },
    {
      question: "What's the difference between SEO and paid ads?",
      answer:
        "Ads put you at the top of results for as long as you pay for each click. SEO earns organic positions that keep bringing visitors without a cost per click. Most businesses do best with ads for quick wins and SEO for long-term growth.",
    },
    {
      question: "Do I need to rebuild my website for SEO?",
      answer:
        "Usually not. Most sites improve with targeted fixes. If your site is very slow, built on a limiting platform or hard to edit, a rebuild can cost less in the long run. We also build websites, so we'll tell you which option makes more sense.",
    },
    {
      question: "Does SEO help with AI search like ChatGPT?",
      answer:
        "Yes. ChatGPT, Perplexity and Google's AI Overviews pull from pages that search engines already find and trust, so strong SEO is the base. Generative engine optimization (GEO) adds the extra steps that help AI tools mention and cite you.",
    },
    {
      question: "What do you need from me to get started?",
      answer:
        "Access to Google Search Console and Google Analytics, a short call about your customers and services, and one person on your side who can approve changes. We handle the rest.",
    },
  ],
  related: [
    {
      href: "/services/generative-engine-optimization",
      title: "Generative engine optimization",
      desc: "Get your business mentioned and cited in ChatGPT, Perplexity and Google AI Overviews.",
    },
    {
      href: "/services/web-development",
      title: "Web development",
      desc: "Fast, custom websites with technical SEO built in from day one.",
    },
    {
      href: "/work",
      title: "Our work",
      desc: "See the websites we've built and the results they brought our clients.",
    },
  ],
};

export const geoPage: SearchServicePage = {
  id: "geo",
  path: "/services/generative-engine-optimization",
  metaTitle: "Generative Engine Optimization Services | Snaper Digital",
  metaDescription:
    "GEO services that get your business mentioned and cited in ChatGPT, Perplexity and Google AI Overviews. Built on solid SEO. Get a free AI search audit.",
  name: "Generative Engine Optimization (GEO)",
  serviceType: "Generative engine optimization",
  authorSlug: "mihailo-dencev",
  dateModified: "2026-12-11",
  hero: {
    eyebrow: "Generative engine optimization",
    title: "GEO services that get your business",
    titleAccent: "cited in AI search.",
    lead: "When people ask ChatGPT, Perplexity or Google's AI Overviews for a recommendation, those tools name a few businesses and link their sources. We help make yours one of them, and make sure what AI says about you is accurate.",
    cta: "Get a free AI search audit",
    ctaNote: "We check what AI tools say about your business today. No obligation.",
    trustPoints: [
      "Built on solid technical SEO",
      "Tracked with real prompts, not guesses",
      "Honest about what GEO can and can't do",
    ],
  },
  answer: {
    eyebrow: "The short answer",
    heading: "What is generative engine optimization (GEO)?",
    paragraphs: [
      "Generative engine optimization (GEO) is the work of making your business easy for AI tools to find, understand and recommend. ChatGPT, Perplexity, Gemini and Google's AI Overviews write an answer instead of listing ten links, and they often cite the pages they used.",
      "GEO aims to get your pages into those citations and your brand into those answers. You may also hear it called AI search optimization, answer engine optimization (AEO) or LLM optimization. They all describe the same goal.",
    ],
    keyPoints: [
      {
        title: "SEO",
        desc: "Gets your pages ranked in Google's list of results, so people click through to you.",
      },
      {
        title: "GEO",
        desc: "Gets your brand mentioned and your pages cited inside the answers AI tools write.",
      },
      {
        title: "Together",
        desc: "AI tools lean on pages search engines already trust. SEO is the base GEO builds on.",
      },
    ],
  },
  problems: {
    badge: "Why AI skips you",
    heading: "AI tools only recommend businesses they can read and trust.",
    lead: "When we audit a site for AI search, the same three problems keep showing up.",
    items: [
      {
        icon: "robot",
        title: "AI crawlers are blocked",
        desc: "Many sites block AI bots in robots.txt or through a firewall setting, often by accident. If the bot can't read your pages, the AI tool can't cite them.",
      },
      {
        icon: "code",
        title: "Your content hides behind JavaScript",
        desc: "Most AI crawlers read the raw HTML and don't run JavaScript. If your text only appears after scripts load, they see an empty page.",
      },
      {
        icon: "quote",
        title: "Your pages don't give clear answers",
        desc: "AI tools quote short, specific passages. Vague marketing copy with no facts, prices or definitions gives them nothing to quote.",
      },
    ],
  },
  services: {
    eyebrow: "What we do",
    heading: "What our GEO services include.",
    lead: "AI tools weigh technical access, clear content and what others say about you, so we work on all three.",
    items: [
      {
        icon: "search",
        title: "AI visibility audit",
        desc: "We ask ChatGPT, Perplexity, Gemini and Google AI Overviews the questions your customers ask, and record who gets mentioned and cited.",
      },
      {
        icon: "robot",
        title: "AI crawler access",
        desc: "We check robots.txt, firewall and CDN settings so the bots behind AI search can reach your pages.",
      },
      {
        icon: "pencil",
        title: "Answer-first content",
        desc: "We restructure key pages so each one opens with a clear, quotable answer backed by facts, examples and sources.",
      },
      {
        icon: "tree",
        title: "Structured data & entities",
        desc: "Schema markup and consistent business details help AI tools connect your website, brand and services correctly.",
      },
      {
        icon: "quote",
        title: "Brand mentions & citations",
        desc: "AI tools trust what other sites say about you. We work on reviews, directories, industry lists and press mentions.",
      },
      {
        icon: "chart",
        title: "Prompt tracking & reporting",
        desc: "Each month we re-run a fixed set of prompts and report your mentions, citations and AI referral traffic in plain language.",
      },
    ],
  },
  technical: {
    eyebrow: "Technical GEO, explained",
    heading: "The technical side of GEO, in plain words.",
    lead: "AI search runs on crawlers, indexes and HTML, just like Google. Here is what we check and why it matters.",
    items: [
      {
        term: "AI crawlers in robots.txt",
        plain: "Each AI company runs its own bots, such as OAI-SearchBot and GPTBot for OpenAI, PerplexityBot for Perplexity and ClaudeBot for Anthropic. Your robots.txt decides which ones may visit.",
        check: "We set the rules on purpose: allow the bots that power AI search, and decide with you about bots that only collect training data.",
      },
      {
        term: "Google-Extended",
        plain: "A robots.txt setting that controls whether Google may use your content for Gemini. It doesn't affect your Google rankings or AI Overviews, which rely on regular Googlebot.",
        check: "We explain the trade-off and set it the way you choose.",
      },
      {
        term: "Firewalls & bot protection",
        plain: "Services like Cloudflare can block AI crawlers by default, even when your robots.txt allows them.",
        check: "We review your CDN and firewall rules and check server logs to confirm AI bots actually get through.",
      },
      {
        term: "Server-side rendering",
        plain: "Your page text should be in the HTML your server sends, not added later by JavaScript in the browser.",
        check: "We test your pages the way an AI crawler sees them and fix any page that comes back empty.",
      },
      {
        term: "Bing indexing",
        plain: "Microsoft Copilot runs on Bing's index, and other AI tools use Bing data too. Many sites never set up Bing Webmaster Tools.",
        check: "We verify your site in Bing Webmaster Tools, submit your sitemap and set up IndexNow so updates get picked up fast.",
      },
      {
        term: "Structured data",
        plain: "Schema markup labels your business, services, articles, authors and FAQs in a format machines read without guessing.",
        check: "We add Organization, Service, Article and FAQ schema that matches what's on each page.",
      },
      {
        term: "llms.txt",
        plain: "A proposed file that lists your key pages for AI tools. It's still a proposal, and the major AI search tools haven't confirmed they use it.",
        check: "We can add it because it takes little effort, but we won't sell it to you as a fix.",
      },
      {
        term: "Page structure & speed",
        plain: "Crawlers give up on slow or broken pages. Clear headings, short paragraphs, lists and tables make passages easy to pull out.",
        check: "We fix load times and structure each page so every section answers one question.",
      },
    ],
  },
  proof: {
    eyebrow: "Proof & expertise",
    heading: "GEO built by people who get results in search.",
    ...breinrockResult,
    resultText:
      "Since we took over SEO for Breinrock, a fintech platform, its organic search traffic has doubled. That same search foundation is what AI tools draw on. Our client agreement keeps the exact figures private, but we're happy to walk you through the approach on a call.",
    principles: [
      {
        title: "No guaranteed AI mentions",
        desc: "AI answers change from one ask to the next. We track trends across many prompts, not one screenshot.",
      },
      {
        title: "SEO comes first",
        desc: "We won't sell GEO tactics on top of a site Google can't index properly.",
      },
      {
        title: "Honest reporting",
        desc: "You see mentions, citations and AI referral traffic, including the months when they dip.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    heading: "How our GEO process works.",
    steps: [
      {
        title: "Baseline",
        desc: "We run your customers' questions through the main AI tools and record where you and your competitors appear today.",
      },
      {
        title: "Fix access",
        desc: "We open the right doors for AI crawlers and fix rendering, indexing and schema problems.",
      },
      {
        title: "Improve content & mentions",
        desc: "We rewrite key pages answer-first, add facts and sources, and build mentions on sites AI tools trust.",
      },
      {
        title: "Track & adjust",
        desc: "We re-run the same prompts every month, report the changes and shift effort to what moves results.",
      },
    ],
  },
  fit: {
    heading: "Is GEO worth it for your business?",
    lead: "GEO makes the most sense when your buyers ask AI tools for advice before they pick a supplier.",
    forYou: [
      "Your customers compare options and ask for recommendations before buying.",
      "You already have a working website and some visibility on Google.",
      "Competitors show up in ChatGPT or AI Overviews answers and you don't.",
      "You have expertise, data or examples that make your content worth quoting.",
    ],
    notYet: [
      "Google can't index your site properly yet. Start with SEO.",
      "You sell a low-cost impulse product people don't research.",
      "You want a guaranteed mention in ChatGPT. Nobody can promise that.",
      "No one on your team has time to review content or answer questions.",
    ],
    note: "Not sure? The free audit shows where you stand, and we'll tell you if SEO should come first.",
  },
  audit: {
    badge: "Free AI search audit",
    heading: "See what AI tools say about your business today.",
    body: "Tell us your website and the questions your customers ask. We test them in the main AI tools, check whether AI crawlers can read your site, then send you a short report.",
    includes: [
      "Answers from ChatGPT, Perplexity, Gemini and AI Overviews for your key questions",
      "Which competitors get mentioned and cited instead of you",
      "AI crawler access check (robots.txt, firewall, rendering)",
      "Your top fixes, ranked by impact",
    ],
    footnote: "Best for B2B and service businesses whose buyers research before they buy.",
    formHeading: "Request your free AI search audit",
    formSubject: "Free AI Search (GEO) Audit Request from snaperdigital.com",
    submitLabel: "Request my free audit",
    messageLabel: "Tell us about your business",
    messagePlaceholder:
      "Your website URL, what you sell and 2-3 questions your customers might ask an AI tool.",
  },
  faqHeading: "GEO questions, answered.",
  faqIntro: "What business owners ask us most about AI search and generative engine optimization.",
  faqs: [
    {
      question: "What is the difference between GEO and SEO?",
      answer:
        "SEO helps your pages rank in Google's list of results. GEO helps your brand get mentioned and your pages cited inside AI-written answers in tools like ChatGPT, Perplexity and Google AI Overviews. Both rely on the same base: a site crawlers can read and content people trust.",
    },
    {
      question: "Do I still need SEO if I invest in GEO?",
      answer:
        "Yes. AI search tools pull from pages that search engines have already crawled and indexed. Google's AI Overviews use Google's own index, and Microsoft Copilot uses Bing's. If your SEO foundations are weak, GEO has little to build on.",
    },
    {
      question: "How do I get my business mentioned by ChatGPT?",
      answer:
        "Make sure OpenAI's search crawler (OAI-SearchBot) can access your site, publish pages that answer your customers' questions clearly, keep your business details consistent across the web and earn mentions on sites your industry trusts. ChatGPT tends to cite pages that give direct, specific answers.",
    },
    {
      question: "How do you measure GEO results?",
      answer:
        "We track a fixed set of prompts across the main AI tools every month and record mentions, citations and where your brand appears in the answer. We also track referral visits from AI tools in Google Analytics, such as traffic from chatgpt.com and perplexity.ai.",
    },
    {
      question: "Should I block AI crawlers in robots.txt?",
      answer:
        "It depends on the bot. Blocking search bots like OAI-SearchBot or PerplexityBot can keep you out of AI answers. Blocking training bots like GPTBot or Google-Extended stops your content being used to train models, and it doesn't remove you from Google Search. We walk you through each choice.",
    },
    {
      question: "Is llms.txt worth adding?",
      answer:
        "It's cheap to add and does no harm, but it's still a proposal. The major AI search tools haven't confirmed they use it, so it shouldn't be the center of any GEO plan.",
    },
    {
      question: "How long does GEO take to show results?",
      answer:
        "Technical fixes like unblocking crawlers can take effect within weeks, once AI tools re-crawl your pages. Earning regular mentions and citations takes longer, usually several months of content and brand work, much like SEO.",
    },
    {
      question: "How much do GEO services cost?",
      answer:
        "Cost depends on how much technical work, content and outreach your site needs. We scope it after the free audit, so you see the exact plan and price before you decide.",
    },
    {
      question: "Is GEO the same as AEO or LLM optimization?",
      answer:
        "Mostly, yes. Answer engine optimization (AEO), AI search optimization and LLM optimization (LLMO) all describe making your content easy for AI tools to find and quote. We use GEO as the umbrella term.",
    },
  ],
  related: [
    {
      href: "/services/seo",
      title: "SEO services",
      desc: "Technical SEO, content and links that get your business found on Google.",
    },
    {
      href: "/services/web-development",
      title: "Web development",
      desc: "Fast, server-rendered websites that both Google and AI crawlers can read.",
    },
    {
      href: "/work",
      title: "Our work",
      desc: "See the websites we've built and the results they brought our clients.",
    },
  ],
};

export const searchServicePages = [seoPage, geoPage];
