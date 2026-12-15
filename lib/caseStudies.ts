export type WorkItem = {
  text: string;
  /** "live" = changed on the live site and checked; "delivered" = drafted/audited and handed over for review */
  status: "live" | "delivered";
};

export type WorkGroup = { title: string; items: WorkItem[] };

export type CaseStudy = {
  slug: string;
  title: string;
  sector: string;
  region: string;
  period: string;
  summary: string;
  problem: string;
  groups: WorkGroup[];
  /** true = a scope overview: the type of work done for this kind of site, with no client-specific changes or results */
  overview?: boolean;
  honestNote: string;
  cardHighlights: string[];
};

const live = (text: string): WorkItem => ({ text, status: "live" });
const done = (text: string): WorkItem => ({ text, status: "delivered" });

export const caseStudies: CaseStudy[] = [
  {
    slug: "specialist-disability-accommodation-perth",
    title: "Specialist disability accommodation provider, Perth",
    sector: "Specialist Disability Accommodation (NDIS)",
    region: "Perth, WA",
    period: "July to December 2026",
    summary:
      "A WordPress site with plenty of search demand but almost no clicks. The work covered a full audit, fixing claims that could not be verified, a content plan built on NDIS facts, and a round of technical fixes checked live.",
    problem:
      "People were seeing the site in search but not choosing it. The audit found a broken click-to-call link, no LocalBusiness schema, six blog posts competing for the same \"NDIS SDA rules\" query, and no NDIS registration number or named authors, which matter a lot for a regulated provider.",
    groups: [
      {
        title: "Audit and diagnosis",
        items: [
          done("Full site audit of 32 pages across technical, content, on-page, schema, speed and AI-search readiness."),
          done("Keyword cannibalization report: three conflicts confirmed with Search Console data (respite accommodation across 3 pages, \"sda rules\" across 7 URLs, \"sda housing perth\" across 11 URLs), two more flagged as inferred."),
          done("Content gap queries report and a local-page opportunities report."),
        ],
      },
      {
        title: "Content and claims",
        items: [
          live("Blog on NDIS SDA design categories published on 01/12/2026, with FAQPage schema added and checked live on 02/12/2026."),
          done("Rewrote claims on the rules post, home page and SDA guide that could not be backed by ndis.gov.au, and re-scoped the SDA funding post."),
          done("12-step content playbook and an internal linking plan, with an NDIS fact-check report; anything not verified on ndis.gov.au is marked low confidence."),
        ],
      },
      {
        title: "Technical fixes from the Semrush audit",
        items: [
          live("7 fix steps done in WordPress and checked live on 15/12/2026: blank links, an old post drafted and the sitemap cleaned, a broken anchor link, 8 property pages given extra internal links, a thin property page expanded to 433 words, Maps links moved to https with an accessible label, and the home page heading order."),
          done("Still open: a policy page heading and meta description (blocked by an editor error), two leftover links on one page, and a crawl-blocking export to review before re-running the audit."),
        ],
      },
      {
        title: "Off-page and brand mentions",
        items: [
          done("A set of 10 articles plus a Quora post, publisher prospects, outreach drafts and a listings submission pack."),
          done("Brand mentions checklist, re-checked by QA on 07/12/2026."),
        ],
      },
    ],
    honestNote:
      "No ranking or traffic change is claimed here. The plan is to re-import Search Console data after the changes have had time to settle and report what actually moved.",
    cardHighlights: [
      "Full audit and cannibalization report",
      "Design-categories blog live with FAQ schema",
      "7 technical fixes checked live",
    ],
  },
  {
    slug: "hemp-skincare-ecommerce-australia",
    title: "Hemp skincare eCommerce store, Australia",
    sector: "Skincare and eCommerce",
    region: "Australia",
    period: "November to December 2026",
    summary:
      "A WooCommerce store with demo content, thin metadata and claims that needed checking. The work started with a crawl and audit, then moved to titles, schema, page copy and cleanup that the client's team made live.",
    problem:
      "The site was close to invisible: very few impressions and an average position far from page one. Titles were generic (the home page title was just \"Home\" plus the shop name), leftover demo content was still on the site, and some product text made claims the business could not support.",
    groups: [
      {
        title: "Audit and research",
        items: [
          done("Live crawl inventory, technical audit, page-by-page on-page audit of 37 URLs, and a separate audit of pages outside the sitemap."),
          done("Keyword and competitor research on 74 terms, a competitor keyword gap and a content gap report. No search volume or difficulty numbers were available, so none are quoted."),
          done("AEO and GEO readiness audit, plus AI-mode competitor research."),
        ],
      },
      {
        title: "Live changes, checked on the live site (07/12/2026)",
        items: [
          live("Titles and meta descriptions for pages 1 to 31 (home, about, shop, categories, 12 products, guides, policy pages) are live."),
          live("Noindex added to tags, brands, team and slider pages; author archives redirected; demo pages and template categories removed (now 404)."),
          live("One H1 on the shop page, category links cleaned up, an image copied from another company's site removed, and unverifiable claims taken off the hulled seeds product page."),
          live("Site address moved fully to https and redirects and robots.txt confirmed."),
        ],
      },
      {
        title: "Content, schema and AI search",
        items: [
          done("Page copy for the home page, about page, categories and 15 products, plus FAQ answer blocks with JSON-LD."),
          done("Organization and Product schema with shipping and returns, whole-site meta and schema for 39 pages, and an llms.txt and AI crawler pack."),
          done("Answer blocks written for every page, with the ones that depend on client answers held back."),
        ],
      },
    ],
    honestNote:
      "Several items wait on the client, such as product facts and wording they have to confirm, so they are not forced through. The first Search Console re-import after the changes settle will show whether visibility has moved; until then no result is claimed.",
    cardHighlights: [
      "37-URL on-page audit and 74-term keyword research",
      "Titles and metas for 31 pages live",
      "Demo content removed, schema pack delivered",
    ],
  },
  {
    slug: "ndis-support-coordination-perth",
    title: "NDIS support coordination provider, Perth",
    sector: "NDIS support coordination",
    region: "Perth, WA",
    period: "October to December 2026",
    summary:
      "A site whose search clicks came almost entirely from people who already knew the brand. The work was a technical audit, a safer rewrite of the support coordination page and an article aimed at people who have not heard of the provider yet.",
    problem:
      "Nearly all clicks came from searching the brand name, so almost nobody was finding the site through the services people actually look for. Separately, the technical audit found an exposed server information page and an out-of-date PHP version.",
    groups: [
      {
        title: "Technical audit",
        items: [
          done("Audit built from 8 Semrush exports and a read-only live check, with issues ranked by severity and a fix plan for a technical reviewer."),
          done("Flagged an exposed server information page and an old PHP version as urgent."),
          done("Checked which off-scope URLs still showed in Search Console but already redirect on the live site, so nothing was removed that did not need to be."),
        ],
      },
      {
        title: "Content",
        items: [
          done("Keyword clusters for support coordination, and a safer rewrite of the support coordination page where NDIS statements are marked for confirmation."),
          done("Article on what independent support coordination is and how to check a provider, aimed at people searching before they know a name."),
          done("Keyword cannibalization and local page opportunity reports."),
        ],
      },
      {
        title: "Brand mentions",
        items: [done("Brand mentions checklist, re-checked by QA on 07/12/2026.")],
      },
    ],
    honestNote:
      "Everything here was handed over as drafts for review and the NDIS wording is marked for owner confirmation. No ranking or traffic result is claimed.",
    cardHighlights: [
      "Technical audit from 8 Semrush exports",
      "Support coordination page rewrite",
      "Article for non-brand searches",
    ],
  },
  {
    slug: "ndis-allied-health-perth",
    title: "NDIS allied health and therapy provider, Perth",
    sector: "NDIS allied health and therapy",
    region: "Perth, WA",
    period: "October to December 2026",
    summary:
      "A therapy site with a lot of queries sitting just off page one. The work found which of those queries the site did not answer and wrote or rewrote the articles to answer them.",
    problem:
      "Most queries ranked on page two or lower and most clicks came from the brand name. For most of the queries sitting just off page one, the exact wording people search for was missing from the site.",
    groups: [
      {
        title: "Gap analysis",
        items: [
          done("Content gap queries report, and a positions 10 to 20 report that checks each query against all 35 pages."),
          done("AEO and GEO gap check, plus keyword cannibalization and local page opportunity reports."),
        ],
      },
      {
        title: "Pages and articles",
        items: [
          done("Page change checklist and spelling fixes for the existing pages."),
          done("Rewrote the speech therapy funding guide (1,544 words) and the physiotherapy guide (1,512 words), each with a query fan-out map."),
          done("New group therapy article (1,548 words) and a new functional capacity assessment article (2,566 words), with a note for clinician review before publishing."),
        ],
      },
      {
        title: "Off-page and brand mentions",
        items: [
          done("11 articles and a Quora post on preparing for a functional capacity assessment."),
          done("Brand mentions checklist, re-checked by QA on 07/12/2026."),
        ],
      },
    ],
    honestNote:
      "Articles are drafts that need owner and clinician sign-off before publishing, so nothing here is marked live. No ranking or traffic result is claimed.",
    cardHighlights: [
      "Near-page-one queries checked against every page",
      "4 articles written or rewritten (1,500 to 2,500 words)",
      "Off-page article set and brand mentions plan",
    ],
  },
  {
    slug: "ndis-plan-management-western-australia",
    title: "NDIS plan management provider, Western Australia",
    sector: "NDIS plan management",
    region: "Western Australia",
    period: "October to December 2026",
    summary:
      "A small site that already ranked for its own name. The work focused on queries just off page one, two explainer articles for people managing NDIS budgets, and a check for a duplicate copy of the site on another host.",
    problem:
      "Most clicks came from brand-name searches. Many queries sitting just off page one did not appear as a phrase anywhere on the site, and an alternate hosting address for the site needed checking for duplicate-content risk.",
    groups: [
      {
        title: "Research and gaps",
        items: [
          done("Keyword research on 41 terms, a content gap report and a positions 10 to 20 report."),
          done("Page change checklist (two QA rounds) including an urgent correction to establishment-fee wording on the plan management page."),
        ],
      },
      {
        title: "Content",
        items: [
          done("NDIS budgeting blog and a plan management guidelines blog, each taken through two QA rounds."),
          done("Query fan-out clusters, and a search results check on shared management versus plan management wording."),
        ],
      },
      {
        title: "Technical and off-page",
        items: [
          done("Audit of an alternate hosting address for the site, written up with its confidence limits stated."),
          done("A \"no claims\" off-page pack of 10 articles and a Quora post, plus a brand mentions checklist."),
        ],
      },
    ],
    honestNote:
      "All items are drafts for review; fee wording and NDIS statements are marked for the owner to verify on ndis.gov.au. No ranking or traffic result is claimed.",
    cardHighlights: [
      "Near-page-one queries analysed against every page",
      "Two NDIS budgeting articles through 2 QA rounds",
      "Duplicate host audit and off-page pack",
    ],
  },
  {
    slug: "ndis-disability-services-perth",
    title: "NDIS disability services provider, Perth",
    sector: "NDIS disability services",
    region: "Perth, WA",
    period: "November 2026",
    summary:
      "A site that already gets a lot of visibility in search. The work looked for pages that needed wording the owner could not leave out, including a time-sensitive NDIS claiming rule, and for queries near page one.",
    problem:
      "Huge visibility but a low click rate outside the brand name. Separately, the NDIS claiming rules were about to change on 01/12/2026 and the plan management page did not mention it.",
    groups: [
      {
        title: "Time-sensitive page changes",
        items: [
          done("Drafted a section for the plan management page on the new 90-day claiming rule starting 01/12/2026, to be checked by the owner before publishing."),
          done("Page change checklist in two versions (the second after QA round two)."),
        ],
      },
      {
        title: "Search gaps",
        items: [
          done("Content gap queries report."),
          done("Positions 10 to 20 edits, so near-page-one queries get natural wording on the right pages."),
        ],
      },
    ],
    honestNote:
      "Everything here is a draft for the owner and an SEO lead. NDIS statements are marked for verification. No ranking or traffic result is claimed.",
    cardHighlights: [
      "90-day claiming rule section drafted before 01/12/2026",
      "Content gap and near-page-one reports",
    ],
  },
  {
    slug: "ndis-plan-management-albany-wa",
    title: "NDIS plan management provider, Albany WA",
    sector: "NDIS plan management",
    region: "Albany, WA",
    period: "July to August 2026",
    summary:
      "A plan management site with the right topics but weak on-page signals. The work covered a page-by-page optimisation plan, answer-first content, FAQ schema, a location correction and monitoring that caught a heading regression.",
    problem:
      "The home page title had no location, the main heading had the keyword but no place, and body copy repeated \"NDIS plan manager\" so often it read as keyword stuffing. Nine of ten content images had empty alt text, and four FAQ answers in the page schema still held placeholder text. Later checks showed the site named Perth in its titles while its registered address was in the Albany region.",
    groups: [
      {
        title: "Audit and planning",
        items: [
          done("On-page report for the home page with before and after titles, meta description, headings, image alt text, internal links and schema (17/07/2026)."),
          done("Page-by-page optimisation plan for all 8 core pages, with ready-to-paste copy and the AEO, GEO and AIO reason behind each change (21/07/2026, updated 22/07/2026)."),
          done("Search Console opportunity report across 18 pages, cross-checked against GA4 sessions, with a ranked action list."),
          done("Backlink audit, internal linking plan, and a rewrite and redirect plan for the blog posts."),
        ],
      },
      {
        title: "Content and schema",
        items: [
          live("Home page title and meta description rewritten with a location and a call to action, and the main heading updated to include the location (confirmed live in the 23/07/2026 monitoring baseline)."),
          live("FAQPage schema live on the home and About pages, six questions each, matching the visible answers with no placeholder text (checked 23/07/2026)."),
          done("Answer-first opening, a direct \"is plan management free?\" block and a \"why choose us\" section drafted for the home page."),
          done("Blog drafts, including a guide to choosing a plan manager and a plan manager versus support coordinator FAQ with schema."),
        ],
      },
      {
        title: "Monitoring and corrections",
        items: [
          live("Monitoring runs on 23/07/2026 and 24/07/2026 checked all 8 pages for status, titles, canonicals, schema, robots.txt, sitemap and llms.txt."),
          live("Caught a regression on 24/07/2026: the home heading had changed from the location to \"W.A\", creating a mismatch with the title. Flagged for the client to confirm or revert."),
          done("Location audit and draft corrections across the 8 pages, because the site's registered address sat in the Albany region while titles and descriptions said Perth. A real testimonial's stated location was deliberately left unchanged."),
        ],
      },
    ],
    honestNote:
      "No ranking or traffic change is claimed here. Items marked as drafts were handed over for the client's team to publish, and results were not measured before this work wrapped up.",
    cardHighlights: [
      "Page-by-page plan for 8 core pages",
      "Title, meta and heading rewrites live",
      "Monitoring caught a heading regression",
    ],
  },
  {
    slug: "managed-it-cybersecurity-massachusetts",
    title: "Managed IT and cybersecurity provider, Massachusetts",
    sector: "Managed IT and cybersecurity",
    region: "Massachusetts, USA",
    period: "",
    overview: true,
    summary:
      "An overview of the SEO scope for a managed IT and cybersecurity site: a sound technical base, clear service pages, local and trust signals, and content that AI assistants can quote.",
    problem:
      "Managed IT buyers compare several providers before they call, and they look for proof: clear service pages, security credentials, local presence and plain answers about what is included. Sites in this space often spread several services across thin pages and give search engines little to understand them by.",
    groups: [
      {
        title: "Technical foundation",
        items: [
          done("Crawlability, indexing, site speed and Core Web Vitals review."),
          done("Structured data (JSON-LD) and consistent brand signals so search engines and AI know who the business is."),
        ],
      },
      {
        title: "Service and local pages",
        items: [
          done("Keyword research and search intent mapping for each core service, such as managed IT, cybersecurity and cloud support."),
          done("Titles, headings, content and internal links matched to what buyers actually search for."),
        ],
      },
      {
        title: "Trust and AI visibility",
        items: [
          done("Answer-first content and FAQ blocks for the questions buyers ask before choosing a provider."),
          done("Competitor analysis and white-hat citations and mentions to build authority."),
        ],
      },
    ],
    honestNote:
      "This is an overview of the type of work, not a list of specific changes or results for one site. Details of what was done and when are available on a call.",
    cardHighlights: ["Scope: technical and on-page SEO", "Service pages, schema and AI search"],
  },
  {
    slug: "b2b-lead-generation-global",
    title: "B2B lead generation company, global",
    sector: "B2B lead generation",
    region: "Global",
    period: "",
    overview: true,
    summary:
      "An overview of the SEO scope for a B2B lead generation site: pages built around buyer intent, a clean technical base, and content that earns trust with decision makers.",
    problem:
      "B2B buyers research for a long time and often ask AI assistants before they ever visit a site. Lead generation sites need pages that match each stage of that research, and they need to be easy for both search engines and AI to understand and cite.",
    groups: [
      {
        title: "Technical foundation",
        items: [
          done("Crawlability, indexing, speed and mobile review."),
          done("Structured data and entity signals so the brand is clearly defined."),
        ],
      },
      {
        title: "Intent and content",
        items: [
          done("Keyword research, search intent mapping and competitor analysis across the services and industries the company serves."),
          done("On-page optimisation of service pages, plus content briefs for supporting articles."),
        ],
      },
      {
        title: "AI search and authority",
        items: [
          done("AEO and GEO structure: direct answers, clear headings and FAQ blocks that are easy to quote."),
          done("White-hat link building and brand mentions to build trust with buyers."),
        ],
      },
    ],
    honestNote:
      "This is an overview of the type of work, not a list of specific changes or results for one site. Details of what was done and when are available on a call.",
    cardHighlights: ["Scope: intent-led keyword and content work", "Technical base and AI search structure"],
  },
  {
    slug: "online-pharmacy-ecommerce-usa",
    title: "Online pharmacy eCommerce store, USA",
    sector: "Online pharmacy and eCommerce",
    region: "USA",
    period: "",
    overview: true,
    summary:
      "An overview of the SEO scope for an online pharmacy store: product and category pages that search engines can read, accurate information, and trust signals that matter in a regulated category.",
    problem:
      "Online pharmacy shoppers want clear, accurate product information and reasons to trust the store. Large catalogues also create technical work: duplicate pages, thin product text and category structure that is hard for search engines to follow.",
    groups: [
      {
        title: "Catalogue and technical",
        items: [
          done("Crawlability, indexing and speed review across product and category pages."),
          done("Product and breadcrumb structured data, and a review of category structure and internal links."),
        ],
      },
      {
        title: "Product and category content",
        items: [
          done("Keyword research and search intent mapping for categories and products."),
          done("Titles, meta descriptions and on-page content written around what shoppers search for, with accurate, non-misleading wording."),
        ],
      },
      {
        title: "Trust and AI visibility",
        items: [
          done("E-E-A-T signals: clear policies, contact details and sourced information."),
          done("FAQ blocks and answer-first content for common buyer questions."),
        ],
      },
    ],
    honestNote:
      "This is an overview of the type of work, not a list of specific changes or results for one site. Details of what was done and when are available on a call.",
    cardHighlights: ["Scope: catalogue and technical SEO", "Product schema, trust and AI search"],
  },
  {
    slug: "architectural-hardware-railings-manufacturing",
    title: "Architectural hardware and railings manufacturer",
    sector: "Architectural hardware and railings",
    region: "Manufacturing",
    period: "",
    overview: true,
    summary:
      "An overview of the SEO scope for a manufacturer of architectural hardware and railings: clear product and category pages, specification-led content, and structure that both buyers and search engines can follow.",
    problem:
      "Buyers of architectural hardware search by product type, material, finish and specification, and often compare several suppliers at once. Manufacturer sites need clean category structure and detailed, well-organised product pages to be found for those searches.",
    groups: [
      {
        title: "Technical foundation",
        items: [
          done("Crawlability, indexing, image and page speed review for a product-heavy site."),
          done("Product structured data and a review of category hierarchy and internal links."),
        ],
      },
      {
        title: "Product and category pages",
        items: [
          done("Keyword research across product types, materials and applications."),
          done("Titles, headings and on-page content built around the specifications buyers search for."),
        ],
      },
      {
        title: "Content and authority",
        items: [
          done("Content briefs for guides and comparison pages that answer buyer questions."),
          done("White-hat link building and brand mentions in relevant trade and building sources."),
        ],
      },
    ],
    honestNote:
      "This is an overview of the type of work, not a list of specific changes or results for one site. Details of what was done and when are available on a call.",
    cardHighlights: ["Scope: product and category SEO", "Spec-led content and product schema"],
  },
  {
    slug: "ndis-housing-support-perth",
    title: "NDIS housing and support provider, Perth",
    sector: "NDIS housing and support",
    region: "Perth, WA",
    period: "",
    overview: true,
    summary:
      "An overview of the SEO scope for an NDIS housing and support provider: clear service and local pages, accurate NDIS information, and content that answers what participants and families ask.",
    problem:
      "Participants and families search carefully and want clear, accurate answers about what a provider offers and where. Providers in this space need local relevance, plain-language service pages and NDIS information that can be checked against official sources.",
    groups: [
      {
        title: "Technical and local",
        items: [
          done("Crawlability, indexing, speed and mobile review."),
          done("Local business structured data and consistent name, address and service details across the site."),
        ],
      },
      {
        title: "Service pages and content",
        items: [
          done("Keyword research and search intent mapping for housing and support services in Perth and Western Australia."),
          done("Titles, headings and content written in plain language around what participants search for."),
        ],
      },
      {
        title: "Accuracy and AI visibility",
        items: [
          done("NDIS statements checked against ndis.gov.au, with anything unverified marked for review."),
          done("FAQ blocks and answer-first content so assistants can quote the provider accurately."),
        ],
      },
    ],
    honestNote:
      "This is an overview of the type of work, not a list of specific changes or results for one site. Details of what was done and when are available on a call.",
    cardHighlights: ["Scope: local and service-page SEO", "NDIS-accurate content and FAQ schema"],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
