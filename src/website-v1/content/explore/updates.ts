import type { UpdateArticle } from "./types";

/**
 * Kansai Travel Updates. Checked daily; a record is added only for real news
 * that affects travellers and has been checked against an official or
 * primary source. Days with nothing new publish nothing. Never invent an
 * update to fill the page, and never publish one automatically.
 *
 * Template for a new record (status starts at "draft"):
 *
 *   {
 *     kind: "update", slug: "kebab-case-slug", title: "…", summary: "…",
 *     category: "Transportation Updates", area: "osaka", // or "kansai" for the whole region
 *     search: { intent: "…", primaryKeyword: "…", secondaryKeywords: [] },
 *     status: "draft",
 *     source: { name: "Official name", url: "https://…" },
 *     verifiedAt: "YYYY-MM-DD",
 *     validity: { type: "until", validFrom: "YYYY-MM-DD", validUntil: "YYYY-MM-DD" },
 *     //     or { type: "open", recheckBy: "YYYY-MM-DD" } (max 30 days after verifiedAt)
 *     quickAnswer: "What changed and what to do, in one or two sentences.",
 *     content: { whatsChanged: ["…"], whoIsAffected: ["…"], whatTravelersShouldDo: ["…"] },
 *     faq: [],            // optional: real traveller questions only
 *     cta: "privateGuide", // optional
 *     related: ["osaka-best-places"],
 *   }
 *
 * To publish: an editor sets `status: "published"`, `approval`, `publishedAt`
 * and `updatedAt`; the publish gate (rules.ts) must report no problems.
 */
export const UPDATE_ARTICLES: UpdateArticle[] = [
  {
    kind: "update",
    title: "Nakanoshima Bunraku Winter Performances with English Subtitles (29–30 January 2027)",
    slug: "nakanoshima-bunraku-winter-2027",
    summary:
      "Bunraku puppet theatre comes to Osaka City Central Public Hall in Nakanoshima on 29 and 30 January 2027, with Japanese and English subtitles. Advance adult tickets are 2,500 yen and go on sale on 19 December 2026.",
    category: "Events & Festivals",
    area: "osaka",
    search: {
      intent: "Can I see Bunraku with English subtitles in Osaka?",
      primaryKeyword: "Bunraku Osaka English subtitles",
      secondaryKeywords: [
        "When is Nakanoshima Bunraku in 2027?",
        "Nakanoshima Bunraku Winter 2027",
      ],
    },
    status: "published",
    approval: {
      by: "Connectrip Japan Editorial Team",
      at: "2026-11-29",
    },
    publishedAt: "2026-11-29",
    updatedAt: "2026-11-29",
    verifiedAt: "2026-11-28",
    source: {
      name: "City of Osaka",
      url: "https://www.city.osaka.lg.jp/keizaisenryaku/page/0000692225.html",
    },
    validity: {
      type: "until",
      validFrom: "2027-01-29",
      validUntil: "2027-01-30",
    },
    quickAnswer:
      "Bunraku puppet theatre comes to Osaka City Central Public Hall in Nakanoshima on 29 and 30 January 2027, with Japanese and English subtitles. Advance adult tickets are 2,500 yen and go on sale on 19 December 2026.",
    content: {
      whatsChanged: [
        "An executive committee formed by the City of Osaka and the Bunraku Association announced \"Nakanoshima Bunraku – Winter\", two performances aimed at people who have never seen Bunraku.",
        "The programme includes the Bunraku pieces Sagi Musume and Keisei Koibikyaku (Ninokuchi-mura scene), plus a rokyoku narrative-singing piece.",
        "Bunraku, Osaka's traditional puppet theatre, is inscribed as UNESCO Intangible Cultural Heritage.",
        "A photo session is held after each performance.",
      ],
      whoIsAffected: [
        "The performances have easy-to-follow Japanese subtitles and English subtitles, which makes this a good first Bunraku experience for international visitors.",
        "The venue is a historic hall in Nakanoshima, a short walk from Yodoyabashi, Kitahama and Naniwabashi stations.",
        "Children below primary-school age cannot enter, and under-16s need a guardian at the Friday evening performance.",
      ],
      whatTravelersShouldDo: [
        "Performances: Friday 29 January 2027 (doors 18:00, starts 18:30) and Saturday 30 January 2027 (doors 12:30, starts 13:00).",
        "Adults: 2,500 yen in advance or 3,000 yen on the day. High-school age and under: 500 yen in advance or 700 yen on the day (student ID required on the day). All seats are reserved.",
        "General ticket sales start on 19 December 2026 at 10:00; see the OSAKA BUNRAKU website for pre-sales and purchase options.",
        "Each performance has about 700 seats, allocated on a first-come basis. Performers and programme may change.",
      ],
    },
    cta: "featuredTour",
    related: [],
  },
];
