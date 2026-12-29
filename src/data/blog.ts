import { HEALTHCARE_POSTS } from "./healthcare-posts";
import { PLANNING_POSTS } from "./planning-posts";
import { BUSINESS_POSTS } from "./business-posts";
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
  topic?: string;
  publishedAt: string;
  readingTime: string;
  sections: { title: string; paragraphs: string[]; points?: string[] }[];
  blocks?: ArticleBlock[];
  source?: { label: string; href: string };
};

const MOBILE_POSTS: BlogPost[] = [
  ...HEALTHCARE_POSTS,
  ...PLANNING_POSTS,
  ...BUSINESS_POSTS,
  {
    "title": "How to Update Your iOS App for Apple's April 2027 SDK Requirements",
    "slug": "update-ios-app-ios-27-sdk-2027",
    "description": "Prepare your existing iPhone app for Apple's April 2027 iOS 27 SDK requirement. Learn what to update, test, and check before submitting.",
    "category": "App Store Launch",
    "coverImage": "/blog-covers/update-ios-app-ios-27-sdk-2027.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "6 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your iPhone app is already live, customers are using it, and you have not touched the code for a year. Then you discover that the tools used to build your next update may no longer meet Apple's submission requirements."
      },
      {
        "type": "paragraph",
        "text": "That is not necessarily a reason to rebuild the app. But it is a good reason to check the existing project before a routine bug fix becomes a release emergency."
      },
      {
        "type": "heading",
        "text": "What changes in April 2027?"
      },
      {
        "type": "paragraph",
        "text": "Apple has announced that beginning in April 2027, new iOS and iPadOS uploads to App Store Connect must use SDK version 27 or newer. The minimum supported iOS version for those submissions is iOS 15. Apple's [official submission guidance](https://developer.apple.com/app-store/submitting/) sets out both requirements. At the time of writing, it specifies April rather than a particular day."
      },
      {
        "type": "paragraph",
        "text": "There are two different settings involved:"
      },
      {
        "type": "table",
        "header": [
          "Setting",
          "What it means for your app"
        ],
        "rows": [
          [
            "Build SDK",
            "The version of Apple's development libraries used to compile your app."
          ],
          [
            "Deployment target",
            "The oldest operating system the resulting app supports."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Compiling against iOS 27 does not mean that every customer needs iOS 27. You can still support older versions allowed by Apple, provided your app and dependencies work with them. If your present deployment target is iOS 13 or 14, however, it will need to be raised for the upcoming requirement."
      },
      {
        "type": "paragraph",
        "text": "The change governs uploads. It does not automatically remove every previously published app that was built with an older SDK. Other App Store policies can still affect availability independently."
      },
      {
        "type": "heading",
        "text": "Start with a codebase review, not an upgrade button"
      },
      {
        "type": "paragraph",
        "text": "Before changing anything, establish what you actually have. An existing app may use native Swift or Objective-C, Flutter, React Native, or another cross-platform framework. Each has a different set of dependencies and release settings."
      },
      {
        "type": "paragraph",
        "text": "Ask your developer to document:"
      },
      {
        "type": "list",
        "items": [
          "Which source repository and commit correspond to the latest published version.",
          "The last working Xcode version, current SDK, and deployment target.",
          "The app's framework, dependency versions, and any abandoned plugins.",
          "Whether the project currently builds in a clean environment.",
          "Who controls the App Store Connect listing, signing configuration, backend, and third-party accounts.",
          "Whether the required Mac and build environment can run the chosen toolchain."
        ]
      },
      {
        "type": "paragraph",
        "text": "[Xcode compatibility tables](https://developer.apple.com/xcode/system-requirements/) and Apple's [Xcode 27 release notes](https://developer.apple.com/documentation/xcode-release-notes/xcode-27-release-notes) describe the supported tools and platforms. Xcode 27 runs on Apple silicon Macs, and its on-device debugging support starts at iOS 17. Plan the test setup accordingly if you intend to retain iOS 15 or 16 compatibility."
      },
      {
        "type": "paragraph",
        "text": "If you do not have access to the source code or the previous developer has disappeared, first follow this [unfinished mobile app takeover checklist](https://www.najmulmyself.com/blog/unfinished-mobile-app-takeover). Ownership and access problems need to be resolved before a reliable update can begin."
      },
      {
        "type": "heading",
        "text": "How to update the existing iOS app"
      },
      {
        "type": "subheading",
        "text": "1. Establish a clean baseline"
      },
      {
        "type": "paragraph",
        "text": "Create a separate migration branch, preserve the last known working version, and reproduce its build when possible. Record existing warnings and bugs separately. This gives you a way to distinguish problems introduced by the migration from problems that were already there."
      },
      {
        "type": "subheading",
        "text": "2. Update the toolchain and dependencies"
      },
      {
        "type": "paragraph",
        "text": "Choose a supported Xcode 27 release with a compatible macOS version. Update the app's SDK and minimum target, then work through compilation errors and incompatible dependencies. For Flutter or React Native projects, check the framework's own compatibility guidance and native iOS plugins before changing everything at once."
      },
      {
        "type": "paragraph",
        "text": "Avoid adding unrelated features during this stage. A smaller migration is easier to review and test than a rewrite mixed with new functionality."
      },
      {
        "type": "subheading",
        "text": "3. Check privacy and distribution configuration"
      },
      {
        "type": "paragraph",
        "text": "A successful compilation is not enough. Review signing, app identifiers, entitlements, notification environments, third-party libraries and the App Store privacy disclosures. Apple has [specific requirements for certain third-party SDKs](https://developer.apple.com/support/third-party-SDK-requirements/) and [privacy details](https://developer.apple.com/app-store/app-privacy-details/) that must reflect the app's actual behavior."
      },
      {
        "type": "paragraph",
        "text": "If dependency updates change what data the app collects, investigate those changes before declaring updated privacy information. Do not assume last year's declarations are still accurate."
      },
      {
        "type": "subheading",
        "text": "4. Test the upgrade as a customer would"
      },
      {
        "type": "paragraph",
        "text": "Test both clean installations and upgrades from the current public version. A new version must preserve the things users already care about, not simply open without crashing."
      },
      {
        "type": "list",
        "items": [
          "Check sign-in, logout, and existing account access.",
          "Check saved data and local database migration.",
          "Test purchasing, restoring purchases and existing subscription access if applicable.",
          "Check notifications, permissions, deep links and critical backend requests.",
          "Test the oldest supported iOS version and representative current devices, including the release build."
        ]
      },
      {
        "type": "paragraph",
        "text": "An illustrative example: a subscription app may compile under the new SDK while its paywall fails because an updated dependency behaves differently. Test the purchase journey before considering the migration finished. If a build fails only outside Xcode, see [why iOS apps crash in TestFlight](https://www.najmulmyself.com/blog/ios-app-crashes-testflight)."
      },
      {
        "type": "subheading",
        "text": "5. Upload, verify, and release"
      },
      {
        "type": "paragraph",
        "text": "Upload a properly signed build under the existing app's listing using the steps in [Apple's build upload guide](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds). Test through TestFlight before submitting the update for review."
      },
      {
        "type": "paragraph",
        "text": "If appropriate, use [phased release](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases) to control automatic updates and monitor problems. Users can still manually install the update, so this is not a substitute for testing. Neither a successful upload nor an SDK-compliant build guarantees App Review approval."
      },
      {
        "type": "heading",
        "text": "Is it a small update or a larger migration?"
      },
      {
        "type": "table",
        "header": [
          "Existing app situation",
          "Likely next step"
        ],
        "rows": [
          [
            "Builds cleanly, dependencies maintained, already supports iOS 15+",
            "Update SDK, test regression paths, submit."
          ],
          [
            "Several outdated dependencies or abandoned plugins",
            "Estimate replacement work and affected features before committing to a release date."
          ],
          [
            "Missing source access, signing ownership, or a broken baseline",
            "Resolve access and stabilize the project before promising an update."
          ],
          [
            "Users rely on unsupported older iOS versions",
            "Review version usage and establish a communication and compatibility plan."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The work may be straightforward or substantial depending on the project. A credible quote should follow a codebase review, not a promise based only on the App Store listing."
      },
      {
        "type": "heading",
        "text": "What should your developer deliver?"
      },
      {
        "type": "paragraph",
        "text": "Ask for a migration summary, updated source code, a test report covering the critical user flows, a verified TestFlight build, and a record of remaining risks. Confirm who owns the release decision, where the source changes are committed, and whether review follow-up is included in the scope."
      },
      {
        "type": "heading",
        "text": "Need help preparing your existing app?"
      },
      {
        "type": "paragraph",
        "text": "If your app has not been updated recently, or its developer is no longer available, you do not need to decide on a full rebuild before getting it assessed."
      },
      {
        "type": "paragraph",
        "text": "[Contact me about your iOS app update](https://www.najmulmyself.com/#contact). Tell me the public App Store link (if available), the framework used, whether you have access to the source repository, and when you need the next release. Do not send passwords or signing keys in the initial message. We can establish what needs to change and what can stay as it is before deciding on a migration scope."
      }
    ]
  },
  {
    "title": "Push Notifications Not Working in TestFlight? How to Fix Them",
    "slug": "push-notifications-not-working-testflight",
    "description": "Push notifications working in development but failing in TestFlight? Diagnose APNs, Firebase, device registration and release-build settings before launch.",
    "category": "App Store Launch",
    "coverImage": "/blog-covers/push-notifications-not-working-testflight.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "6 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your iPhone app receives notifications when you run it from Xcode. You upload the same app to TestFlight, invite your testers, and suddenly nothing arrives."
      },
      {
        "type": "paragraph",
        "text": "If notifications are essential to your product, this can put your entire launch at risk. A messaging app, appointment booking service or delivery platform cannot simply ignore broken alerts."
      },
      {
        "type": "paragraph",
        "text": "The good news is that you do not necessarily need to rebuild your notification system. First, identify whether the failure is happening in the app, its production configuration, your notification provider or the way iOS displays the message."
      },
      {
        "type": "heading",
        "text": "Why push notifications work in development but not TestFlight"
      },
      {
        "type": "paragraph",
        "text": "Apple Push Notification service (APNs) has separate development and production environments."
      },
      {
        "type": "paragraph",
        "text": "A typical development build installed through Xcode uses the development environment. TestFlight distribution normally uses the production environment, even though the app is still being tested."
      },
      {
        "type": "paragraph",
        "text": "Apple explains these defaults in its [APS Environment Entitlement documentation](https://developer.apple.com/documentation/bundleresources/entitlements/aps-environment)."
      },
      {
        "type": "paragraph",
        "text": "This distinction matters because the signed application, notification provider and device registration must work together. Successfully sending a notification to a development installation does not establish that the TestFlight installation is correctly configured."
      },
      {
        "type": "paragraph",
        "text": "The first thing to investigate is what changes between the working development build and the failing distribution build."
      },
      {
        "type": "heading",
        "text": "1. Confirm the problem with a controlled test"
      },
      {
        "type": "paragraph",
        "text": "Before changing any code, ask your developer to reproduce the issue on a physical iPhone."
      },
      {
        "type": "list",
        "items": [
          "Record the TestFlight version and build number.",
          "Confirm the app has been opened and the notification settings are correct.",
          "Use a dedicated test account and send a simple visible alert to that installation only.",
          "Check whether the alert arrives with the app in the background.",
          "Repeat with the app open.",
          "Record the provider's response, the time of the test and the result."
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not send experimental messages to all your existing customers. A single test installation is enough to start narrowing down the failure."
      },
      {
        "type": "paragraph",
        "text": "Also, make sure you are testing a remote push notification rather than an alert scheduled locally on the phone. The latter can work without proving that your server can deliver a push."
      },
      {
        "type": "heading",
        "text": "2. Check the production APNs configuration"
      },
      {
        "type": "paragraph",
        "text": "Your developer should inspect the signed archive associated with the exact TestFlight build rather than rely solely on the settings displayed in the Xcode project."
      },
      {
        "type": "paragraph",
        "text": "Look for these details:"
      },
      {
        "type": "list",
        "items": [
          "Push Notifications capability is enabled for the intended application.",
          "The app's signed **aps-environment** entitlement has the expected production value.",
          "The app's bundle identifier matches its Apple Developer and notification-provider configuration.",
          "The server is using appropriate production APNs configuration and valid authentication credentials."
        ]
      },
      {
        "type": "paragraph",
        "text": "Apple's guide to [registering your app with APNs](https://developer.apple.com/documentation/usernotifications/registering-your-app-with-apns) explains how the application receives a device token and how missing signing capabilities can prevent registration."
      },
      {
        "type": "paragraph",
        "text": "Avoid revoking existing certificates or authentication keys as a first troubleshooting step. Other live apps and services may depend on those credentials."
      },
      {
        "type": "heading",
        "text": "3. Check Firebase or your notification backend"
      },
      {
        "type": "paragraph",
        "text": "Many Flutter and native iOS apps use Firebase Cloud Messaging (FCM) to send notifications. Firebase still relies on APNs for delivery to Apple devices."
      },
      {
        "type": "paragraph",
        "text": "For these apps, the diagnosis should include the Firebase project, Apple app configuration and APNs credentials, as well as the registration information associated with the current installation."
      },
      {
        "type": "paragraph",
        "text": "A correct Firebase configuration for a development build does not automatically prove that the production build uses the same intended project."
      },
      {
        "type": "paragraph",
        "text": "If the application uses FCM, ask the developer to:"
      },
      {
        "type": "list",
        "items": [
          "Confirm that the production app connects to the intended Firebase project.",
          "Verify that Firebase has the appropriate APNs authentication configuration.",
          "Check that the running application obtains its APNs token before dependent FCM requests.",
          "Confirm that the backend has the current messaging registration for the particular TestFlight installation."
        ]
      },
      {
        "type": "paragraph",
        "text": "Consult Firebase's official [Flutter messaging setup guide](https://firebase.google.com/docs/cloud-messaging/flutter/get-started) for the registration process. Firebase is transitioning from legacy messaging tokens to an installation-ID-based registration system, so the implementation should match the SDK and registration approach actually used by your project. Its [registration management guidance](https://firebase.google.com/docs/cloud-messaging/manage-tokens) explains why outdated registrations can cause delivery failures."
      },
      {
        "type": "heading",
        "text": "4. Read the notification provider's response"
      },
      {
        "type": "paragraph",
        "text": "When your backend sends a notification, it should retain an appropriately redacted record of whether the provider accepted or rejected the request."
      },
      {
        "type": "paragraph",
        "text": "For direct APNs delivery, Apple provides error codes that help narrow down problems with the request, credentials or device registration. Firebase also provides detailed messaging errors."
      },
      {
        "type": "table",
        "header": [
          "Symptom",
          "What to investigate"
        ],
        "rows": [
          [
            "**BadDeviceToken**",
            "Device token validity and the environment used to send the notification"
          ],
          [
            "**DeviceTokenNotForTopic**",
            "Whether the token belongs to the intended app or topic"
          ],
          [
            "**Unregistered**",
            "Whether the stored device registration remains valid"
          ],
          [
            "Firebase credential error",
            "Provider authentication and the associated project"
          ],
          [
            "Provider accepts the message, but no alert appears",
            "Device settings, presentation behavior and whether delivery actually occurred"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "These are diagnostic starting points, not guaranteed fixes. Check the exact error against [Apple's APNs response guidance](https://developer.apple.com/documentation/usernotifications/handling-notification-responses-from-apns) or [Firebase's messaging error reference](https://firebase.google.com/docs/cloud-messaging/error-codes)."
      },
      {
        "type": "paragraph",
        "text": "Apple also provides a [Push Notification Console](https://developer.apple.com/documentation/usernotifications/testing-notifications-using-the-push-notification-console) for targeted testing. Your developer can use it where appropriate to help distinguish provider problems from app configuration issues."
      },
      {
        "type": "heading",
        "text": "5. Separate notification delivery from display"
      },
      {
        "type": "paragraph",
        "text": "Sometimes the push reaches the phone, but the user never sees the banner they expect."
      },
      {
        "type": "paragraph",
        "text": "There are several reasons this can happen. Notification permission may be disabled, notifications may appear quietly in Notification Center, or the app may handle messages differently when it is open."
      },
      {
        "type": "paragraph",
        "text": "For example, Firebase documents that a notification received by a Flutter app in the foreground does not display a visible notification by default. Foreground presentation needs to be configured appropriately."
      },
      {
        "type": "paragraph",
        "text": "Read [Firebase's Flutter message handling documentation](https://firebase.google.com/docs/cloud-messaging/flutter/receive-messages) and [Apple's notification permission guidance](https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications)."
      },
      {
        "type": "paragraph",
        "text": "If a notification appears but tapping it opens the wrong screen, investigate notification navigation separately. That is not the same as the notification failing to arrive."
      },
      {
        "type": "heading",
        "text": "What to send a developer before asking for a fix"
      },
      {
        "type": "paragraph",
        "text": "You do not need to understand every notification API to prepare a useful handoff. Start with this information:"
      },
      {
        "type": "list",
        "items": [
          "Whether the app uses Swift, Flutter, React Native or another framework.",
          "The version and TestFlight build number that fails.",
          "The iPhone model and iOS version.",
          "Whether notifications work in development, TestFlight or the live App Store version.",
          "Which notification provider the app uses.",
          "A short description of the test and redacted error messages."
        ]
      },
      {
        "type": "paragraph",
        "text": "Never publish private APNs keys, service account credentials, full device tokens or production customer data in a support ticket."
      },
      {
        "type": "heading",
        "text": "Need help getting your iOS app ready for release?"
      },
      {
        "type": "paragraph",
        "text": "If your notifications stop working after a TestFlight upload, a focused release-build diagnosis may be more useful than a complete rewrite."
      },
      {
        "type": "paragraph",
        "text": "I can help investigate your existing mobile app, identify the failing part of the notification workflow and scope the changes needed for a reliable release. The next step is to verify a corrected build on real devices before submitting it to the App Store."
      },
      {
        "type": "paragraph",
        "text": "[Discuss your TestFlight notification issue](https://www.najmulmyself.com/#contact)."
      },
      {
        "type": "paragraph",
        "text": "If your app has other release problems, you may also find these useful:"
      },
      {
        "type": "list",
        "items": [
          "[iOS app crashes in TestFlight but works in Xcode](https://www.najmulmyself.com/blog/ios-app-crashes-testflight)",
          "[RevenueCat offerings empty in TestFlight](https://www.najmulmyself.com/blog/revenuecat-offerings-empty-testflight)",
          "[Taking over an unfinished mobile app](https://www.najmulmyself.com/blog/unfinished-mobile-app-takeover)"
        ]
      }
    ]
  },
  {
    "title": "App Store Rejection Guideline 4.8: How to Fix Login Services",
    "slug": "app-store-rejection-guideline-4-8",
    "description": "Learn why Apple rejects apps under Guideline 4.8, when Sign in with Apple is needed, and how to fix authentication without disrupting existing users.",
    "category": "App Store Launch",
    "coverImage": "/blog-covers/app-store-rejection-guideline-4-8.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "6 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your iOS app is ready to launch. Google login works, the backend is connected, and your TestFlight users can access their accounts. Then Apple rejects your submission under Guideline 4.8."
      },
      {
        "type": "paragraph",
        "text": "Before asking your developer to rebuild the entire authentication system, identify exactly why Apple rejected the app. The right fix may involve adding a login option, correcting the existing implementation, or explaining why an exception applies."
      },
      {
        "type": "heading",
        "text": "What does App Store Guideline 4.8 mean?"
      },
      {
        "type": "paragraph",
        "text": "Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#login-services) address apps that use external or social authentication providers for their main user accounts."
      },
      {
        "type": "paragraph",
        "text": "When the rule applies, the app needs an equivalent authentication choice that:"
      },
      {
        "type": "list",
        "items": [
          "Requests no personal information beyond name and email.",
          "Gives users the choice of concealing their actual email address during registration.",
          "Does not gather their app activity for advertising without permission."
        ]
      },
      {
        "type": "paragraph",
        "text": "Sign in with Apple is a common way to satisfy these requirements. However, Apple does not universally require every iOS app to implement it. The current wording allows another authentication service that meets the criteria."
      },
      {
        "type": "paragraph",
        "text": "A normal email-and-password form may not meet those criteria if it requires users to reveal their actual email address."
      },
      {
        "type": "heading",
        "text": "Does my app need Sign in with Apple?"
      },
      {
        "type": "paragraph",
        "text": "Start by identifying how users access their primary accounts."
      },
      {
        "type": "table",
        "header": [
          "Your current authentication",
          "Recommended next step"
        ],
        "rows": [
          [
            "Google login only",
            "Provide an equivalent privacy-preserving login choice."
          ],
          [
            "Google login and standard email registration",
            "Check the alternative against all three privacy requirements."
          ],
          [
            "Your company's own email-and-password system exclusively",
            "Check whether Apple's own-account exception applies."
          ],
          [
            "Apple login is implemented but fails",
            "Diagnose the submitted build and backend integration."
          ],
          [
            "Existing employee or school accounts",
            "Determine whether the organizational-account exception applies."
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Apple also outlines exceptions covering certain alternative marketplace accounts, government or industry-backed identity systems, and clients that require a particular external account to access the user's existing content."
      },
      {
        "type": "paragraph",
        "text": "A business app is not automatically exempt just because businesses use it. Its authentication model matters."
      },
      {
        "type": "paragraph",
        "text": "If you believe your app qualifies for an exception, explain the actual account requirements to App Review rather than adding unnecessary authentication features."
      },
      {
        "type": "heading",
        "text": "How to fix a Guideline 4.8 rejection"
      },
      {
        "type": "subheading",
        "text": "1. Review the existing login flow"
      },
      {
        "type": "paragraph",
        "text": "Ask your developer to map every authentication option shown to a new user, including registration, returning-user access and any login page embedded from your website."
      },
      {
        "type": "paragraph",
        "text": "Determine whether Apple login is already configured, whether the reviewer can reach it, and whether successful authentication grants access to the same core features as other login methods."
      },
      {
        "type": "paragraph",
        "text": "If the equivalent option is difficult to find or requires an additional social account, investigate whether users actually have an equivalent choice."
      },
      {
        "type": "subheading",
        "text": "2. Implement the missing authentication option"
      },
      {
        "type": "paragraph",
        "text": "Adding a button alone is not enough. A functional Sign in with Apple integration typically requires:"
      },
      {
        "type": "list",
        "items": [
          "An appropriate app capability and signing configuration.",
          "A correctly implemented authentication request.",
          "Secure verification of authentication credentials by the backend.",
          "A reliable connection between the authenticated identity and your app's account database."
        ]
      },
      {
        "type": "paragraph",
        "text": "Apple provides implementation guidance in its [Sign in with Apple configuration documentation](https://developer.apple.com/documentation/xcode/configuring-sign-in-with-apple) and [authentication documentation](https://developer.apple.com/documentation/signinwithapple/authenticating-users-with-sign-in-with-apple)."
      },
      {
        "type": "paragraph",
        "text": "If your app uses Flutter, React Native or a native iOS project, your developer should assess the existing authentication framework before choosing the implementation."
      },
      {
        "type": "subheading",
        "text": "3. Protect existing user accounts"
      },
      {
        "type": "paragraph",
        "text": "Imagine your fitness app already has paying users who originally registered with Google. A returning customer chooses Apple login during the next release and hides their email address."
      },
      {
        "type": "paragraph",
        "text": "If your backend identifies customers only by matching their email addresses, it might create a second account rather than recognize the existing customer. Their saved workouts or subscription access might then appear missing."
      },
      {
        "type": "paragraph",
        "text": "This is an illustrative scenario, not a reason to automatically merge accounts. Access to an existing account must be verified before linking another login method."
      },
      {
        "type": "paragraph",
        "text": "Ask your developer to test account creation, returning-user authentication, explicit account linking, and access to previously saved data. For subscription apps, verify purchase restoration as well."
      },
      {
        "type": "subheading",
        "text": "4. Check private email addresses"
      },
      {
        "type": "paragraph",
        "text": "Apple users can choose an email forwarding address instead of revealing their actual address."
      },
      {
        "type": "paragraph",
        "text": "An authentication integration can appear successful while the account system or email provider quietly rejects that address. Apple now supports the private.icloud.com relay domain in addition to the existing privaterelay.appleid.com domain. Review the [official domain announcement](https://developer.apple.com/news?id=1ptvdtcm)."
      },
      {
        "type": "paragraph",
        "text": "If your product sends important account-related emails, follow Apple's [private email relay configuration guide](https://developer.apple.com/help/account/capabilities/configure-private-email-relay-service/) and test actual email delivery."
      },
      {
        "type": "paragraph",
        "text": "Do not require customers to reveal their real email simply because your backend struggles to handle the private address."
      },
      {
        "type": "heading",
        "text": "Test the corrected App Store build"
      },
      {
        "type": "paragraph",
        "text": "Before resubmission, install the intended release build using TestFlight on a physical iPhone."
      },
      {
        "type": "paragraph",
        "text": "Use this checklist:"
      },
      {
        "type": "list",
        "items": [
          "A new user can register using the equivalent login option.",
          "A returning user can sign in without creating an unintended duplicate account.",
          "Choosing a private email address does not block registration.",
          "Canceling the login prompt returns the user to a usable screen.",
          "The backend remains available and authentication works against the intended environment.",
          "Existing account data and paid access remain available to the correct customer.",
          "The reviewer can reach the login screen using the provided instructions.",
          "Privacy disclosures and account-deletion functionality reflect the actual implementation."
        ]
      },
      {
        "type": "paragraph",
        "text": "Account deletion is a separate requirement under Apple's privacy guidelines, so avoid treating the login fix as a complete review of every other submission requirement."
      },
      {
        "type": "paragraph",
        "text": "If the release build crashes before authentication can complete, see my guide to [iOS apps that crash in TestFlight](https://www.najmulmyself.com/blog/ios-app-crashes-testflight)."
      },
      {
        "type": "heading",
        "text": "How to reply to Apple App Review"
      },
      {
        "type": "paragraph",
        "text": "Once the issue is genuinely resolved, respond in App Store Connect with a concise description of the correction. If the binary changed, upload and submit the corrected build."
      },
      {
        "type": "paragraph",
        "text": "Here is an example response for a completed Sign in with Apple implementation. Adapt it to what your team actually changed and tested:"
      },
      {
        "type": "quote",
        "paragraphs": [
          "Hello App Review, we have added Sign in with Apple as an equivalent authentication option. It is available on the initial account screen alongside our existing login methods. The updated build supports Apple's private email option, account creation and returning-user access. The revised login flow is available in build [number]. Thank you for reviewing our updated submission."
        ]
      },
      {
        "type": "paragraph",
        "text": "For other rejection circumstances, use Apple's [App Review messaging instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages) to describe the correction or explain a relevant exception."
      },
      {
        "type": "paragraph",
        "text": "Apple determines whether the submission meets its requirements. A corrected implementation does not guarantee approval."
      },
      {
        "type": "heading",
        "text": "Need someone to fix your rejected iOS app?"
      },
      {
        "type": "paragraph",
        "text": "If your developer has left, your Apple login fails in TestFlight, or you are unsure what needs to change, [contact me about your app](https://www.najmulmyself.com/#contact)."
      },
      {
        "type": "paragraph",
        "text": "Start by sharing the redacted rejection message, the current login methods and your development framework. Don't send passwords, private keys or customer records."
      },
      {
        "type": "paragraph",
        "text": "That information can help establish whether the next step is a focused authentication repair, an account migration assessment or a broader release-readiness review."
      },
      {
        "type": "paragraph",
        "text": "If Apple also rejected the app as a web wrapper, read my [guide to Guideline 4.2 rejections](https://www.najmulmyself.com/blog/app-store-rejection-guideline-4-2)."
      },
      {
        "type": "paragraph",
        "text": "Apple's guidelines and documentation were checked on December 29, 2026."
      }
    ]
  },
  {
    "title": "Google Play 16 KB Page Size Error: How to Fix Your Flutter App",
    "slug": "flutter-16kb-page-size-google-play-fix",
    "description": "Google Play blocking your Flutter app update? Learn how to identify incompatible native libraries, fix 16 KB alignment, and prepare a compliant Android release.",
    "category": "Android Release",
    "coverImage": "/blog-covers/flutter-16kb-page-size-google-play-fix.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "6 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your Flutter app works on your Android phone. The features are ready, the build succeeds, and everything looks fine. Then Google Play Console warns that the app does not support 16 KB memory page sizes."
      },
      {
        "type": "paragraph",
        "text": "This does not necessarily mean your entire app needs to be rebuilt. In many cases, the problem is an outdated build configuration, a native dependency or a third-party SDK packaged inside your application."
      },
      {
        "type": "paragraph",
        "text": "Before spending money on a complete rewrite, find out exactly which component is responsible."
      },
      {
        "type": "heading",
        "text": "When does Google Play require 16 KB support?"
      },
      {
        "type": "paragraph",
        "text": "As of December 29, 2026, Google's [official Android compatibility guidance](https://developer.android.com/guide/practices/page-sizes) states that apps targeting Android 15 (API 35) or newer need 16 KB compatibility on 64-bit devices. From February 1, 2027, Google Play will block the release of updates that fail this requirement."
      },
      {
        "type": "paragraph",
        "text": "This is especially important for owners of existing Flutter apps. Even if your current version still works, an incompatible release could prevent you from delivering your next feature or critical bug fix."
      },
      {
        "type": "paragraph",
        "text": "The requirement does not mean all existing apps will automatically be removed on that date."
      },
      {
        "type": "heading",
        "text": "What does the 16 KB memory page size error actually mean?"
      },
      {
        "type": "paragraph",
        "text": "Android uses memory pages to organize how applications access memory. Older Android environments commonly use 4 KB pages, while newer Android devices can use 16 KB pages."
      },
      {
        "type": "paragraph",
        "text": "Flutter apps contain more than Dart code. A production build also includes the Flutter engine and may include compiled native libraries from packages providing features such as camera access, media playback, image processing or local databases."
      },
      {
        "type": "paragraph",
        "text": "If one of those libraries is incompatible, the complete app may fail Google's checks, even when your Flutter screens and business logic are working perfectly."
      },
      {
        "type": "paragraph",
        "text": "You do not need to increase the user's available memory, compress images or reduce the download size to fix this issue."
      },
      {
        "type": "heading",
        "text": "Step 1: Identify which Android release is affected"
      },
      {
        "type": "paragraph",
        "text": "Start with the exact warning in your Google Play Console. Record the affected version code and whether it belongs to production or a testing track."
      },
      {
        "type": "paragraph",
        "text": "Next, obtain the corresponding release artifact, preferably the Android App Bundle (AAB) that was actually uploaded."
      },
      {
        "type": "paragraph",
        "text": "A developer should inspect an APK generated from that bundle using [Android Studio's APK Analyzer](https://developer.android.com/studio/debug/apk-analyzer). The goal is to establish which compiled libraries have compatibility issues and identify the Flutter plugins or other SDKs that supplied them."
      },
      {
        "type": "paragraph",
        "text": "Do not assume that an older warning necessarily applies to every new build. Match the report to the specific release version before changing the project."
      },
      {
        "type": "heading",
        "text": "Step 2: Determine whether it is a toolchain or dependency problem"
      },
      {
        "type": "paragraph",
        "text": "Two common categories of problems require different solutions:"
      },
      {
        "type": "list",
        "items": [
          "**Packaging:** The compiled native libraries are placed incorrectly within the installation package.",
          "**Native binary compatibility:** The compiled libraries themselves were built with incompatible alignment or memory assumptions."
        ]
      },
      {
        "type": "paragraph",
        "text": "Google recommends modern Android build tooling, including Android Gradle Plugin 8.5.1 or later and Android NDK r28 or later, together with compatible dependencies."
      },
      {
        "type": "paragraph",
        "text": "Flutter's [3.38 release announcement](https://flutter.dev/blog/whats-new-in-flutter-3-38) confirms that this release changed its default NDK to r28. Updating Flutter may therefore be part of the solution, especially for projects that have not been maintained recently."
      },
      {
        "type": "paragraph",
        "text": "However, upgrading Flutter does not automatically repair every native binary supplied by a third-party package. Your developer should choose mutually compatible versions of Flutter, Gradle, Java and Android build tools rather than updating every dependency blindly."
      },
      {
        "type": "heading",
        "text": "Step 3: Fix the smallest responsible component"
      },
      {
        "type": "paragraph",
        "text": "The scope of work depends on what the initial inspection reveals."
      },
      {
        "type": "table",
        "header": [
          "Finding",
          "Recommended next step"
        ],
        "rows": [
          [
            "Outdated Android build configuration",
            "Update the relevant tools and regenerate the release"
          ],
          [
            "Incompatible third-party native library",
            "Find a compatible SDK or plugin version"
          ],
          [
            "Abandoned Flutter package",
            "Evaluate a maintained replacement"
          ],
          [
            "Custom native code",
            "Recompile and address incompatible memory assumptions"
          ],
          [
            "Multiple outdated dependencies",
            "Plan a controlled upgrade and regression test"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "For example, imagine a Flutter app that supports uploading and editing photos. Inspection reveals that its image-processing plugin includes an incompatible native library. The best solution may be to upgrade that plugin while preserving the existing interface, account system and backend."
      },
      {
        "type": "paragraph",
        "text": "This is an illustrative example, not a claim about a particular client's app."
      },
      {
        "type": "paragraph",
        "text": "Avoid removing a library simply because it triggers a warning. If it supports an essential feature, removing it could produce an application that passes a packaging check but fails when customers try to use it."
      },
      {
        "type": "heading",
        "text": "Step 4: Verify the release before submitting it"
      },
      {
        "type": "paragraph",
        "text": "Producing a fresh app bundle is only the beginning."
      },
      {
        "type": "paragraph",
        "text": "Ask your developer to confirm the native binary alignment separately from the alignment of the generated APK package. A successful packaging check does not establish that every library behaves correctly when loaded."
      },
      {
        "type": "paragraph",
        "text": "Test the release in an Android environment actually configured for 16 KB memory pages. Android's [official testing guidance](https://developer.android.com/guide/practices/page-sizes#test) describes the supported emulator and device options. The device should report a page size of 16384 bytes."
      },
      {
        "type": "paragraph",
        "text": "Then test the features that depend on native integrations:"
      },
      {
        "type": "list",
        "items": [
          "Fresh installation and app startup.",
          "Upgrading from the previous public version.",
          "Login, payments and purchase restoration, if applicable.",
          "Camera, image processing, file handling and offline storage.",
          "The same essential workflows on a conventional 4 KB device."
        ]
      },
      {
        "type": "paragraph",
        "text": "Use the [Flutter Android release guide](https://docs.flutter.dev/deployment/android) to prepare the signed app bundle and distribute it through an internal testing track. Verify the corresponding release in Play Console before moving it to production."
      },
      {
        "type": "heading",
        "text": "Do you need to rebuild your entire Flutter app?"
      },
      {
        "type": "paragraph",
        "text": "Usually, an investigation should come first."
      },
      {
        "type": "paragraph",
        "text": "A well-maintained project with one outdated plugin may require a limited dependency update. A much older app with several abandoned packages, incompatible build tools or proprietary libraries might require more extensive modernization."
      },
      {
        "type": "paragraph",
        "text": "If a developer recommends starting from scratch without inspecting your existing repository and release artifact, ask which specific findings justify that recommendation."
      },
      {
        "type": "paragraph",
        "text": "The priority is to restore release capability while preserving the product your existing customers already use."
      },
      {
        "type": "heading",
        "text": "What to provide when hiring a developer"
      },
      {
        "type": "paragraph",
        "text": "To get a useful estimate, prepare:"
      },
      {
        "type": "list",
        "items": [
          "Your app's public Google Play link.",
          "A screenshot of the compatibility warning, with sensitive information hidden.",
          "The affected version code and your current Flutter version, if known.",
          "Whether the original source code and signing setup are still available.",
          "The date you hope to release your next update."
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not send signing passwords, private keys or production credentials in an initial message."
      },
      {
        "type": "paragraph",
        "text": "If the original developer is no longer available, read my guide to [taking over an unfinished mobile app](https://www.najmulmyself.com/blog/unfinished-mobile-app-takeover) before handing over access to another developer."
      },
      {
        "type": "heading",
        "text": "Need help fixing your Flutter app for Google Play?"
      },
      {
        "type": "paragraph",
        "text": "If your next Android release is blocked by the 16 KB page size warning, I can help identify the incompatible component and assess what needs to change in your existing project."
      },
      {
        "type": "paragraph",
        "text": "[Contact me about your Flutter app](https://www.najmulmyself.com/#contact). Start with the store link and a redacted screenshot of the warning. We can establish the scope before deciding whether your app needs a small patch, a dependency migration or a broader update."
      }
    ]
  },
  {
    "title": "App Store Guideline 2.1 Rejection: How to Fix It",
    "slug": "app-store-rejection-guideline-2-1",
    "description": "Rejected under App Store Guideline 2.1? Identify missing review information, broken logins, crashes, unavailable services or purchase issues before resubmitting.",
    "category": "App Store Launch",
    "coverImage": "/blog-covers/app-store-rejection-guideline-2-1.svg",
    "publishedAt": "2026-12-29",
    "readingTime": "6 min read",
    "sections": [],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your iOS app is ready to launch. It works on your developer's phone, the screenshots are uploaded, and you have submitted everything to Apple."
      },
      {
        "type": "paragraph",
        "text": "Then App Review rejects it under Guideline 2.1."
      },
      {
        "type": "paragraph",
        "text": "The problem is that this rejection does not always mean the same thing. Sometimes Apple needs more information. Sometimes the reviewer cannot log in. Sometimes the app genuinely fails during review."
      },
      {
        "type": "paragraph",
        "text": "Understanding which situation applies to your app can save you from paying for unnecessary development work or submitting another build that has the same problem."
      },
      {
        "type": "heading",
        "text": "What is App Store Guideline 2.1?"
      },
      {
        "type": "paragraph",
        "text": "Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) describe Guideline 2.1 as App Completeness. In practical terms, your submission must be ready for review and actual customer use."
      },
      {
        "type": "paragraph",
        "text": "There are two main parts:"
      },
      {
        "type": "list",
        "items": [
          "**Guideline 2.1(a):** The app and its supporting information must be complete, accessible and stable. Reviewers need to be able to test its features.",
          "**Guideline 2.1(b):** In-app purchases must be functional and accessible to the reviewer, or their absence must be explained."
        ]
      },
      {
        "type": "paragraph",
        "text": "Read the full rejection message before deciding whether the app needs another build."
      },
      {
        "type": "heading",
        "text": "1. Identify what Apple actually rejected"
      },
      {
        "type": "paragraph",
        "text": "The guideline number alone is not enough to diagnose the problem."
      },
      {
        "type": "table",
        "header": [
          "What the reviewer reports",
          "What to investigate"
        ],
        "rows": [
          [
            "More information is needed",
            "Review notes, documentation and supporting evidence"
          ],
          [
            "Unable to sign in",
            "Credentials, authentication and reviewer account permissions"
          ],
          [
            "App crashes or freezes",
            "Release build, crash reports and device compatibility"
          ],
          [
            "Content fails to load",
            "Backend availability, network requests and configuration"
          ],
          [
            "Purchase options cannot be found",
            "Product configuration, paywall and purchase navigation"
          ],
          [
            "Features or pages are incomplete",
            "Missing functionality, placeholders and broken links"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Save the reviewer message, screenshots, submitted build number and any device information Apple provides. These are the starting points for a focused investigation."
      },
      {
        "type": "heading",
        "text": "2. If Apple asks for more information"
      },
      {
        "type": "paragraph",
        "text": "An information request does not automatically mean your code is broken."
      },
      {
        "type": "paragraph",
        "text": "Apple may need to understand your business model, who the app is for, how a feature works or what external services the app depends on."
      },
      {
        "type": "paragraph",
        "text": "According to Apple's [complete review guidance](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review/), developers should provide sufficient context about the app and make relevant supporting material available during review."
      },
      {
        "type": "paragraph",
        "text": "Prepare specific answers rather than a generic explanation:"
      },
      {
        "type": "list",
        "items": [
          "Describe the problem your app solves and its intended audience.",
          "Explain how users access important features and how the business makes money.",
          "Identify the devices and operating systems used during testing.",
          "Describe relevant third-party services and any regional differences.",
          "Attach supporting documentation where Apple requests it."
        ]
      },
      {
        "type": "paragraph",
        "text": "If the app uses external hardware, consult Apple's instructions for showing the physical device interacting with the app."
      },
      {
        "type": "paragraph",
        "text": "Address every question separately. Avoid claiming you fixed something that has not been tested."
      },
      {
        "type": "heading",
        "text": "3. If the reviewer cannot access your app"
      },
      {
        "type": "paragraph",
        "text": "A login that works for the founder may still fail for someone trying the app for the first time."
      },
      {
        "type": "paragraph",
        "text": "Check the submitted release with a dedicated reviewer account, ideally on a different physical device. Confirm that credentials remain valid and that the account has the permissions and sample data required to exercise the relevant features."
      },
      {
        "type": "paragraph",
        "text": "Consider whether a reviewer could be blocked by an invitation, an expired subscription, an additional verification code or an organisation-specific login."
      },
      {
        "type": "paragraph",
        "text": "Provide dedicated review credentials through App Store Connect, not in public documentation. Do not supply your personal account or expose real customer records."
      },
      {
        "type": "paragraph",
        "text": "Where legal or security obligations prevent providing a demo account, Apple's Guideline 2.1(a) allows an appropriate demonstration mode with prior approval. It needs to make the app's capabilities available for evaluation, not hide functionality from review."
      },
      {
        "type": "heading",
        "text": "4. If your app crashes or its server is unavailable"
      },
      {
        "type": "paragraph",
        "text": "A successful local development build is not proof that the distributed version works."
      },
      {
        "type": "paragraph",
        "text": "For crash reports, ask your developer to reproduce the issue using the same app version and a comparable device. Testing a fresh installation can reveal problems that are hidden by existing cached data or settings."
      },
      {
        "type": "paragraph",
        "text": "Check the following:"
      },
      {
        "type": "list",
        "items": [
          "Can a new user open the app and complete onboarding?",
          "Does the submitted build connect to the correct backend environment?",
          "Can users recover from a failed network request?",
          "Are permission prompts and denied permissions handled correctly?",
          "Do the core features work on supported devices?"
        ]
      },
      {
        "type": "paragraph",
        "text": "If the underlying service was unavailable during review, restore it and verify the submitted version before responding. If a defect requires a code change, prepare and test a corrected build."
      },
      {
        "type": "paragraph",
        "text": "For a deeper crash investigation, read [why an iOS app crashes in TestFlight](https://www.najmulmyself.com/blog/ios-app-crashes-testflight)."
      },
      {
        "type": "heading",
        "text": "5. If Apple cannot review your in-app purchases"
      },
      {
        "type": "paragraph",
        "text": "A working subscription screen in a developer's environment does not establish that a reviewer can locate or complete a purchase."
      },
      {
        "type": "paragraph",
        "text": "Ask your developer to validate the products configured for this app in App Store Connect, the product identifiers used by the build, the path to the paywall and the appropriate purchase and restore flows."
      },
      {
        "type": "paragraph",
        "text": "Apple's [in-app purchase submission instructions](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/) explain how to submit purchases for review."
      },
      {
        "type": "paragraph",
        "text": "If you use RevenueCat and your subscription options are missing, see [how to investigate empty RevenueCat offerings in TestFlight](https://www.najmulmyself.com/blog/revenuecat-offerings-empty-testflight)."
      },
      {
        "type": "heading",
        "text": "Should you submit a new build?"
      },
      {
        "type": "paragraph",
        "text": "That depends on what Apple found."
      },
      {
        "type": "paragraph",
        "text": "If the issue requires changing the app code, upload a corrected build after testing it. If the rejection concerns metadata alone, Apple states that you may resubmit the existing build after correcting the metadata."
      },
      {
        "type": "paragraph",
        "text": "For an information request or a server-side correction, explain what you provided or changed, then follow the submission's actual status and available actions in App Store Connect. Simply replying to a message does not necessarily resubmit rejected items."
      },
      {
        "type": "paragraph",
        "text": "Apple's guidance on [replying to App Review messages](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/reply-to-app-review-messages/) and [resolving submission issues](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/manage-a-submission-with-unresolved-issues) explains these different paths."
      },
      {
        "type": "heading",
        "text": "Need help with a Guideline 2.1 rejection?"
      },
      {
        "type": "paragraph",
        "text": "You do not necessarily need to rebuild your app. Start with identifying what failed during review and establishing the smallest reliable fix."
      },
      {
        "type": "paragraph",
        "text": "If you need an iOS developer to investigate your existing app, [contact me about your project](https://www.najmulmyself.com/#contact). Include the rejection reason, the affected build and whether the app is already live. Please redact sensitive information and do not send passwords or private signing keys."
      },
      {
        "type": "paragraph",
        "text": "The goal is a stable, review-ready submission supported by evidence. Apple makes the final approval decision."
      }
    ]
  },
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

// Primary categories are independent of editorial topics and article URLs.
export const BLOG_CATEGORIES = [
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    description: "Practical iOS and Android development guides, app launch advice, pricing and troubleshooting for founders.",
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    description: "Practical guides to using AI and automated workflows in business.",
  },
] as const;

const AI_AUTOMATION_POSTS: BlogPost[] = [];

export const POSTS: BlogPost[] = [
  ...MOBILE_POSTS.map((post): BlogPost => ({ ...post, topic: post.category, category: "Mobile App Development" })),
  ...AI_AUTOMATION_POSTS.map((post): BlogPost => ({ ...post, topic: post.category, category: "AI Automation" })),
];

export function getCategory(slug: string) {
  return BLOG_CATEGORIES.find((category) => category.slug === slug);
}

export function categorySlug(name: string) {
  return BLOG_CATEGORIES.find((category) => category.name === name)?.slug;
}

export function getCategoryPosts(slug: string) {
  const category = getCategory(slug);
  return category ? POSTS.filter((post) => post.category === category.name) : [];
}

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

export function blogDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}

