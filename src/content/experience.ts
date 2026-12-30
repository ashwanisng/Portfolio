// Career history. Used by /experience (full list) and the home page timeline (`highlights`).
export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  tech: string;
  achievements: string[];
  // One or two short lines for the home page, taken from `achievements`
  highlights?: string[];
};

export const experiences: Experience[] = [
  {
    company: "HDFC Securities",
    role: "Senior Mobile Engineer",
    period: "Feb 2026 – Present",
    location: "Mumbai, India (Remote)",
    tech: "Flutter, Dart, Mobile App Architecture, Android SDK, iOS Parity, REST APIs",
    achievements: [
      "Led mobile engineering initiatives, defining Flutter app architectures and scaling high-performance services.",
      "Collaborated with product and backend squads to ship secure, production-grade financial features serving active traders."
    ],
    highlights: [
      "Trading features for active traders, built with the product and backend teams",
      "Flutter app architecture for one of India's largest stockbrokers"
    ]
  },
  {
    company: "Right Hands",
    role: "Freelance Flutter Developer",
    period: "May 2025 – Feb 2026",
    location: "Qatar (Remote)",
    tech: "Flutter, Clean Architecture, BLoC & Cubit, Go APIs, Stripe, MyFatoorah, Google Maps, Firebase FCM",
    achievements: [
      "Led the complete mobile application UX/UI revamp for a high-volume on-demand household services marketplace in Qatar.",
      "Engineered secure payment workflows by integrating Stripe and MyFatoorah, reducing checkout-related support queries.",
      "Decoupled dynamic service layouts into Clean Architecture boundaries using BLoC & Cubit state patterns to accelerate feature releases.",
      "Enhanced production runtime stability and debugging coverage by implementing Firebase Crashlytics monitoring and custom analytics logs."
    ],
    highlights: [
      "Rebuilt checkout with Stripe and MyFatoorah so payments aren't lost",
      "Redesigned the whole app for a home services marketplace in Qatar"
    ]
  },
  {
    company: "Hudle",
    role: "Mobile Engineer",
    period: "Feb 2024 – Jan 2026",
    location: "New Delhi, India (Hybrid)",
    tech: "Flutter, Dart, BLoC, AppsFlyer, Mixpanel, REST APIs, Codemagic",
    achievements: [
      "Led the redesign of the app's interface by developing custom Flutter widgets and optimizing layout structures, achieving a 30% boost in user engagement.",
      "Streamlined API integrations with caching strategies, reducing latency by 40% and improving app responsiveness.",
      "Integrated AppsFlyer SDK for attribution tracking, improving user acquisition efficiency by 20%."
    ],
    highlights: [
      "30% more user engagement after the interface redesign",
      "40% faster responses after adding API caching"
    ]
  },
  {
    company: "SOCTR",
    role: "Freelance Flutter Developer (Sole Dev)",
    period: "Jun 2024 – Nov 2024",
    location: "India (Remote)",
    tech: "Flutter, Clean Architecture, BLoC & Cubit, Go REST APIs, WebSockets, Syncfusion Charts, TradingView SDK, Firebase Suite",
    achievements: [
      "Served as the sole Flutter developer to design and develop the complete social investing mobile application from the ground up.",
      "Integrated WebSockets to synchronize high-frequency real-time stock ticks and updates without UI frame lag.",
      "Constructed custom charting modules using Syncfusion, FL Chart, and TradingView SDK to render complex technical analysis indicators.",
      "Coordinated closely with Go backend engineers and configured Firebase Remote Config for dynamic runtime feature flags."
    ],
    highlights: [
      "Sole Flutter developer, built the app from scratch",
      "Live stock prices over WebSockets without dropped frames"
    ]
  },
  {
    company: "MrMilkMan By EverAg",
    role: "Mobile Engineer",
    period: "May 2023 – Jan 2024",
    location: "Gurgaon, Haryana, India",
    tech: "Flutter, Dart, GraphQL, Firebase, GitHub Actions CI/CD",
    achievements: [
      "Implemented CI/CD pipeline using GitHub Actions, reducing deployment time by 60% and enabling daily releases.",
      "Integrated notifications, analytics, and localization (3+ languages), improving user retention by 15%.",
      "Optimized GraphQL queries, reducing data fetching time by 35% for 10K+ daily orders."
    ],
    highlights: [
      "60% faster deployments with a GitHub Actions pipeline",
      "35% faster data loading for 10K+ daily orders"
    ]
  },
  {
    company: "SQUAREBOAT",
    role: "Mobile Engineer",
    period: "Jan 2022 – May 2023",
    location: "Gurgaon, Haryana, India",
    tech: "Flutter, Dart, GetX, Firebase Analytics, REST APIs",
    achievements: [
      "Built 3 production Flutter apps serving 100K+ users with 99.5% crash-free rate, implementing clean architecture.",
      "Translated Figma/Adobe XD designs into pixel-perfect responsive UI code, maintaining 99.5% design consistency across Android and iOS platforms."
    ],
    highlights: [
      "3 production apps serving 100K+ users at 99.5% crash-free"
    ]
  },
  {
    company: "SUDAN'S TECH. FOUND.",
    role: "Flutter Developer Intern",
    period: "May 2021 – Aug 2021",
    location: "Remote",
    tech: "Flutter, Dart, Mobile UI Layouts",
    achievements: [
      "Developed and prototyped custom user interfaces and layouts in Flutter.",
      "Worked with REST APIs integration and verified cross-platform component compatibility."
    ]
  }
];
