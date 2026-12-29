// Published posts. Add one entry to publish another article. The blog, page
// metadata and sitemap use the same list, so there are no duplicate URLs.
export type ArticleBlock =
  | { type: "heading" | "subheading" | "paragraph"; text: string }
  | { type: "list" | "ordered" | "checklist"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "quote"; paragraphs: string[] };

export type BlogPost = {
  slug: string;
  coverImage?: string;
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
    "title": "iOS App Crashes in TestFlight but Works in Xcode? What to Check",
    "slug": "ios-app-crashes-testflight",
    "description": "Diagnose an iOS app that crashes in TestFlight but works locally. Follow a practical release-build checklist, collect crash reports, and test the fix before launch.",
    "category": "App Store Launch",
    "coverImage": "/blog-covers/ios-app-crashes-testflight.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "7 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your iPhone app runs perfectly in the simulator. Then you upload a build to TestFlight, install it on your phone, and the app closes as soon as you open it."
      },
      {
        "type": "paragraph",
        "text": "It is tempting to upload another build and hope the problem goes away. But a crash in a distributed build is often exposing a difference between the environment you tested and the environment your users actually run."
      },
      {
        "type": "paragraph",
        "text": "Before changing the code, work out whether this is a crash, an installation failure, a blank screen or a feature that hangs. They need different diagnostic approaches."
      },
      {
        "type": "heading",
        "text": "Start with the exact symptom"
      },
      {
        "type": "table",
        "header": [
          "What happens",
          "What to collect first"
        ],
        "rows": [
          [
            "App closes immediately at launch",
            "Crash report, exact build number, device model and iOS version"
          ],
          [
            "App closes when using a particular feature",
            "Reproduction steps and the crash report from that action"
          ],
          [
            "App stays open but displays a blank screen",
            "Device logs, network failures and startup configuration"
          ],
          [
            "TestFlight cannot install the app",
            "Installation message, device details and build availability"
          ],
          [
            "App works on a fresh install but crashes after an update",
            "Previous and current build numbers, migration and existing data"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "A tester saying \"it doesn't work\" is not enough to identify the cause. Ask them to describe exactly what they were doing, when it happened, and whether the app closed or remained open."
      },
      {
        "type": "paragraph",
        "text": "Do not ask testers to delete the app before you understand whether existing local data matters. You could lose information needed to reproduce an upgrade-related problem."
      },
      {
        "type": "heading",
        "text": "Step 1: Find the crash report for the affected build"
      },
      {
        "type": "paragraph",
        "text": "Open App Store Connect, select the app, and go to TestFlight. Apple's [tester feedback guide](https://developer.apple.com/help/app-store-connect/test-a-beta-version/view-tester-feedback/) explains how to filter feedback by build, device and operating system version. Its [build metrics guide](https://developer.apple.com/help/app-store-connect/test-a-beta-version/view-build-status-and-metrics) also describes the crash count and links to crash feedback."
      },
      {
        "type": "paragraph",
        "text": "For developers, Xcode's Organizer can provide crash reports from distributed builds. Apple's [diagnostic documentation](https://developer.apple.com/documentation/xcode/diagnosing-issues-using-crash-reports-and-device-logs) describes these reports as well as ways to obtain logs from connected devices."
      },
      {
        "type": "paragraph",
        "text": "Keep the exact Xcode archive and debug symbols that correspond to the reported build. Symbolication translates raw addresses in crash reports into more useful names of functions and, when available, source locations."
      },
      {
        "type": "paragraph",
        "text": "A report may not appear immediately or may not be available in the expected view. Device logs and reproduction on the affected hardware can be useful too."
      },
      {
        "type": "heading",
        "text": "Step 2: Reproduce the actual release configuration"
      },
      {
        "type": "paragraph",
        "text": "Running from Xcode and running a TestFlight build are not identical experiences. Development builds may use different configuration values, debugging behavior, or optimization settings."
      },
      {
        "type": "paragraph",
        "text": "Apple recommends [testing a release build](https://developer.apple.com/documentation/xcode/testing-a-release-build) when investigating bugs that only happen outside development."
      },
      {
        "type": "paragraph",
        "text": "Here is the comparison I would make:"
      },
      {
        "type": "list",
        "items": [
          "Confirm the source revision used for the affected TestFlight build.",
          "Test a Release configuration on a supported physical iPhone, not only the simulator.",
          "Compare the app's settings, packaged resources and runtime behavior with the distribution build.",
          "Launch the app normally outside an attached debugger when testing the user experience.",
          "Reproduce with the same iOS version, account state, permissions and network conditions when practical."
        ]
      },
      {
        "type": "paragraph",
        "text": "A locally tested Release build is helpful, but it does not guarantee that the distributed build is identical in every way. Retest through TestFlight after the fix."
      },
      {
        "type": "heading",
        "text": "Step 3: Investigate the likely causes using evidence"
      },
      {
        "type": "subheading",
        "text": "Missing production configuration"
      },
      {
        "type": "paragraph",
        "text": "An API endpoint or service configuration might be present in a developer's environment but absent from the release build. If startup assumes a required value always exists, that may result in a crash."
      },
      {
        "type": "paragraph",
        "text": "Check the build configuration and logs. Do not place private server keys inside the mobile app to get around a missing backend configuration. Handle unavailable configuration gracefully and provide only the public values the app needs."
      },
      {
        "type": "subheading",
        "text": "Device permissions or capabilities"
      },
      {
        "type": "paragraph",
        "text": "A crash may occur when the app accesses the camera, microphone, photo library or other protected functionality without the required usage descriptions or correct configuration."
      },
      {
        "type": "paragraph",
        "text": "Inspect the actual built app and confirm the required permission messages and capabilities are appropriate for the feature. Test both permission granted and permission denied states on a real device."
      },
      {
        "type": "subheading",
        "text": "Missing bundled assets or dependencies"
      },
      {
        "type": "paragraph",
        "text": "A resource may exist in your project directory but not be included in the compiled app. Some dependencies behave differently across targets, operating system versions or release settings."
      },
      {
        "type": "paragraph",
        "text": "Look at the crash report before changing dependencies. Verify the app's packaged resources and the initialization path that fails."
      },
      {
        "type": "subheading",
        "text": "Unexpected data on existing installations"
      },
      {
        "type": "paragraph",
        "text": "The app may be starting with user data from an earlier release. A database schema change, new file format or a previously saved setting could cause failures that do not happen in a clean simulator."
      },
      {
        "type": "paragraph",
        "text": "Test an update from a prior supported version using representative, non-sensitive test data. Preserve real user data and avoid making destructive changes merely to clear the symptom."
      },
      {
        "type": "subheading",
        "text": "Resource limits and asynchronous behavior"
      },
      {
        "type": "paragraph",
        "text": "Some issues only appear on slower devices, during startup or under memory pressure. Complex initialization, large images and unexpected task timing can expose problems that a simulator misses."
      },
      {
        "type": "paragraph",
        "text": "Apple's [crash report analysis guide](https://developer.apple.com/documentation/xcode/analyzing-a-crash-report) explains how to use information from multiple reports to narrow down affected devices and operating system versions."
      },
      {
        "type": "paragraph",
        "text": "The point is not to assume one of these causes is responsible. Use the available evidence to select the most likely explanation, test one change, and verify the result."
      },
      {
        "type": "heading",
        "text": "Step 4: Confirm the fix on the same user journey"
      },
      {
        "type": "paragraph",
        "text": "Suppose a fictional budgeting app works on a clean simulator but closes when a returning TestFlight tester opens their dashboard. A crash report points to a data migration failure. The developer reproduces the problem with a test database from the previous release, fixes the migration, and confirms that records survive the update."
      },
      {
        "type": "paragraph",
        "text": "That is a more useful fix than telling all testers to uninstall the app. It addresses the underlying problem and protects the user's data."
      },
      {
        "type": "paragraph",
        "text": "A meaningful test matrix might include:"
      },
      {
        "type": "table",
        "header": [
          "Test",
          "Expected result"
        ],
        "rows": [
          [
            "Fresh install",
            "App launches and the first user flow works"
          ],
          [
            "Update from previous supported build",
            "Existing user data remains available"
          ],
          [
            "Launch without network",
            "App handles the unavailable service without crashing"
          ],
          [
            "Permission denied",
            "Feature fails gracefully or explains how to enable it"
          ],
          [
            "Supported device and iOS versions",
            "Core functionality works on each selected combination"
          ],
          [
            "New TestFlight build",
            "Original reproduction steps no longer cause the crash"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Choose the tests that apply to your actual app. Include subscription restoration and entitlement checks if the crash affects a paid feature. If purchases are missing rather than the app crashing, see my guide on [empty RevenueCat offerings in TestFlight](https://www.najmulmyself.com/blog/revenuecat-offerings-empty-testflight)."
      },
      {
        "type": "heading",
        "text": "What if your original developer is no longer available?"
      },
      {
        "type": "paragraph",
        "text": "If you cannot access the source code or build configuration, a replacement developer needs to establish what is available first. Start with the repository, affected build number and corresponding archive, store account access, and any backend dependencies."
      },
      {
        "type": "paragraph",
        "text": "Read my [unfinished mobile app recovery guide](https://www.najmulmyself.com/blog/unfinished-mobile-app-takeover) if you need to recover the project before debugging."
      },
      {
        "type": "heading",
        "text": "What to send a developer when asking for help"
      },
      {
        "type": "list",
        "items": [
          "App name, platform, version and build number.",
          "Device models and iOS versions where it occurs.",
          "Exact steps to reproduce and whether the app closes, freezes or shows an error.",
          "Whether it happens on a fresh installation, an update, or both.",
          "A relevant crash report or diagnostic log, shared securely with sensitive data removed where appropriate.",
          "The last version that worked and any changes made since.",
          "Whether you have authorized source repository and App Store Connect access."
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not send your Apple password, private API keys or customer records. A new developer should request the minimum necessary access once the work is scoped."
      },
      {
        "type": "heading",
        "text": "Need to fix your TestFlight build before launch?"
      },
      {
        "type": "paragraph",
        "text": "I'm Najmul, a mobile app developer with a focus on iOS. If your app works in development but fails on TestFlight, [contact me](https://www.najmulmyself.com/#contact) with the build number, the symptom and any available crash report."
      },
      {
        "type": "paragraph",
        "text": "The first goal is a reproducible failure and a clear diagnosis. Then the fix can be tested in a new build before submitting the app to the App Store."
      }
    ]
  },
  {
    "title": "Your App Developer Disappeared? How to Rescue an Unfinished Mobile App",
    "slug": "unfinished-mobile-app-takeover",
    "description": "A practical recovery checklist for founders whose iOS or Android app developer stopped responding. Recover access, audit the existing code, and decide whether to repair or rebuild.",
    "category": "App Development",
    "coverImage": "/blog-covers/unfinished-mobile-app-takeover.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "8 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "You've paid for a mobile app. You may even have a working demo on your phone. But development has stalled, the original developer isn't responding, and you don't know whether someone else can finish the project."
      },
      {
        "type": "paragraph",
        "text": "The first thing I'd do is establish what you actually control. A functioning demo does not necessarily mean you have the source code, the infrastructure, or the ability to publish an update. Recovering those pieces is usually more important than immediately hiring another developer to rewrite everything."
      },
      {
        "type": "paragraph",
        "text": "Here is a practical way to work through the problem."
      },
      {
        "type": "heading",
        "text": "Step 1: Work out what you still have"
      },
      {
        "type": "paragraph",
        "text": "Gather your existing project materials before making changes:"
      },
      {
        "type": "list",
        "items": [
          "A link to the GitHub, GitLab or Bitbucket repository, or a copy of the source code.",
          "Figma files, screenshots, specifications and the list of agreed features.",
          "The current TestFlight invitation, Google Play listing, or latest Android build.",
          "Your Apple Developer Program and Google Play Console access, if applicable.",
          "Backend service names, project identifiers, database backups and hosting information.",
          "In-app purchase and subscription service details, payment providers and analytics accounts.",
          "Existing correspondence, delivery agreements and any documentation explaining how to build and deploy the app."
        ]
      },
      {
        "type": "paragraph",
        "text": "Keep this material in a secure workspace. Do not email passwords, signing keys, recovery codes, production API keys or customer data to a prospective developer."
      },
      {
        "type": "paragraph",
        "text": "If the original developer is still reachable, request a handover of the missing assets and authorized access. A professional developer can help you identify precisely what is needed."
      },
      {
        "type": "heading",
        "text": "Step 2: Identify who owns the important accounts"
      },
      {
        "type": "paragraph",
        "text": "A mobile app can depend on several separate systems. Being able to install it does not prove you control them."
      },
      {
        "type": "table",
        "header": [
          "Asset",
          "What you need to establish",
          "Why it matters"
        ],
        "rows": [
          [
            "Source repository",
            "Who owns it? Is the current code present?",
            "A replacement developer needs the code and permission to use it."
          ],
          [
            "Apple Developer / App Store Connect",
            "Who is the Account Holder? Can you access the app record?",
            "Determines your ability to release or transfer an iOS app."
          ],
          [
            "Google Play Console",
            "Who owns the developer account and app?",
            "Determines whether an existing Android listing can be maintained."
          ],
          [
            "Backend and database",
            "Which account owns production services? Are backups available?",
            "Protects customer data and keeps the app working."
          ],
          [
            "Domain and related services",
            "Who controls DNS, email, support, analytics and subscriptions?",
            "Avoids unexpected disruptions and lost revenue."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Access and ownership are different. You might have an invitation to a repository but not be its owner. You might be able to see an App Store listing without having the necessary release permissions."
      },
      {
        "type": "paragraph",
        "text": "If there is an ownership or contractual dispute, establish your rights before moving or reusing the assets. Ask appropriate legal or platform support for help if authorization is unclear."
      },
      {
        "type": "heading",
        "text": "Step 3: Find out whether the existing app can be built"
      },
      {
        "type": "paragraph",
        "text": "Ask the new developer to reproduce the current app in an isolated development environment before making extensive modifications."
      },
      {
        "type": "paragraph",
        "text": "The handover audit should answer these questions:"
      },
      {
        "type": "list",
        "items": [
          "Does the project compile from the supplied repository?",
          "Are the iOS and Android dependencies documented and recoverable?",
          "Can a test build be installed on a real device?",
          "Do authentication, navigation and the main user workflow work?",
          "Are the backend connections and configuration available without exposing production credentials?",
          "Are there known crashes, outdated libraries, missing assets or broken integrations?",
          "Which features are incomplete, and which already work?"
        ]
      },
      {
        "type": "paragraph",
        "text": "The first milestone should be a reproducible build and a documented list of blockers. For an already published app, also identify the source revision corresponding to the live release."
      },
      {
        "type": "paragraph",
        "text": "If the only thing you have is an IPA or APK, recovering a maintainable original project from that file is not a dependable substitute for obtaining source code. A rebuild may be required. Do not assume the previous code can be copied or reconstructed from a compiled app without the necessary authorization."
      },
      {
        "type": "heading",
        "text": "Step 4: Preserve the existing App Store and Google Play apps"
      },
      {
        "type": "subheading",
        "text": "iOS: check the developer account"
      },
      {
        "type": "paragraph",
        "text": "If your app is already in an App Store Connect account that you control, a new developer may be able to join your team with the appropriate permissions. Apple explains how to [assign users and roles](https://developer.apple.com/help/app-store-connect/manage-your-team/add-and-edit-users). You do not need to share your Apple Account password."
      },
      {
        "type": "paragraph",
        "text": "If the original developer's organization controls the listing, an official transfer may be needed. Apple's [app transfer overview](https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer) explains that eligible transfers preserve the app's Bundle ID. The source code is a separate handover, and not every app is eligible for transfer at every stage. Review the [transfer criteria](https://developer.apple.com/help/app-store-connect/transfer-an-app/app-transfer-criteria) and involve the current Account Holder when required."
      },
      {
        "type": "paragraph",
        "text": "If the previous Account Holder is unreachable, contact Apple Developer Support to establish your options. Do not assume that a transfer can be initiated on their behalf."
      },
      {
        "type": "subheading",
        "text": "Android: check Play Console and signing"
      },
      {
        "type": "paragraph",
        "text": "For Android, find the existing package name, Google Play account and app signing setup. Google documents its [app transfer process](https://support.google.com/googleplay/android-developer/answer/6230247?hl=en), including conditions for account eligibility and actions involving integrated services."
      },
      {
        "type": "paragraph",
        "text": "An existing app signed and distributed through Google Play needs a compatible update process. If Google manages the app signing key, the upload key is a separate concern. Have your developer review the actual signing configuration before rotating or replacing anything."
      },
      {
        "type": "paragraph",
        "text": "Creating a brand-new store listing instead of preserving an eligible existing one can mean starting over with a different app identity and losing continuity for installed users."
      },
      {
        "type": "heading",
        "text": "Step 5: Decide whether to repair, refactor or rebuild"
      },
      {
        "type": "paragraph",
        "text": "Once the existing project is understood, there are usually three paths."
      },
      {
        "type": "table",
        "header": [
          "Approach",
          "When it makes sense",
          "What to confirm"
        ],
        "rows": [
          [
            "Repair and complete",
            "The app builds and most important features work.",
            "A defined list of unfinished work and bugs."
          ],
          [
            "Refactor selected modules",
            "The foundation works, but particular areas are unreliable.",
            "A limited technical scope and regression tests."
          ],
          [
            "Rebuild",
            "Source or essential dependencies cannot be recovered, or the existing foundation cannot be maintained safely.",
            "A new scope, migration plan, cost and store continuity options."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "For example, imagine a fictional appointment-booking app. The current UI is usable, and customers can browse available appointments, but the booking request fails because the backend configuration is missing. Replacing the entire app before investigating that integration could waste time and money."
      },
      {
        "type": "paragraph",
        "text": "On the other hand, if no usable code or backend can be recovered, a carefully scoped rebuild may be the more reliable choice."
      },
      {
        "type": "paragraph",
        "text": "The decision should depend on evidence from the audit, not merely whether the original code was written in Swift, Flutter, React Native or another framework."
      },
      {
        "type": "heading",
        "text": "Step 6: Set a small first milestone"
      },
      {
        "type": "paragraph",
        "text": "Before committing to finish the entire product, agree on a bounded recovery milestone:"
      },
      {
        "type": "ordered",
        "items": [
          "Confirm the project access and inventory.",
          "Run a build and document the current behavior.",
          "Identify the highest-risk blockers and any store-account dependency.",
          "Propose the smallest deliverable that moves the project forward.",
          "Agree on the cost and acceptance tests for that deliverable."
        ]
      },
      {
        "type": "paragraph",
        "text": "For an iOS app, this might be a working TestFlight build that can complete one of the app's most important user journeys. For an Android app, it might be a signed test build using the appropriate test environment and existing app identity where feasible."
      },
      {
        "type": "paragraph",
        "text": "If the app is already serving customers, protect the live version. Back up data, use separate test environments, and plan a reviewed release and rollback strategy. Rotate credentials and revoke unnecessary access through authorized account owners after confirming that doing so will not interrupt essential production services."
      },
      {
        "type": "heading",
        "text": "What should you expect to pay?"
      },
      {
        "type": "paragraph",
        "text": "An unfinished app is difficult to price accurately before an audit. Two projects that appear 80% complete can have entirely different technical risks."
      },
      {
        "type": "paragraph",
        "text": "A useful estimate separates the diagnostic work, any access-recovery dependencies, remaining feature development, testing and release preparation. If a repair is feasible, you should not have to pay for a complete rebuild just because a new developer prefers a different framework."
      },
      {
        "type": "paragraph",
        "text": "Use my [iOS MVP cost guide](https://www.najmulmyself.com/blog/ios-mvp-development-cost) to understand how scope and hours affect a budget. For an existing app with a broken subscription screen, my [RevenueCat troubleshooting guide](https://www.najmulmyself.com/blog/revenuecat-offerings-empty-testflight) covers one common launch blocker."
      },
      {
        "type": "heading",
        "text": "Before hiring a replacement developer"
      },
      {
        "type": "paragraph",
        "text": "Ask them to explain:"
      },
      {
        "type": "list",
        "items": [
          "What they can assess from your current materials.",
          "Whether they recommend recovery, targeted repair or a rebuild, and why.",
          "Which credentials or permissions are actually needed.",
          "What the first milestone will deliver and how you can verify it.",
          "How the code, build instructions and service accounts will remain under your control.",
          "How they will handle existing users, subscriptions and data during a release."
        ]
      },
      {
        "type": "paragraph",
        "text": "Avoid giving an unfamiliar developer full administrative access before there is a legitimate need. Start with the least access necessary and use separate accounts wherever possible."
      },
      {
        "type": "heading",
        "text": "Need help finishing your existing app?"
      },
      {
        "type": "paragraph",
        "text": "I'm Najmul, a mobile app developer focused on iOS who also works on Android apps. If your project is stuck, you can [contact me](https://www.najmulmyself.com/#contact) with your app's current status, what you can access, the features you still need and your target timeline."
      },
      {
        "type": "paragraph",
        "text": "You do not need to send passwords or private keys to start the conversation."
      },
      {
        "type": "paragraph",
        "text": "The goal is to understand what can be saved, identify a realistic next step, and give your project a clear path toward a usable release."
      }
    ]
  },
  {
    "title": "How Much Does an iOS MVP Cost? A Practical Budget Guide for Founders",
    "slug": "ios-mvp-development-cost",
    coverImage: "/blog-covers/ios-mvp-development-cost.svg",
    "description": "Estimate the cost of building your first iPhone app with three scope-based budget examples, a launch checklist, and the questions to ask before hiring a developer.",
    "category": "App Development",
    "publishedAt": "2026-12-29",
    "readingTime": "7 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "If you're planning your first iPhone app, you probably want a number before you start hiring. A useful estimate starts with what the app needs to do, not the number of screens."
      },
      {
        "type": "paragraph",
        "text": "For example, a simple calculator that works offline is a very different project from an app with accounts, cloud sync, subscriptions and AI-generated content. Both might have five screens. The second has substantially more work behind those screens."
      },
      {
        "type": "paragraph",
        "text": "Below is a way to estimate an iOS minimum viable product (MVP) without committing to a large build before you know whether people want it."
      },
      {
        "type": "heading",
        "text": "What should an iOS MVP include?"
      },
      {
        "type": "paragraph",
        "text": "An MVP is the smallest usable version of your product that lets real users complete its main task and gives you evidence about whether to build further."
      },
      {
        "type": "paragraph",
        "text": "A first version of a receipt tracker might let someone add a receipt, categorize it and review their spending. Team sharing, bank connections, tax exports and AI categorization can wait until you understand which features people actually need."
      },
      {
        "type": "paragraph",
        "text": "An MVP still needs to work reliably. A public App Store release must meet Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Cutting unnecessary features is sensible; cutting essential functionality, privacy or testing is not."
      },
      {
        "type": "heading",
        "text": "Example iOS MVP development budgets"
      },
      {
        "type": "paragraph",
        "text": "The following examples use an assumed developer rate of $40 per hour solely to demonstrate the calculation. The hour ranges are illustrative planning assumptions, not measured market averages, estimates for your particular project, or my service prices. Design quality, existing code, integration complexity and the developer's actual rate can change the total."
      },
      {
        "type": "table",
        "header": [
          "Type of MVP",
          "Example scope",
          "Example hours",
          "Budget at $40/hour"
        ],
        "rows": [
          [
            "Offline utility",
            "One core workflow, local storage, basic settings, release preparation",
            "40–80",
            "$1,600–$3,200"
          ],
          [
            "Connected app",
            "Authentication, cloud data, one main workflow, basic error handling and testing",
            "100–180",
            "$4,000–$7,200"
          ],
          [
            "Subscription product",
            "Connected app plus purchase flow, entitlement checks, restore purchases and payment testing",
            "160–260",
            "$6,400–$10,400"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "These figures cover example development work including basic implementation, testing and release preparation. They do not automatically include bespoke branding, extensive design research, a separate Android version, third-party usage fees, taxes, or ongoing support."
      },
      {
        "type": "paragraph",
        "text": "A reusable formula is:"
      },
      {
        "type": "paragraph",
        "text": "**Estimated development budget = scoped hours × agreed hourly rate.**"
      },
      {
        "type": "paragraph",
        "text": "For instance, 120 hours at $40 per hour is $4,800. Setting aside a separate 20% contingency for uncertainty adds $960, producing a planning total of $5,760 before external fees. The contingency is optional, not a vendor charge."
      },
      {
        "type": "paragraph",
        "text": "If a developer gives you a fixed price instead, ask for the scope, deliverables, revision limits and exclusions in writing."
      },
      {
        "type": "heading",
        "text": "Five things that change the cost"
      },
      {
        "type": "subheading",
        "text": "1. Local data versus a backend"
      },
      {
        "type": "paragraph",
        "text": "An offline app can sometimes use device storage without a server. If users need to share data between devices, log in, recover their accounts or collaborate, you need a reliable data and authentication architecture. Budget for permissions, error states, security and account deletion when applicable."
      },
      {
        "type": "subheading",
        "text": "2. Subscriptions and in-app purchases"
      },
      {
        "type": "paragraph",
        "text": "A paywall is only one part of monetization. Purchases, cancellations, renewals, restoring access and handling unavailable products need testing. Services such as RevenueCat can simplify entitlement management, but they do not eliminate App Store configuration or device testing."
      },
      {
        "type": "paragraph",
        "text": "For a concrete example of a common launch problem, see my guide on [RevenueCat offerings in TestFlight](https://www.najmulmyself.com/blog/revenuecat-offerings-empty-testflight)."
      },
      {
        "type": "subheading",
        "text": "3. External APIs and AI features"
      },
      {
        "type": "paragraph",
        "text": "Connecting an API can be quick; making it safe, predictable and affordable takes additional work. Decide what happens when the service is unavailable, usage limits are exceeded or output is incorrect. Confirm per-request costs, data handling and whether a secure backend is necessary before including AI in your first version."
      },
      {
        "type": "subheading",
        "text": "4. Existing designs or code"
      },
      {
        "type": "paragraph",
        "text": "A tested Figma design and documented backend can reduce discovery work. AI-generated prototypes can also be useful starting points, but a mobile release still requires reviewing the code, native behavior, performance and App Store compliance. If you're starting from a web prototype, read my [Lovable-to-iPhone conversion guide](https://www.najmulmyself.com/blog/convert-lovable-web-app-to-iphone-app)."
      },
      {
        "type": "subheading",
        "text": "5. One platform or two"
      },
      {
        "type": "paragraph",
        "text": "If early customers mainly use iPhones, launching on iOS first may reduce initial scope. SwiftUI can be a good fit for an iOS-first product; Flutter or React Native may be worth evaluating if Android is a genuine requirement. Shared code does not remove the platform-specific work involved in permissions, payment integration, testing and store submissions."
      },
      {
        "type": "heading",
        "text": "What costs continue after launch?"
      },
      {
        "type": "table",
        "header": [
          "Expense",
          "How to budget"
        ],
        "rows": [
          [
            "Apple Developer Program",
            "$99 per membership year in USD, or local equivalent where available"
          ],
          [
            "Backend and storage",
            "Estimate usage, quotas, backup needs and paid service tiers"
          ],
          [
            "Third-party APIs",
            "Calculate expected requests or minutes per active user"
          ],
          [
            "Digital purchases",
            "Check the Apple commission and applicable regional terms"
          ],
          [
            "Maintenance",
            "Agree on bug fixes, operating system updates and new feature work"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Apple publishes its [membership fee](https://developer.apple.com/help/account/membership/program-enrollment) and [Small Business Program eligibility](https://developer.apple.com/app-store/small-business-program/). Eligible enrolled developers can receive a 15% commission rate on qualifying paid apps and in-app purchases. Other arrangements can differ, so confirm the terms for your product and region."
      },
      {
        "type": "paragraph",
        "text": "A backend may initially be inexpensive. For instance, [Firebase's pricing documentation](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) describes both a no-cost Spark tier with limits and a usage-based Blaze tier. The exact bill depends on what services you use. Don't assume a zero-dollar backend will remain free once you have users."
      },
      {
        "type": "heading",
        "text": "How to keep your first app within budget"
      },
      {
        "type": "list",
        "items": [
          "Choose one audience and one task that the app must do well.",
          "Decide which features are required for the first release and which can wait.",
          "Test the workflow manually or with a clickable prototype before building.",
          "Avoid accounts, sync and subscriptions unless they are necessary for the core experience.",
          "Use established platform features or integrations where they are appropriate.",
          "Ask for a TestFlight milestone so you can evaluate the experience on a real iPhone.",
          "Keep a separate launch and maintenance budget."
        ]
      },
      {
        "type": "paragraph",
        "text": "One important distinction: TestFlight is for testing, while public App Store availability requires review. If you plan to publish a thin web wrapper, check my [App Store guideline 4.2 guide](https://www.najmulmyself.com/blog/app-store-rejection-guideline-4-2) before budgeting around that approach."
      },
      {
        "type": "heading",
        "text": "A checklist to send your developer"
      },
      {
        "type": "paragraph",
        "text": "Before asking for an estimate, put these details in a one-page brief:"
      },
      {
        "type": "list",
        "items": [
          "Who will use the app and what problem are they trying to solve?",
          "What are the three essential actions a user must complete?",
          "Do users need accounts, sharing, cloud sync or offline access?",
          "Will the app be free, paid, or subscription-based?",
          "Do you already have designs, a website, a backend or existing source code?",
          "Are there external APIs, device features or privacy-sensitive data involved?",
          "Do you need iOS only, or iOS and Android?",
          "Is your target an internal TestFlight pilot or a public App Store launch?",
          "What is your target budget and desired launch timing?",
          "Who will own the code, developer accounts, backend and maintenance after delivery?"
        ]
      },
      {
        "type": "paragraph",
        "text": "For each essential feature, write a simple acceptance test. Instead of saying \"add login,\" explain the sign-in method, password recovery needs, what a signed-in user can access and how an account can be deleted when required. This makes a quote much easier to compare with another developer's quote."
      },
      {
        "type": "heading",
        "text": "Is it possible to build an iOS MVP for less than $1,000?"
      },
      {
        "type": "paragraph",
        "text": "It can be possible to fund a tightly scoped prototype, a small feature, or a simple utility within that budget. A full custom app with accounts, cloud storage and subscriptions is a different proposition. If your budget is limited, start by separating what is needed to validate the idea from what is needed for a complete public release."
      },
      {
        "type": "heading",
        "text": "Planning your first iOS app?"
      },
      {
        "type": "paragraph",
        "text": "I'm Najmul, a mobile app developer focused on iOS, with experience building for Android as well. If you already have an idea, a design or a prototype, [get in touch](https://www.najmulmyself.com/#contact) to discuss the core features and what a first version would involve."
      },
      {
        "type": "paragraph",
        "text": "Bring your brief, budget and target launch date. A useful estimate should tell you what you can build now, what can wait, and what might affect the cost."
      }
    ]
  },
  {
    "slug": "revenuecat-offerings-empty-testflight",
    coverImage: "/blog-covers/revenuecat-offerings-empty-testflight.svg",
    "title": "RevenueCat Offerings Empty in TestFlight? How to Fix It",
    "description": "Your iOS paywall works locally but shows no subscriptions in TestFlight? Follow a practical diagnostic guide for RevenueCat, StoreKit, and App Store Connect.",
    "category": "App Store Launch",
    "publishedAt": "2026-12-29",
    "readingTime": "8 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your subscription screen looks great in Xcode. The monthly and yearly plans appear, the buttons work, and you upload the app to TestFlight."
      },
      {
        "type": "paragraph",
        "text": "Then someone installs it on an iPhone and sees an empty paywall."
      },
      {
        "type": "paragraph",
        "text": "If this happens, don't start redesigning the purchase screen or replacing RevenueCat. First find out which part of the subscription system stopped working. In many cases, the screen is doing exactly what the rest of the system is telling it to do: there are no products available for purchase."
      },
      {
        "type": "paragraph",
        "text": "Here's the diagnostic process I would follow before resubmitting an iOS subscription app for review."
      },
      {
        "type": "heading",
        "text": "First, understand where the product comes from"
      },
      {
        "type": "paragraph",
        "text": "An iOS subscription managed through RevenueCat depends on several connected layers. Apple defines the purchasable subscription. RevenueCat organizes those products for your app and tracks access. Your app displays the products, initiates purchases, and unlocks functionality when the appropriate access is active."
      },
      {
        "type": "paragraph",
        "text": "[RevenueCat's empty-offering troubleshooting guide](https://www.revenuecat.com/docs/offerings/troubleshooting-offerings) explains why seeing a product configured in RevenueCat doesn't prove the product is available on the device. RevenueCat obtains the configuration, while StoreKit resolves the actual purchasable products."
      },
      {
        "type": "paragraph",
        "text": "For example, imagine a fictional meal-planning app with monthly and yearly premium subscriptions. Its dashboard may list both plans correctly, but if the App Store product identifiers don't match the identifiers its iOS configuration expects, the user may be shown nothing to purchase."
      },
      {
        "type": "paragraph",
        "text": "That example is illustrative, not a client case study."
      },
      {
        "type": "heading",
        "text": "Step 1: Identify the actual symptom"
      },
      {
        "type": "paragraph",
        "text": "Start with the screen and the SDK logs for the exact TestFlight build that is failing."
      },
      {
        "type": "table",
        "header": [
          "Symptom",
          "First place to investigate"
        ],
        "rows": [
          [
            "No current offering or packages",
            "Offering configuration, selected project, availability and SDK setup."
          ],
          [
            "Offering exists but products are absent",
            "App Store product configuration, StoreKit availability, build identity and environment."
          ],
          [
            "Prices display, but tapping Subscribe fails",
            "Purchase error, testing environment, product eligibility and transaction flow."
          ],
          [
            "Purchase succeeds but premium remains locked",
            "Entitlement mapping, customer identity and refresh/access logic."
          ],
          [
            "Simulator works but TestFlight doesn't",
            "Local StoreKit test configuration versus Apple's sandbox, and the uploaded build configuration."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "These symptoms are diagnostic clues, not automatic diagnoses. Record the actual error and test one change at a time. Changing several product IDs, SDK settings, and customer accounts together makes the original fault harder to identify."
      },
      {
        "type": "heading",
        "text": "Step 2: Check the App Store product configuration"
      },
      {
        "type": "paragraph",
        "text": "Before changing app code, open the correct app in App Store Connect. Confirm its bundle identifier matches the iOS app you're distributing and that the subscription records are created under that app."
      },
      {
        "type": "paragraph",
        "text": "Check these together:"
      },
      {
        "type": "list",
        "items": [
          "The monthly and yearly subscription product identifiers match the exact values in the app's RevenueCat configuration, including case and punctuation.",
          "The subscription's required information, pricing and availability have been configured for the relevant storefronts.",
          "The business-account setup is complete. Check for pending agreements, tax or banking requirements rather than assuming the dashboard is ready.",
          "The build you installed is the one you intended to test. A staging bundle identifier or an older build can point at different products."
        ]
      },
      {
        "type": "paragraph",
        "text": "Apple's access screens and requirements can change, so use the current [In-App Purchases setup documentation](https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases) alongside the exact messages in your account."
      },
      {
        "type": "paragraph",
        "text": "**Do not assume your first subscription must already be publicly approved before you can test it.** Apple provides sandbox testing before release. If you're creating your first products, however, you may need to upload and allow Apple's system to process a build before the products resolve reliably. [RevenueCat's troubleshooting codelab](https://revenuecat.github.io/codelabs/troubleshooting/fetching-offerings/) describes this possibility."
      },
      {
        "type": "heading",
        "text": "Step 3: Check the RevenueCat project and offering"
      },
      {
        "type": "paragraph",
        "text": "Now review RevenueCat. Verify that the iOS SDK configuration belongs to the correct app and project, not a test-store, Android, or different environment configuration."
      },
      {
        "type": "paragraph",
        "text": "The conceptual chain is:"
      },
      {
        "type": "paragraph",
        "text": "**Apple subscription → RevenueCat product → package in the offering → app's purchase UI → entitlement access**"
      },
      {
        "type": "paragraph",
        "text": "Make sure the offering shown to the user exists, contains the expected packages and refers to the matching products. If your app selects a specific offering instead of the default, confirm that the selection is intentional and that its packages are available."
      },
      {
        "type": "paragraph",
        "text": "Separately check that the intended entitlement is attached to the purchasable product. The entitlement governs access after a purchase; it is not a replacement for a valid App Store product."
      },
      {
        "type": "paragraph",
        "text": "If the product list is empty, don't fix it by hardcoding a price or enabling a button that cannot initiate a valid purchase. Surface an understandable error, retry when appropriate, and investigate the configuration."
      },
      {
        "type": "heading",
        "text": "Step 4: Test outside of the local StoreKit configuration"
      },
      {
        "type": "paragraph",
        "text": "A purchase that works using a local StoreKit configuration file in Xcode is a valuable first test. It is not the same as a transaction through Apple's sandbox."
      },
      {
        "type": "paragraph",
        "text": "[Apple's StoreKit testing overview](https://developer.apple.com/documentation/StoreKit/testing-at-all-stages-of-development-with-xcode-and-the-sandbox) explains distinct testing stages. A local configuration helps check development behavior, while sandbox and TestFlight testing use Apple's test purchase environment."
      },
      {
        "type": "paragraph",
        "text": "TestFlight purchases do not charge real money. Nevertheless, a real iPhone running the correct beta build is necessary to check how the actual app works with Apple’s storefront and your production-like app configuration."
      },
      {
        "type": "paragraph",
        "text": "I'd run this small test matrix:"
      },
      {
        "type": "table",
        "header": [
          "Test",
          "Expected result"
        ],
        "rows": [
          [
            "Fresh beta installation",
            "Paywall resolves available store products or communicates a recoverable error."
          ],
          [
            "Monthly subscription test",
            "Purchase completes; correct premium access unlocks."
          ],
          [
            "Yearly subscription test",
            "Correct package and access are used."
          ],
          [
            "Restore purchase",
            "Existing purchase can be recovered as designed."
          ],
          [
            "Cancel purchase",
            "No entitlement is granted merely because the user opened the purchase sheet."
          ],
          [
            "Relaunch and sign back in",
            "Access is restored for the intended account without granting it to another user."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Use the [RevenueCat sandbox and TestFlight guide](https://www.revenuecat.com/docs/test-and-launch/sandbox/apple-app-store) for current test-account setup. If you reset test purchases, be certain you're operating on a designated sandbox tester, not a live customer."
      },
      {
        "type": "heading",
        "text": "Step 5: Verify that paid access actually unlocks"
      },
      {
        "type": "paragraph",
        "text": "Sometimes the App Store purchase is successful, but the user still sees a paywall."
      },
      {
        "type": "paragraph",
        "text": "Check the customer's test transaction and entitlement in RevenueCat's dashboard, ensuring the sandbox data is visible. Then compare the test App User ID recorded for that purchase with the identity your app is currently using. Look for incorrect login/logout timing, anonymous identities being handled inconsistently, and logic that reads stale access state."
      },
      {
        "type": "paragraph",
        "text": "[RevenueCat's purchase and access troubleshooting](https://www.revenuecat.com/docs/revenuecat-support/general-troubleshooting) is a useful starting point for customer-identity and entitlement problems."
      },
      {
        "type": "paragraph",
        "text": "The implementation should unlock the intended feature only when valid access is confirmed. Do not use a local flag that remains premium forever just because a user once tapped the Subscribe button. Never place private server API keys in a mobile binary or share them in a debugging request."
      },
      {
        "type": "heading",
        "text": "Step 6: Prepare for App Review, not just a successful test purchase"
      },
      {
        "type": "paragraph",
        "text": "Before submission, verify that your store product information and your paywall describe the same subscription. The review build must have a functional route to the purchase experience."
      },
      {
        "type": "paragraph",
        "text": "Apple's [guidelines](https://developer.apple.com/app-store/review/guidelines/) cover completeness, payments, subscription disclosures, privacy, and other requirements. For a first in-app purchase or subscription of that type, follow the instructions to include it in an app-version submission: [Submit an In-App Purchase](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/)."
      },
      {
        "type": "paragraph",
        "text": "If Apple already rejected your app because the reviewer could not load or purchase a subscription, reply with the actual corrective changes and test steps. Do not submit a build that simply hides the broken feature while retaining misleading metadata."
      },
      {
        "type": "heading",
        "text": "The final launch checklist"
      },
      {
        "type": "checklist",
        "items": [
          "Correct bundle ID and RevenueCat iOS SDK configuration.",
          "Real App Store Connect products are configured and available for testing.",
          "The same exact IDs appear in RevenueCat and the purchase UI's selected offering.",
          "Purchase and restore work in an uploaded TestFlight build.",
          "Both successful and cancelled transactions behave correctly.",
          "Customer identity and paid entitlement state stay consistent through signing in, out, and reinstalling.",
          "Required subscription disclosures and applicable store policies are addressed.",
          "Review notes describe how to reach and test the actual purchase flow."
        ]
      },
      {
        "type": "paragraph",
        "text": "The list is a starting point. When there is a specific review rejection, use the exact guideline and reviewer feedback rather than treating any generic checklist as a guarantee."
      },
      {
        "type": "heading",
        "text": "Need help getting your subscription app ready to launch?"
      },
      {
        "type": "paragraph",
        "text": "I'm Najmul Huda, an independent mobile developer focused on building and shipping iOS apps. If your paywall works in development but fails on TestFlight, share the framework you're using, the actual error, whether the products show on your test device, and the review message if you received one."
      },
      {
        "type": "paragraph",
        "text": "Please redact personal data and never send passwords, API secrets, signing keys or payment credentials."
      },
      {
        "type": "paragraph",
        "text": "[Discuss your subscription app](https://www.najmulmyself.com/#contact). We can work out whether the problem is in the store configuration, SDK integration, or your app's access logic before deciding what needs fixing."
      },
      {
        "type": "paragraph",
        "text": "If your app has a different minimum functionality issue, read my [Guideline 4.2 rejection guide](https://www.najmulmyself.com/blog/app-store-rejection-guideline-4-2)."
      },
      {
        "type": "paragraph",
        "text": "Apple makes the final review decision, and no developer can responsibly promise approval."
      }
    ]
  },
  {
    "slug": "convert-lovable-web-app-to-iphone-app",
    coverImage: "/blog-covers/convert-lovable-web-app-to-iphone-app.svg",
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
    coverImage: "/blog-covers/app-store-rejection-guideline-4-2.svg",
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
    coverImage: "/blog-covers/building-a-dls-kit-app.svg",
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

