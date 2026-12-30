// The tools behind the work, grouped by what they're for.
// `usedIn` names only projects where the case studies or career history mention the tool.
// `short` is an optional shorter name for tight spots like the radar.
export type StackTool = { name: string; short?: string; usedIn: string[] };
export type StackGroup = { id: string; label: string; blurb: string; tools: StackTool[] };

export const stack: StackGroup[] = [
  {
    id: "mobile",
    label: "Mobile",
    blurb: "One Flutter codebase for iPhone and Android, with native code where the platform needs it.",
    tools: [
      { name: "Flutter", usedIn: ["HDFC Securities", "Right Hands", "Hudle", "SOCTR", "ClosePitch", "Mr. Milkman", "Squareboat"] },
      { name: "Dart", usedIn: ["HDFC Securities", "Hudle", "Mr. Milkman", "Squareboat", "flutter_doctor_ai"] },
      { name: "Android SDK", usedIn: ["HDFC Securities"] },
      { name: "Kotlin", usedIn: [] },
      { name: "Swift", usedIn: [] }
    ]
  },
  {
    id: "architecture",
    label: "Architecture",
    blurb: "Structure that keeps a growing app fast to change and easy to test.",
    tools: [
      { name: "BLoC & Cubit", short: "BLoC", usedIn: ["Right Hands", "Hudle", "SOCTR"] },
      { name: "Clean Architecture", short: "Clean Arch.", usedIn: ["Right Hands", "SOCTR", "Squareboat"] },
      { name: "Isolates", usedIn: ["SOCTR"] },
      { name: "GetX", usedIn: ["Squareboat"] }
    ]
  },
  {
    id: "ai",
    label: "AI",
    blurb: "AI features that run through your server, with a backup model when the main one fails.",
    tools: [
      { name: "Claude API", short: "Claude", usedIn: ["ClosePitch", "flutter_doctor_ai"] },
      { name: "Gemini API", short: "Gemini", usedIn: ["ClosePitch", "flutter_doctor_ai"] },
      { name: "OpenAI API", short: "OpenAI", usedIn: ["flutter_doctor_ai"] },
      { name: "Groq", usedIn: ["flutter_doctor_ai"] }
    ]
  },
  {
    id: "backend",
    label: "Data & servers",
    blurb: "The APIs, live data and storage behind the screens.",
    tools: [
      { name: "Go", usedIn: ["ClosePitch", "Right Hands", "SOCTR"] },
      { name: "WebSockets", usedIn: ["SOCTR"] },
      { name: "GraphQL", usedIn: ["Mr. Milkman"] },
      { name: "REST", usedIn: ["HDFC Securities", "Hudle", "Squareboat"] },
      { name: "Redis", usedIn: ["ClosePitch"] },
      { name: "AWS", usedIn: ["ClosePitch"] },
      { name: "Firebase", usedIn: ["Right Hands", "SOCTR", "Mr. Milkman", "Squareboat"] }
    ]
  },
  {
    id: "payments",
    label: "Payments",
    blurb: "Checkout that keeps the order safe while the customer approves at their bank.",
    tools: [
      { name: "Stripe", usedIn: ["Right Hands"] },
      { name: "MyFatoorah", usedIn: ["Right Hands"] }
    ]
  },
  {
    id: "release",
    label: "Release & growth",
    blurb: "Automatic builds, store releases and the numbers that show what users do.",
    tools: [
      { name: "Codemagic", usedIn: ["Hudle"] },
      { name: "GitHub Actions", usedIn: ["Mr. Milkman"] },
      { name: "AppsFlyer", usedIn: ["Hudle"] },
      { name: "Mixpanel", usedIn: ["Hudle"] },
      { name: "TradingView", usedIn: ["SOCTR"] }
    ]
  }
];
