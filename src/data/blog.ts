// Published posts. Add one entry to publish another article. The blog, page
// metadata and sitemap use the same list, so there are no duplicate URLs.
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  sections: { title: string; paragraphs: string[]; points?: string[] }[];
  source?: { label: string; href: string };
};

export const POSTS: BlogPost[] = [
  {
    slug: "building-a-dls-kit-app",
    title: "Building a DLS kit app: what goes into a football companion",
    description: "A practical look at DLS Pro, football kit libraries, player tools and what founders should plan before commissioning a companion app.",
    category: "App development · Case study",
    publishedAt: "2026-12-29",
    readingTime: "5 min read",
    sections: [
      {
        title: "Start with a problem players already have",
        paragraphs: [
          "DLS Pro (formerly Dream Kit 25) is an Android app in my portfolio, built with Flutter and designed as a companion for Dream League Soccer. It brings together kit collections, player information and team-building tools. The public Google Play listing currently shows more than one million downloads as of December 29, 2026.",
          "A football companion isn't the game itself. It helps people with a specific task around the game, such as finding a kit, comparing players or planning their lineup. That distinction is useful when scoping a new app: you do not need to recreate the entire game to solve one valuable problem."
        ]
      },
      {
        title: "What the app brings together",
        paragraphs: ["The published app combines several workflows with different demands on navigation, data freshness and UI. If you're planning a similar product, identify which workflow matters most to your audience before building the rest."],
        points: [
          "Kit and logo discovery: browse collections and find the relevant asset without scrolling through an unstructured image folder.",
          "Player information and comparisons: give users a consistent way to compare the attributes that matter to their decisions.",
          "Squad planning and upgrade simulation: allow people to explore choices before committing to them in the game.",
          "Updates: plan how new content and seasonal changes reach users after the initial release."
        ]
      },
      {
        title: "What I'd clarify before a similar build",
        paragraphs: [
          "For a new companion app, the difficult questions are usually about the content and data, not just the screens. Who provides the data? Who owns the images? How often do assets change, and who keeps them accurate? A search or comparison screen can't stay useful if its underlying information goes stale.",
          "I would scope the smallest useful version first: one workflow, a small verified data set, and a clear way to maintain it. Then test navigation and performance with realistic content before adding extra features. For an app using third-party names, artwork or game-related assets, clarify licenses, permissions and store policies before publication."
        ],
        points: [
          "Specify the platforms and the first user journey.",
          "Define data sources, rights, update frequency and storage requirements.",
          "Choose monetization only after the core task works.",
          "Plan testing on real devices and a repeatable release process."
        ]
      },
      {
        title: "Flutter or native development?",
        paragraphs: [
          "Flutter was the technology used for this Android portfolio app. For a new client project spanning Android and iOS, one shared codebase is worth considering when much of the interface and business logic can be shared.",
          "If the product depends heavily on iPhone-specific system integration, SwiftUI may be a better choice. The right approach depends on the product, its maintenance requirements and the target platforms rather than a blanket rule that one framework always wins."
        ]
      },
      {
        title: "Building something similar?",
        paragraphs: [
          "If you're planning a football companion, sports utility or another content-driven mobile app, share the main problem you want to solve, which platforms you want to support, your existing content or API, and your launch timeline. That is enough to start a useful conversation about the MVP.",
          "DLS Pro is an unofficial companion application. The Dream League Soccer name and associated trademarks belong to their respective owners. This article is about the software development work, not an official affiliation or a promise about another app's downloads."
        ]
      }
    ],
    source: { label: "DLS Pro on Google Play (published features and download milestone)", href: "https://play.google.com/store/apps/details?id=com.sakib.dreamkit" },
  },
];

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

export function blogDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}
