// Published posts. Add one entry to publish another article. The blog, page
// metadata and sitemap use the same list, so there are no duplicate URLs.
export type ArticleBlock =
  | { type: "heading" | "subheading" | "paragraph"; text: string }
  | { type: "list" | "ordered" | "checklist"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "quote"; paragraphs: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  sections: { title: string; paragraphs: string[]; points?: string[] }[];
  blocks?: ArticleBlock[];
  source?: { label: string; href: string };
};

export const POSTS: BlogPost[] = [
  {
    "slug": "convert-lovable-web-app-to-iphone-app",
    "title": "How to Turn a Lovable Web App Into an iPhone App",
    "description": "Lovable now offers native mobile apps in beta. Compare that route with Capacitor, a custom iOS rebuild, or a web app, and plan your App Store release.",
    "category": "App Store Launch",
    "publishedAt": "2026-12-29",
    "readingTime": "8 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "You built a working product in Lovable. Customers can sign in, use its features, and access it from their phones. Now you want them to download it from the App Store."
      },
      {
        "type": "paragraph",
        "text": "The good news is that you may no longer need to start over. But there is an important recent change: on December 17, 2026, [Lovable launched native mobile app creation in beta](https://lovable.dev/blog/native-mobile-apps-in-lovable). Many older articles that describe Lovable as a web-only app builder are now out of date."
      },
      {
        "type": "paragraph",
        "text": "For an existing web product, there are still several sensible ways forward. The right route depends on the code you already have, the mobile experience you want, and who will be responsible for maintaining it after launch."
      },
      {
        "type": "heading",
        "text": "The four options at a glance"
      },
      {
        "type": "table",
        "header": [
          "Route",
          "Best for",
          "What it means"
        ],
        "rows": [
          [
            "Lovable mobile beta",
            "A compatible Lovable project with a suitable shared backend",
            "Build separate mobile interfaces inside Lovable and use its release workflow."
          ],
          [
            "Capacitor",
            "An existing client-side web app with useful, reusable features",
            "Package compiled web assets inside an iOS app and integrate native capabilities where appropriate."
          ],
          [
            "Custom mobile development",
            "A product requiring extensive native design, integrations, or independent control",
            "Build the mobile interface in SwiftUI, Flutter, or React Native while reusing suitable backend logic and APIs."
          ],
          [
            "Keep it as a web app",
            "A product that works well in mobile browsers and does not need store distribution",
            "Improve the mobile web experience and, when appropriate, make it installable on the Home Screen."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "I would not choose an approach simply because it produces an installable app fastest. I would choose the one that lets your business keep serving its existing users, ship a useful iPhone experience, and manage updates without an expensive emergency later."
      },
      {
        "type": "heading",
        "text": "Option 1: Use Lovable’s new native mobile beta"
      },
      {
        "type": "paragraph",
        "text": "Lovable's [current mobile-app documentation](https://docs.lovable.dev/features/mobile-apps) describes a mobile build path using Expo and React Native. It can create a new mobile project or extend a compatible existing project, sharing accounts and data with the website. The mobile interface is not just the website shown in a browser."
      },
      {
        "type": "paragraph",
        "text": "**Check your project type before you start.** Adding this mobile functionality to an existing site requires the newer TanStack Start stack. Older React/Vite projects need a separate upgrade to use this route, and that operation uses credits."
      },
      {
        "type": "paragraph",
        "text": "For an existing project, I would:"
      },
      {
        "type": "ordered",
        "items": [
          "Identify the current framework, backend, account system and live users.",
          "Back up the code and verify that recovery procedures are available.",
          "Define the mobile-specific workflow and identify must-have features.",
          "Ask Lovable to build the mobile version only after confirming compatibility and the consequences.",
          "Test on a real phone, not just in a preview."
        ]
      },
      {
        "type": "paragraph",
        "text": "Lovable currently adds mobile apps from the main project, not a draft, and documents that this addition cannot be reversed in place. Test changes safely; do not delete real records or run destructive database changes to make a demo look clean."
      },
      {
        "type": "paragraph",
        "text": "The beta is a promising option, but not the same as a production launch. If your requirements include a feature that the beta cannot support, a different architecture may be the better answer."
      },
      {
        "type": "subheading",
        "text": "How does publishing work in the beta?"
      },
      {
        "type": "paragraph",
        "text": "According to [Lovable’s App Store publishing instructions](https://docs.lovable.dev/features/mobile-apps-app-store), it can build, sign and upload the app to your Apple Developer account. You still need an appropriate Apple Developer Program membership, an App Store Connect record, required store information and review submission."
      },
      {
        "type": "paragraph",
        "text": "An uploaded build can then be installed through TestFlight. **A functioning TestFlight build is not approval for public App Store distribution.** Apple reviews the submitted app and makes the final decision."
      },
      {
        "type": "paragraph",
        "text": "There is an operational detail many founders overlook: where the website provides the app's backend, the mobile build depends on that published backend. Plan web and mobile updates so existing mobile installations keep working. Test with designated test data rather than making unplanned changes to real customer records."
      },
      {
        "type": "heading",
        "text": "Option 2: Convert the web app with Capacitor"
      },
      {
        "type": "paragraph",
        "text": "If you prefer to keep an existing web interface rather than create a separate mobile one, [Capacitor](https://capacitorjs.com/docs/getting-started) can be a practical option. It bundles an appropriate web application inside a mobile container and allows it to communicate with native platform functionality."
      },
      {
        "type": "paragraph",
        "text": "Start with a review of the exported code. Lovable provides [Git synchronization](https://docs.lovable.dev/integrations/github) so you can retain and work on your project outside its editor."
      },
      {
        "type": "paragraph",
        "text": "A suitable web project typically needs a working build output containing an HTML entry point and static client assets. The important qualification is that **not every Lovable project produces that kind of output**. A server-rendered TanStack Start project may require architectural changes to separate the client from server functions. Treat that as a technical task, not a configuration trick."
      },
      {
        "type": "paragraph",
        "text": "A representative existing static Vite app could follow this sequence (illustrative, not tested on an actual Lovable project for this article):"
      },
      {
        "type": "list",
        "items": [
          "Create a working branch; verify the existing web build and its output directory.",
          "Install a compatible version of Capacitor core, CLI and iOS platform packages; initialize the app with the bundle identifier you intend to keep.",
          "Confirm the configured web output directory matches the actual compiled asset folder.",
          "Add the iOS target, generate the web build, synchronize it, and open the native project in Xcode.",
          "Configure required capabilities and permissions, then test the core workflow on an iPhone."
        ]
      },
      {
        "type": "paragraph",
        "text": "The official [Capacitor workflow documentation](https://capacitorjs.com/docs/basics/workflow) explains how the compiled assets and native projects fit together. [Codemagic's Lovable conversion guide](https://docs.codemagic.io/yaml-quick-start/building-a-lovable-app/) covers another approach using cloud builds for suitable client-side projects."
      },
      {
        "type": "paragraph",
        "text": "Don't expose a private backend service key or other server-only credential inside the mobile app. An installed application can be inspected. Keep privileged actions on the server with appropriate authorization."
      },
      {
        "type": "heading",
        "text": "Option 3: Keep the backend, rebuild the mobile interface"
      },
      {
        "type": "paragraph",
        "text": "Suppose your Lovable web app helps customers book classes, but your mobile roadmap also requires reliable offline access, complex local state, or deep iPhone integrations."
      },
      {
        "type": "paragraph",
        "text": "Rather than trying to make every web screen feel native, I may recommend building just the mobile experience separately. Where the backend has suitable APIs and permissions, you can often retain the existing accounts, records, and business rules."
      },
      {
        "type": "paragraph",
        "text": "SwiftUI is worth evaluating for an iPhone-first product that depends heavily on Apple's ecosystem. An existing Flutter or React Native codebase may make sense where both mobile platforms matter and a shared implementation is valuable."
      },
      {
        "type": "paragraph",
        "text": "The objective is not to rewrite everything. The objective is to make the experience useful and maintainable."
      },
      {
        "type": "heading",
        "text": "Example: a class-booking web app"
      },
      {
        "type": "paragraph",
        "text": "Imagine a yoga studio uses Lovable to run its booking website. Members need to find available classes, reserve a spot, view their bookings, and cancel according to the studio's rules."
      },
      {
        "type": "paragraph",
        "text": "A mobile application should preserve that workflow, including the same account and availability data. If it adds a notification about an upcoming class, the notification needs to be tied to actual bookings and user preferences. If the device has no internet connection, show a clear state rather than pretend a booking was confirmed."
      },
      {
        "type": "paragraph",
        "text": "This is an example of how I would scope the problem, not a case study or a claim that one feature makes an app eligible for approval."
      },
      {
        "type": "heading",
        "text": "Before you submit: the mobile launch checklist"
      },
      {
        "type": "checklist",
        "items": [
          "Your Apple Developer account belongs to your business or authorized owner.",
          "The repository, backend, and release process are accessible to the owner.",
          "Sign-in, account recovery, session persistence, and account deletion work where applicable.",
          "The main workflow has been tested on real devices using safe test records.",
          "Native permissions and privacy disclosures match what the app actually does.",
          "Digital features and subscriptions follow applicable store purchase rules.",
          "Store screenshots, description, support, privacy, and reviewer instructions are accurate.",
          "The app provides genuine mobile utility rather than being a thin website wrapper.",
          "You know how to maintain web/backend compatibility and publish the next mobile update."
        ]
      },
      {
        "type": "paragraph",
        "text": "If you are unsure about the minimum-functionality requirement, read my [Guide to App Store Guideline 4.2 rejections](https://www.najmulmyself.com/blog/app-store-rejection-guideline-4-2) and always consult [Apple's current App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)."
      },
      {
        "type": "heading",
        "text": "Do you still need an app developer?"
      },
      {
        "type": "paragraph",
        "text": "You may not. If Lovable's beta supports what your product needs and the release process works, complete it yourself."
      },
      {
        "type": "paragraph",
        "text": "But if you have an older project, a live backend that you cannot risk breaking, complicated sign-in or subscriptions, a rejected App Store submission, or requirements outside the mobile builder's capabilities, a scoped technical review can save unnecessary rework."
      },
      {
        "type": "paragraph",
        "text": "**Already built something in Lovable and unsure how to get it onto an iPhone?**"
      },
      {
        "type": "paragraph",
        "text": "I'm Najmul Huda, an independent iOS and mobile app developer. Share your existing project link, the primary flow you want users to complete, the framework if known, and the problem blocking your launch. Please don't send passwords, production API keys or private customer data."
      },
      {
        "type": "paragraph",
        "text": "[Discuss your mobile app](https://www.najmulmyself.com/#contact). I'll help you decide between the existing Lovable mobile route, a conversion, a focused rebuild, or staying on the web before you commit to development."
      },
      {
        "type": "paragraph",
        "text": "No developer can guarantee Apple's review outcome."
      }
    ]
  },
  {
    "slug": "app-store-rejection-guideline-4-2",
    "title": "App Store Rejected Under Guideline 4.2? How to Fix It",
    "description": "Apple rejected your app for minimum functionality? Learn how to identify the issue, add genuine mobile value, test the fix, and resubmit.",
    "category": "App Store Launch",
    "publishedAt": "2026-12-29",
    "readingTime": "7 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "You've finished your iPhone app, uploaded a build, and waited for review. Then Apple sends a rejection under Guideline 4.2: Minimum Functionality."
      },
      {
        "type": "paragraph",
        "text": "At this point, it's tempting to add a splash screen, change the navigation bar, or install a native plugin and submit the app again. But cosmetic changes may leave the real problem untouched."
      },
      {
        "type": "paragraph",
        "text": "I would start with a different question: **what useful thing can a person do with your app that is worth installing it for?** Answer that before deciding whether you need more features, better review notes, or a different architecture."
      },
      {
        "type": "heading",
        "text": "What does Apple’s Guideline 4.2 mean?"
      },
      {
        "type": "paragraph",
        "text": "Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#minimum-functionality) require an app to provide genuine value as an app, rather than serve only as a repackaged website. The rules also address some link collections, promotional apps, commercially generated templates, and apps that rely on another app to function."
      },
      {
        "type": "paragraph",
        "text": "A simple app can be useful. The problem isn't necessarily a small number of screens or a lightweight feature set. It's whether the experience has a meaningful purpose and delivers it well."
      },
      {
        "type": "paragraph",
        "text": "If your app was built with Lovable, Bolt, a web-to-app wrapper, Flutter, React Native, or SwiftUI, the framework alone does not decide the review outcome. The submitted product matters. A complete, thoughtful feature set may be a better investment than a full rewrite that reproduces exactly the same experience."
      },
      {
        "type": "heading",
        "text": "Step 1: Read the rejection before changing the code"
      },
      {
        "type": "paragraph",
        "text": "Open your app in App Store Connect and go to App Review. Read the full rejection message, including the guideline number, screenshots, and any details about the situation the reviewer encountered."
      },
      {
        "type": "paragraph",
        "text": "Distinguish two problems:"
      },
      {
        "type": "list",
        "items": [
          "The reviewer could not discover or use functionality that already exists.",
          "The submitted app genuinely lacks enough useful, distinctive functionality."
        ]
      },
      {
        "type": "paragraph",
        "text": "The first problem may require clearer review notes, a working test account, a fix to onboarding, or a build that exposes the intended functionality. The second involves product decisions and actual implementation."
      },
      {
        "type": "paragraph",
        "text": "If Apple's message mentions another rule, such as 2.1 App Completeness, solve that too. Don't assume all launch blockers are 4.2 rejections."
      },
      {
        "type": "heading",
        "text": "Step 2: Make a simple functionality audit"
      },
      {
        "type": "paragraph",
        "text": "Before paying a developer to rebuild anything, write down the app's main user journey."
      },
      {
        "type": "table",
        "header": [
          "Question",
          "What to check"
        ],
        "rows": [
          [
            "What job does the user need done?",
            "A specific outcome, not simply reading about your business."
          ],
          [
            "Can they complete it on their phone?",
            "Test the entire journey, including loading, errors, and confirmation."
          ],
          [
            "What changes after they use it?",
            "A saved result, booking, completed task, organized content, or other useful outcome."
          ],
          [
            "What happens when the app reopens?",
            "Confirm any necessary saved state, account access, and recovery work."
          ],
          [
            "Is the value apparent to a new user?",
            "The first screen and onboarding should lead toward the main task."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "For example, a local gym's app that only displays a schedule and links to a website might offer a limited reason to install. A thoughtfully designed class-booking app could let members view availability, join or cancel a reservation, and see their upcoming classes. A reminder, if appropriate, could support that core experience."
      },
      {
        "type": "paragraph",
        "text": "That's an illustrative example, not a claim that Apple automatically approves booking apps. The point is to connect each feature to what members actually need."
      },
      {
        "type": "heading",
        "text": "Step 3: Decide whether to repair the existing app or rebuild it"
      },
      {
        "type": "paragraph",
        "text": "A web-based app doesn't automatically need a native rewrite. If the underlying product is useful and the existing codebase is reliable, it may be sensible to keep the backend and business logic while improving the mobile experience."
      },
      {
        "type": "paragraph",
        "text": "There are three common paths:"
      },
      {
        "type": "table",
        "header": [
          "Approach",
          "Best when",
          "Tradeoff"
        ],
        "rows": [
          [
            "Repair the existing mobile build",
            "Its core functionality is already valuable, but UI, onboarding, or review access needs work.",
            "Least disruption, but only if the underlying app meets the requirement."
          ],
          [
            "Improve the web-based mobile app",
            "A working web product needs a better phone interface and meaningful mobile integrations.",
            "Can reuse code, but must test mobile-specific behavior."
          ],
          [
            "Rebuild selected screens natively",
            "The main experience requires deep iOS integration or the wrapper creates persistent limitations.",
            "More engineering, with greater control over the experience."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Native capabilities such as offline access, document handling, camera input, reminders, or device integrations can help when they solve genuine user problems. They should not be added solely for the sake of appearing native. There is no magic list of plugins that guarantees review approval."
      },
      {
        "type": "paragraph",
        "text": "If a website or installable web app is already the right experience for your users, you may not need an App Store listing at all."
      },
      {
        "type": "heading",
        "text": "Step 4: Test the fix on a real iPhone"
      },
      {
        "type": "paragraph",
        "text": "When a developer tells you the fix is finished, ask to test the updated build yourself. TestFlight makes it possible to review a pre-release build before submission."
      },
      {
        "type": "paragraph",
        "text": "Use this checklist:"
      },
      {
        "type": "checklist",
        "items": [
          "The core feature works from a fresh installation.",
          "Onboarding, login, and demo access work for reviewers.",
          "Navigation and layout are usable on the devices your app supports.",
          "Loading, empty states, and interrupted connections behave understandably.",
          "Device permissions are necessary, explained, and handled gracefully when declined.",
          "Links, support details and privacy information are accurate and working.",
          "The App Store screenshots and description reflect actual functionality.",
          "Additional guideline issues identified by Apple are addressed."
        ]
      },
      {
        "type": "paragraph",
        "text": "These checks are practical quality controls, not a substitute for reading all applicable review rules. If your product has subscriptions, user-generated content, account creation, or sensitive data, there may be additional requirements."
      },
      {
        "type": "heading",
        "text": "Step 5: Explain the changes and resubmit"
      },
      {
        "type": "paragraph",
        "text": "In App Store Connect, use [Reply to App Review](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages) to clarify the issue if needed."
      },
      {
        "type": "paragraph",
        "text": "If you changed the app code, upload the corrected build, select it for the version, and follow the [submission process](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app). Give the reviewer a short explanation of what was corrected and exactly how to test the core feature. A reviewer should not have to guess which screen shows the app's main value."
      },
      {
        "type": "paragraph",
        "text": "Here is an example review note. Replace the bracketed details with what is actually true:"
      },
      {
        "type": "quote",
        "paragraphs": [
          "Hello App Review team,",
          "Thank you for your feedback concerning Guideline 4.2. In build [number], we improved [specific functionality] so users can [concrete outcome]. To test it, open [screen], use [test steps], and verify [result].",
          "If sign-in is required, please use the demo credentials provided in App Review Information.",
          "Thank you for reviewing the updated submission."
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not describe work that has not been implemented or tested. If you believe a compliant app was misunderstood, Apple's [appeal process](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board/) explains how to request reconsideration after providing clarification. An appeal does not guarantee reversal."
      },
      {
        "type": "heading",
        "text": "Do I need a developer to fix a 4.2 rejection?"
      },
      {
        "type": "paragraph",
        "text": "Not always. If the app already has meaningful functionality and the reviewer simply couldn't access it, you may be able to clarify or correct the review setup yourself."
      },
      {
        "type": "paragraph",
        "text": "But if you need to redesign the core journey, fix a web-to-mobile integration, implement a genuinely useful capability, or repair an inherited codebase, it can be more efficient to get a scoped technical assessment first."
      },
      {
        "type": "paragraph",
        "text": "**Need help figuring out which situation you are in?**"
      },
      {
        "type": "paragraph",
        "text": "I'm Najmul Huda, an independent mobile app developer focused on iOS, with experience shipping both native and Flutter apps. If your app is stuck in review, share the rejection guideline and its message (remove any private customer details), your app's main purpose, and the platform or framework you're using."
      },
      {
        "type": "paragraph",
        "text": "[Discuss your app with me](https://www.najmulmyself.com/#contact). We can identify what needs to be checked and scope the work before committing to a full rebuild."
      },
      {
        "type": "paragraph",
        "text": "Apple makes the final review decision, so no developer can responsibly guarantee approval."
      }
    ]
  },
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
