"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Link from "next/link";
import { logFirebaseEvent } from "../../lib/firebase";
import PageIntro from "../../components/PageIntro";
import StatStrip from "../../components/StatStrip";
import ClosingCta from "../../components/ClosingCta";
import SplitWords from "../../components/SplitWords";
import CountUp from "../../components/CountUp";
import ResultValue from "../../components/ResultValue";
import { 
  Cpu, 
  Activity, 
  ChevronRight, 
  Terminal, 
  Zap, 
  Compass, 
  Target, 
  Server, 
  Layout, 
  Smartphone,
  ExternalLink,
  Layers,
  Play
} from "lucide-react";

export default function ClientProjectsPage() {
  const [selectedProjIdx, setSelectedProjIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("spec"); // spec, architecture, impact
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { key: "all", label: "All work" },
    { key: "mobile", label: "Mobile apps" },
    { key: "saas", label: "Software products" },
    { key: "ai", label: "AI features" },
    { key: "b2b", label: "Business apps" }
  ];

  const projects = [
    {
      title: "Right Hands Home Services",
      client: "Right Hands (Qatar)",
      period: "May 2025 – Feb 2026",
      tags: ["mobile", "consumer"],
      tech: "Flutter, BLoC & Cubit, Stripe, MyFatoorah, Firebase FCM, Go REST APIs",
      overview: "Right Hands is a home services app in Qatar, where people book services such as cleaning from their phone. As a freelancer, I redesigned the whole app and rebuilt how customers pay.",
      problem: "Some customers lost their booking at the payment step. When the app sent them to their bank to approve a card payment and they came back, the app sometimes forgot the order, so they gave up or called support.",
      research: "I traced every step of a payment, from tapping Pay to the bank's reply, and found the exact moment the app lost track of the order.",
      architecture: "Decoupled BLoC state controller interfaces. Implemented absolute local storage locks during checkout sessions.",
      engineering: "I rebuilt checkout with Stripe and MyFatoorah so the order stays safe while the customer approves the payment at their bank. I also redesigned every screen, and built map-based booking and job tracking that keeps working on a weak connection.",
      lessons: "Explicit transaction lifecycle isolation prevents UI state misalignment across asynchronous bank callbacks.",
      outcomes: ["30% fewer people giving up at checkout", "99.9% of payments going through", "+25% more bookings"],
      dirStructure: `lib/
├── core/
│   ├── network/ (HTTP wrappers)
│   └── security/ (Transaction locks)
├── data/
│   ├── datasources/ (StripeAPI, MyFatoorahAPI)
│   └── repositories/ (PaymentRepositoryImpl)
├── domain/
│   └── repositories/ (IPaymentRepository)
└── presentation/
    └── BLoC/ (PaymentBloc, CheckoutCubit)`,
      colorTheme: "theme-blue",
      // Store links removed: on Dec 20, 2026 the Google Play listing returned "not found"
      // and the US App Store page couldn't be found. Add them back if the app is live again.
      playStoreUrl: "",
      appStoreUrl: "",
      storeNote: "No longer listed on the app stores",
      // Add a quote only with the person's permission. It shows once `author` is filled in.
      quote: { text: "", author: "", role: "" },
      // Paths under /public, e.g. "/work/right-hands/checkout.png". Shown above the illustration once added.
      screenshots: [] as string[]
    },
    {
      title: "SOCTR Stock Market App",
      client: "SOCTR (India)",
      period: "Jun 2024 – Nov 2024",
      tags: ["mobile", "saas", "ai"],
      tech: "Flutter, BLoC & Cubit, Go REST APIs, WebSockets, Syncfusion Charts, TradingView SDK, Firebase Suite",
      overview: "SOCTR is a stock market app in India with tips from SEBI-registered experts, live charts and AI market insights. I built the app from scratch as its only app developer.",
      problem: "Stock prices arrive dozens of times a second. Drawing all of them on the charts made the app stutter and freeze.",
      research: "I measured where the phone spent its time and found it was busy reading price data on the same track it uses to draw the screen.",
      architecture: "Designed a multi-isolate parsing pipeline. Isolated state feeds so tick calculations run off the main rendering thread.",
      engineering: "I moved the price reading into the background so the screen only draws, built the live candle charts and added secure login with a one-time code.",
      lessons: "Shifting serialization workloads to Dart background isolates keeps the layout running at a steady 60fps.",
      outcomes: ["Smooth charts at 60 frames a second", "Live prices with no lag", "No crashes at launch"],
      storeStats: "4.1★ on Google Play · 10K+ downloads (Dec 2026)",
      storeReviews: [
        {
          text: "A really great app that provides real-time updates and smart trade ideas. The breakout charts are especially helpful and have made a big difference for me.",
          author: "Robin G.",
          date: "July 20, 2025"
        }
      ],
      dirStructure: `lib/
├── core/
│   └── websocket/ (SocketClientManager)
├── data/
│   ├── datasources/ (MarketFeedSocketSource)
│   └── models/ (IsolateParserPayload)
├── domain/
│   └── entities/ (StockTickModel)
└── presentation/
    ├── widgets/ (SyncfusionStockChart)
    └── controllers/ (WebSocketCubit)`,
      colorTheme: "theme-emerald",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.soctrapp.android",
      appStoreUrl: "https://apps.apple.com/us/app/soctr/id6479616881"
    },
    {
      title: "Hudle Sports Booking Apps",
      client: "Hudle (India)",
      period: "Feb 2024 – Jan 2026",
      tags: ["mobile", "b2b", "consumer"],
      tech: "Flutter, BLoC, AppsFlyer, Mixpanel, REST APIs, Codemagic",
      overview: "Hudle lets players in India find and book sports venues. I redesigned how players book, and built the separate app that venue owners use to run their courts.",
      problem: "Venues with many courts and time slots made the booking screens slow to load and slow to scroll.",
      research: "I found the screens were fetching the same data again and again, and drawing far more than anyone could see.",
      architecture: "Constructed modular feature-first directories. Implemented aggressive HTTP cache rules and optimistic state updates.",
      engineering: "I rebuilt the schedule screens to stay fast for large venues, kept data on the phone so it isn't fetched twice, and set up automatic test builds for every change.",
      lessons: "Separating API contracts from UI widgets makes it easier to update individual components without breaking the app.",
      outcomes: ["+30% user engagement", "40% faster server responses", "20% better user acquisition"],
      storeStats: "4.8★ on Google Play · 500K+ downloads (Dec 2026)",
      storeReviews: [
        {
          text: "part payment option for booking turf is best. App is fantastic, fast and easy to use.",
          author: "R. P.",
          date: "August 21, 2026"
        }
      ],
      dirStructure: `lib/
└── src/
    ├── features/
    │   ├── booking/ (presentation/ BLoC/ domain/)
    │   └── partner_hub/ (widgets/ controllers/)
    └── shared/
        └── services/ (MixpanelService, AppsflyerSDK)`,
      colorTheme: "theme-green",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.hudle.consumer.app",
      appStoreUrl: "https://apps.apple.com/app/id1380053168"
    },
    {
      title: "Mr. Milkman Subscription App",
      client: "Mr. Milkman by Ever.Ag",
      period: "May 2023 – Jan 2024",
      tags: ["mobile", "saas", "b2b"],
      tech: "Flutter, GraphQL, Firebase, GitHub Actions CI/CD",
      overview: "Mr. Milkman runs daily milk and grocery subscriptions, handling 10K+ orders a day. I built subscription management and order tracking, and translated the app into 3+ languages.",
      problem: "Each order update pulled far more data than needed, which slowed the app, and releasing a fix was a slow manual job.",
      research: "I found the app was asking the server for data it never used, and reloading the same files every time it started.",
      architecture: "Clean repository boundaries backed by local SQLite cache buffers.",
      engineering: "I trimmed what the app asks for, set up automatic builds and releases, and built order tracking.",
      lessons: "Automated pre-commit lint and test suites reduce staging regression bugs by over 60%.",
      outcomes: ["35% faster data loading", "60% faster releases", "+15% users coming back"],
      dirStructure: `.github/workflows/
└── main_deploy.yml (build apk & ipa)
lib/
├── graphql/
│   └── queries/ (orders.graphql)
└── data/
    └── local/ (OrderCacheManager)`,
      colorTheme: "theme-purple"
    },
    {
      title: "goSTOPS Hostel Booking App",
      client: "goSTOPS (India), via Squareboat",
      period: "Jan 2022 – May 2023",
      tags: ["mobile", "consumer"],
      tech: "Flutter, GetX, Firebase Analytics, Mixpanel",
      overview: "goSTOPS is India's backpacker hostel chain, and its app lets travellers book beds and plan trips. I worked on it at Squareboat.",
      problem: "Many people gave up at checkout because of payment errors.",
      research: "Using the app's analytics, I found exactly where people dropped off: the payment form didn't tell them clearly what was wrong.",
      architecture: "GetX controller bindings with strict state isolation and active error handlers.",
      engineering: "I reworked checkout, added clear messages while people fill in the payment form, and added tracking to see what works.",
      lessons: "Adding clear, inline user feedback and loading states prevents double-charge retries and reduces user drop-offs.",
      outcomes: ["+18% more bookings", "99.5% crash-free", "50K+ active users"],
      storeStats: "100K+ downloads on Google Play (Dec 2026)",
      dirStructure: `lib/
├── modules/
│   ├── booking/ (view, controller, binding)
│   └── payments/ (checkout_view, gateway_controller)
└── main.dart`,
      colorTheme: "theme-red",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.gostops.app",
      appStoreUrl: "https://apps.apple.com/in/app/gostops/id1538056051"
    },
    {
      title: "ClosePitch AI Sales Assistant",
      client: "Own product (India)",
      period: "Apr 2026 – now · Private beta",
      tags: ["mobile", "saas", "ai"],
      tech: "Flutter, Go microservices, Claude API, Gemini API, PostgreSQL, Redis, Docker, NGINX",
      overview: "ClosePitch is my own AI sales assistant for people who sell on their own. It drafts follow-ups, gives feedback on sales calls and shows which leads are most likely to buy. I build all of it: the Flutter app and the Go servers behind it.",
      problem: "A seller working alone spends a long time writing a follow-up for every lead, and rarely hears how a sales call could have gone better.",
      research: "I split the job into the messages sellers send most (WhatsApp, email, LinkedIn and cold calls) and the parts of a call a sales coach would score: the opening, questions, objection handling, closing and rapport.",
      architecture: "Seven Go microservices (auth, leads, pitches, calls, payments, analytics and scoring) behind an NGINX gateway, with PostgreSQL for data and Redis for caching. One shared AI client calls Claude and falls back to Gemini.",
      engineering: "The servers build each prompt from the seller's product, audience and lead history, ask the AI for an answer in a fixed JSON shape, and check it before the app shows it. If Claude fails, the same request goes to Gemini, so the seller still gets an answer.",
      lessons: "Asking the model for a fixed JSON shape, and checking it on the server, keeps the app's screens simple and stops a broken answer from reaching the user.",
      outcomes: ["Follow-up drafts for 4 channels", "Call scores from 0 to 100 in 5 areas", "Claude, with Gemini as backup"],
      outcomeLabel: "What it does",
      dirLabel: "GO BACKEND STRUCTURE",
      dirStructure: `services/
├── pitch-service/ (AI follow-up drafts)
├── call-service/ (AI call feedback)
├── scoring-service/ (AI lead scores)
├── analytics-service/ (AI insight summaries)
├── lead-service/
├── auth-service/
└── payment-service/
shared/
├── claude/ (client, falls back to Gemini)
└── gemini/`,
      colorTheme: "theme-purple",
      playStoreUrl: "",
      appStoreUrl: "",
      storeNote: "In private beta, not on the stores yet"
    },
    {
      title: "flutter_doctor_ai",
      client: "Open source (pub.dev)",
      period: "Feb 2026 – now",
      tags: ["saas", "ai"],
      tech: "Dart, Dart analyzer, Groq, Gemini API, OpenAI API, Anthropic API",
      overview: "flutter_doctor_ai is a free, open-source command-line tool I built and maintain. It checks a Flutter app's code for common mistakes, gives the project a health score and asks an AI model for the fix. Anyone can install it from pub.dev.",
      problem: "Flutter's built-in analyzer catches type errors and lint warnings, but not Flutter-specific mistakes like a controller that's never disposed or setState after the widget is gone, which lead to crashes and memory leaks.",
      research: "I picked five mistakes that cause real crashes and slow screens, and wrote a rule for each: oversized build() methods, missing dispose, missing mounted checks, empty setState and debug print() calls.",
      architecture: "Each file is parsed once and every rule runs on the same syntax tree. A health score from 0 to 100 is weighted by lines of code, and the AI layer has one interface with a provider for Groq, Gemini, OpenAI and Anthropic.",
      engineering: "For the top issues, the tool sends the code and the rule to the AI model you choose and prints a concrete fix. If that model is unavailable it tries the next one, and JSON output lets teams run it in CI.",
      lessons: "Rules catch the mistake reliably; the AI is most useful after that, explaining the fix for the exact code in front of you.",
      outcomes: ["5 Flutter-specific rules", "Health score from 0 to 100", "Fixes from 4 AI providers"],
      outcomeLabel: "What it does",
      dirLabel: "DART PACKAGE STRUCTURE",
      dirStructure: `lib/src/
├── analyzer/ (analysis engine, rules)
├── scanner/ (project scanner, AST parser)
├── scoring/ (health score)
├── ai/ (Groq, Gemini, OpenAI, Anthropic providers)
└── cli/ (commands, runner)`,
      colorTheme: "theme-emerald",
      playStoreUrl: "",
      appStoreUrl: "",
      platformNote: "Command-line tool · v0.2.1 on pub.dev, MIT"
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.tags.includes(activeFilter));

  const activeProject = filteredProjects[selectedProjIdx] || filteredProjects[0] || projects[0];
  const countFor = (key: string) => (key === "all" ? projects.length : projects.filter((p) => p.tags.includes(key)).length);

  const pickProject = (idx: number) => {
    if (idx === selectedProjIdx) return;
    setSelectedProjIdx(idx);
    setActiveTab("spec");
    logFirebaseEvent("select_project_tab", { project: filteredProjects[idx]?.title });
  };

  // With a mouse, pointing at a project shows it after a short pause, so the panel doesn't
  // flicker while the cursor passes over the list. Click, tap and focus still pick at once.
  const hoverTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  const previewProject = (e: PointerEvent<HTMLButtonElement>, idx: number) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => pickProject(idx), 120);
  };
  const onProjectKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % filteredProjects.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + filteredProjects.length) % filteredProjects.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = filteredProjects.length - 1;
    if (next < 0) return;
    e.preventDefault();
    document.getElementById(`proj-tab-${next}`)?.focus();
  };

  // A soft light follows the pointer across the case study panel.
  const onPanelMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  const radarCategories = [
    {
      title: "Core Expertise",
      desc: "What I use every day on client apps.",
      skills: ["Flutter Framework", "Dart Language", "REST APIs", "Firebase Suite"]
    },
    {
      title: "Production Experience",
      desc: "What I use for servers, databases and hosting.",
      skills: ["Go (Golang)", "PostgreSQL DB", "Docker containers", "AWS Infrastructure"]
    },
    {
      title: "Currently Learning",
      desc: "What I'm exploring in my own projects.",
      skills: ["MCP Tools", "AI Agents", "RAG Pipeline Setup", "Next.js Framework"]
    }
  ];

  return (
    <div className="projects-page-wrapper">
      <PageIntro
        tag="Selected work"
        title={
          <>
            <SplitWords text="Case studies, from" /> <em><SplitWords text="problem to result." start={3} /></em>
          </>
        }
        lede="Apps I've worked on: the problem, what I built and what changed. Developers can open the technical details on each one."
      >
        <StatStrip
          stats={[
            { value: 5, suffix: "+", label: "Apps shipped" },
            { value: 100000, suffix: "+", label: "Users reached" },
            { value: 99.5, suffix: "%", decimals: 1, label: "Crash-free rate" },
            { value: 4.8, suffix: "★", decimals: 1, label: "Hudle on Google Play", stars: true },
          ]}
        />
      </PageIntro>

      {/* Filters and the case study explorer */}
      <section className="console-section">
        <div className="container">
          <div className="filter-chips reveal-on-scroll" role="group" aria-label="Filter case studies">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={activeFilter === f.key}
                onClick={() => {
                  setActiveFilter(f.key);
                  setSelectedProjIdx(0);
                  setActiveTab("spec");
                }}
                className={`filter-chip ${activeFilter === f.key ? "active" : ""}`}
              >
                {f.label}
                <span className="filter-count"><CountUp end={countFor(f.key)} duration={900} /></span>
              </button>
            ))}
          </div>

          <div className="workstation-grid reveal-on-scroll">
            {/* Project list */}
            <div className="workstation-sidebar">
              <div className="sidebar-projects-list" role="tablist" aria-label="Case studies" aria-orientation="vertical">
                {filteredProjects.map((p, idx) => {
                  const isActive = activeProject.title === p.title;
                  return (
                    <button
                      key={p.title}
                      id={`proj-tab-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="case-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => pickProject(idx)}
                      onFocus={() => pickProject(idx)}
                      onPointerEnter={(e) => previewProject(e, idx)}
                      onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                      onKeyDown={(e) => onProjectKey(e, idx)}
                      className={`proj-row ${isActive ? "active" : ""}`}
                      style={{ "--i": idx } as CSSProperties}
                    >
                      <span className="proj-num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="proj-txt">
                        <span className="proj-title">{p.title}</span>
                        <span className="proj-client">{p.client}</span>
                      </span>
                      <ChevronRight size={16} className="proj-chev" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Console Details Pane */}
            <div className="workstation-console" id="case-panel" role="tabpanel" onPointerMove={onPanelMove}>
              <span className="console-light" aria-hidden="true" />
              {/* Console Header */}
              <div className="console-header-bar">
                <div className="header-meta">
                  <span className="console-badge">Case study · {String(selectedProjIdx + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}</span>
                  <h2>{activeProject.title}</h2>
                  <p className="console-meta-sub">
                    <span>{activeProject.client}</span>
                    <span className="meta-divider">|</span>
                    <span>{activeProject.period}</span>
                  </p>
                </div>
                
                {/* Platform & Store Links */}
                <div className="console-actions-block">
                  <div className="console-platforms">
                    <Smartphone size={12} />
                    <span>
                      {"platformNote" in activeProject && activeProject.platformNote
                        ? activeProject.platformNote
                        : "storeNote" in activeProject && activeProject.storeNote
                        ? `Android & iOS · ${activeProject.storeNote}`
                        : "storeStats" in activeProject && activeProject.storeStats
                          ? `Android & iOS · ${activeProject.storeStats}`
                          : "Android & iOS, live on the app stores"}
                    </span>
                  </div>

                  {(activeProject.playStoreUrl || activeProject.appStoreUrl) && (
                    <div className="console-store-buttons">
                      {activeProject.playStoreUrl && (
                        <a
                          href={activeProject.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="store-link-btn playstore-btn"
                          onClick={() => logFirebaseEvent("click_store_link", { 
                            project: activeProject.title, 
                            store: "play_store", 
                            url: activeProject.playStoreUrl 
                          })}
                        >
                          <Play size={12} fill="currentColor" />
                          <span>Google Play</span>
                        </a>
                      )}

                      {activeProject.appStoreUrl && (
                        <a
                          href={activeProject.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="store-link-btn appstore-btn"
                          onClick={() => logFirebaseEvent("click_store_link", { 
                            project: activeProject.title, 
                            store: "app_store", 
                            url: activeProject.appStoreUrl 
                          })}
                        >
                          <ExternalLink size={12} />
                          <span>App Store</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Console Tabs */}
              <div className="console-tab-bar">
                <button
                  onClick={() => {
                    setActiveTab("spec");
                    logFirebaseEvent("select_console_tab", { project: activeProject.title, tab: "spec" });
                  }}
                  className={`console-tab-btn ${activeTab === "spec" ? "active" : ""}`}
                >
                  <Terminal size={14} />
                  <span>The story</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("architecture");
                    logFirebaseEvent("select_console_tab", { project: activeProject.title, tab: "architecture" });
                  }}
                  className={`console-tab-btn ${activeTab === "architecture" ? "active" : ""}`}
                >
                  <Cpu size={14} />
                  <span>For developers</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("impact");
                    logFirebaseEvent("select_console_tab", { project: activeProject.title, tab: "impact" });
                  }}
                  className={`console-tab-btn ${activeTab === "impact" ? "active" : ""}`}
                >
                  <Activity size={14} />
                  <span>Results</span>
                </button>
              </div>

              {/* Console Body Area */}
              <div className="console-body" key={`${activeProject.title}-${activeTab}`}>
                {activeTab === "spec" && (
                  <div className="console-tab-panel reveal-tab">
                    <p className="project-highlight-p">{activeProject.overview}</p>

                    <div className="spec-splits m-t-20">
                      <div className="spec-split-card challenge-alert">
                        <div className="split-header">
                          <Target size={14} />
                          <h4>THE PROBLEM</h4>
                        </div>
                        <p>{activeProject.problem}</p>
                      </div>

                      <div className="spec-split-card research-alert">
                        <div className="split-header">
                          <Compass size={14} />
                          <h4>WHAT I FOUND</h4>
                        </div>
                        <p>{activeProject.research}</p>
                      </div>
                    </div>

                    <div className="spec-split-card engineering-box m-t-20">
                      <div className="split-header">
                        <Server size={14} />
                        <h4>WHAT I BUILT</h4>
                      </div>
                      <p>{activeProject.engineering}</p>
                    </div>

                    {"quote" in activeProject && activeProject.quote?.author && (
                      <figure className="spec-split-card m-t-20">
                        <blockquote>“{activeProject.quote.text}”</blockquote>
                        <figcaption className="m-t-10">
                          {activeProject.quote.author}
                          {activeProject.quote.role && `, ${activeProject.quote.role}`}
                        </figcaption>
                      </figure>
                    )}

                    {"storeReviews" in activeProject && (activeProject.storeReviews?.length ?? 0) > 0 && (
                      <div className="m-t-20">
                        {activeProject.storeReviews!.map((review) => (
                          <figure key={review.author + review.date} className="spec-split-card store-review m-t-10">
                            <span className="store-review-label">Google Play review of the app</span>
                            <blockquote className="m-t-10">“{review.text}”</blockquote>
                            <figcaption className="m-t-10">
                              {review.author} · {review.date}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}

                    {"screenshots" in activeProject && (activeProject.screenshots?.length ?? 0) > 0 && (
                      <div className="project-shots m-t-30">
                        {activeProject.screenshots!.map((src) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img key={src} src={src} alt={`${activeProject.title} app screen`} loading="lazy" />
                        ))}
                      </div>
                    )}

                    {/* Mini visual mockup panel */}
                    <div className="mini-preview-panel m-t-30">
                      <span className="preview-lbl">ILLUSTRATION</span>
                      
                      {activeProject.title.includes("Right Hands") && (
                        <div className="project-mini-visual righthand-visual">
                          <div className="righthand-interface">
                            <div className="rh-phone-header">
                              <span className="rh-search-icon">🔍</span>
                              <span className="rh-search-placeholder">Find home services...</span>
                            </div>
                            <div className="righthand-services-grid">
                              <div className="service-item active">
                                <span className="service-icon">✨</span>
                                <span className="service-name">Cleaning</span>
                              </div>
                              <div className="service-item">
                                <span className="service-icon">🔧</span>
                                <span className="service-name">AC Repair</span>
                              </div>
                              <div className="service-item">
                                <span className="service-icon">🐜</span>
                                <span className="service-name">Pest Control</span>
                              </div>
                              <div className="service-item">
                                <span className="service-icon">📦</span>
                                <span className="service-name">Moving</span>
                              </div>
                            </div>
                            <div className="rh-checkout-flow">
                              <span className="rh-flow-step done">1. Service</span>
                              <span className="rh-flow-step done">2. Time</span>
                              <span className="rh-flow-step active">3. Pay</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeProject.title.includes("SOCTR") && (
                        <div className="project-mini-visual soctr-visual">
                          <div className="soctr-interface">
                            <div className="soctr-ticker-row">
                              <div className="ticker-left">
                                <span className="ticker-symbol">🟢 NIFTY 50</span>
                                <span className="ticker-price">₹24,320.15</span>
                              </div>
                              <span className="ticker-change">▲ +1.24%</span>
                            </div>
                            <div className="soctr-chart-mock">
                              <svg className="chart-sparkline" viewBox="0 0 100 30">
                                <defs>
                                  <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#c6f25e" stopOpacity="0.2"/>
                                    <stop offset="100%" stopColor="#c6f25e" stopOpacity="0"/>
                                  </linearGradient>
                                </defs>
                                <path className="chart-area" d="M0,25 Q15,10 30,20 T60,5 T80,15 T100,2 L100,30 L0,30 Z" fill="url(#chart-glow)" />
                                <path className="chart-line" d="M0,25 Q15,10 30,20 T60,5 T80,15 T100,2" />
                              </svg>
                              <div className="chart-cursor-dot"></div>
                            </div>
                            <div className="soctr-action-row">
                              <button className="soctr-btn buy">Buy Market</button>
                              <div className="qty-picker">Qty: 50</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeProject.title.includes("Hudle") && (
                        <div className="project-mini-visual hudle-visual">
                          <div className="hudle-phone-frame">
                            <div className="hudle-card-active">
                              <div className="hudle-active-header">
                                <span className="hudle-lbl">Active Slot</span>
                                <span className="hudle-status-pill">Confirmed</span>
                              </div>
                              <span className="hudle-title">🏸 Plaza Stadium - Court 3</span>
                              <span className="hudle-time">07:00 PM - 08:00 PM</span>
                            </div>
                            <div className="hudle-grid-slots-preview">
                              <span className="hudle-mini-slot booked">06:00 PM</span>
                              <span className="hudle-mini-slot selected">07:00 PM</span>
                              <span className="hudle-mini-slot available">08:00 PM</span>
                            </div>
                            <button className="hudle-action-btn">Proceed to Pay ₹800</button>
                          </div>
                        </div>
                      )}

                      {activeProject.title.includes("MilkMan") && (
                        <div className="project-mini-visual milkman-visual">
                          <div className="milkman-dashboard">
                            <div className="milkman-header-row">
                              <span className="milkman-title-row">🥛 Daily Milk Subscription</span>
                              <span className="milkman-badge">Active</span>
                            </div>
                            <div className="milkman-grid-calendar">
                              <div className="cal-day active">
                                <span className="cal-date">12</span>
                                <span className="cal-status text-emerald">✓</span>
                              </div>
                              <div className="cal-day active">
                                <span className="cal-date">13</span>
                                <span className="cal-status text-emerald">✓</span>
                              </div>
                              <div className="cal-day active paused">
                                <span className="cal-date">14</span>
                                <span className="cal-status text-orange">⏸</span>
                              </div>
                              <div className="cal-day active">
                                <span className="cal-date">15</span>
                                <span className="cal-status text-emerald">✓</span>
                              </div>
                              <div className="cal-day current">
                                <span className="cal-date">16</span>
                                <span className="cal-status">📅</span>
                              </div>
                            </div>
                            <div className="milkman-telemetry">
                              <div className="milkman-progress">
                                <div className="progress-bar-fill"></div>
                              </div>
                              <div className="telemetry-labels">
                                <span>99.5% SLA Delivery</span>
                                <span>12/16 Liters</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeProject.title.includes("goStops") && (
                        <div className="project-mini-visual gostops-visual">
                          <div className="gostops-interface">
                            <div className="gostops-booking-card">
                              <div className="gs-booking-details">
                                <span className="hostel-name">🏢 goStops Delhi NCR</span>
                                <span className="hostel-stars">★ 4.8 (Mixed Dorm, 6 Beds)</span>
                              </div>
                              <span className="price-lbl">₹499/N</span>
                            </div>
                            <div className="gostops-checkout">
                              <span className="chk-step done">Select</span>
                              <span className="chk-step done">Details</span>
                              <span className="chk-step active">Pay (UPI)</span>
                            </div>
                            <div className="gostops-security-badge">
                              <span className="gs-sec-shield">🛡️</span>
                              <span>UPI Secure Link Verified</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "architecture" && (
                  <div className="console-tab-panel reveal-tab">
                    <p className="project-highlight-p">
                      <strong>Codebase Structure:</strong> Shipped under rigorous Clean Architecture patterns, maintaining clear boundaries and testable components.
                    </p>
                    
                    <div className="dir-tree-box m-t-20">
                      <div className="dir-tree-header">
                        <Terminal size={12} />
                        <span>{("dirLabel" in activeProject && activeProject.dirLabel) || "FLUTTER FILE ARCHITECTURE"}</span>
                      </div>
                      <pre className="dir-tree-pre">
                        {activeProject.dirStructure}
                      </pre>
                    </div>

                    <div className="spec-split-card m-t-20">
                      <div className="split-header">
                        <Layers size={14} />
                        <h4>ARCHITECTURAL PATTERN DECISION</h4>
                      </div>
                      <p>{activeProject.architecture}</p>
                    </div>

                    <div className="spec-split-card m-t-20">
                      <div className="split-header">
                        <Zap size={14} />
                        <h4>KEY ARCHITECTURAL LESSONS</h4>
                      </div>
                      <p>{activeProject.lessons}</p>
                    </div>
                  </div>
                )}

                {activeTab === "impact" && (
                  <div className="console-tab-panel reveal-tab">
                    <p className="project-highlight-p">
                      What changed after launch.
                    </p>

                    <div className="impact-grid m-t-20">
                      {activeProject.outcomes.map((o, oIdx) => (
                        <div key={o} className="impact-badge-card" style={{ "--i": oIdx } as CSSProperties}>
                          <span className="impact-lbl">{("outcomeLabel" in activeProject && activeProject.outcomeLabel) || "After launch"}</span>
                          <ResultValue text={o} />
                        </div>
                      ))}
                    </div>

                    <div className="spec-split-card m-t-20">
                      <div className="split-header">
                        <Terminal size={14} />
                        <h4>TOOLS USED</h4>
                      </div>
                      <div className="tech-capsules-grid m-t-10">
                        {activeProject.tech.split(", ").map((t, tIdx) => (
                          <span key={tIdx} className="tech-badge-capsule">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Toolbox */}
      <section className="tech-radar-section">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">Toolbox</span>
              <h2 className="section-title">
                <SplitWords text="What I reach for," /> <em><SplitWords text="and what's next." start={4} /></em>
              </h2>
            </div>
            <p className="section-aside">The tools behind these case studies, for technical readers.</p>
          </div>

          <div className="radar-grid">
            {radarCategories.map((cat, idx) => (
              <div key={cat.title} className="radar-card reveal-on-scroll" style={{ transitionDelay: `${idx * 80}ms` }}>
                <span className="radar-num">0{idx + 1}</span>
                <h3>{cat.title}</h3>
                <p className="radar-desc">{cat.desc}</p>
                <div className="radar-skills-list">
                  {cat.skills.map((skill, sIdx) => (
                    <span key={skill} className="radar-tag" style={{ "--i": idx * 2 + sIdx } as CSSProperties}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title={
          <>
            <SplitWords text="Have an app like" /> <em><SplitWords text="one of these?" start={4} /></em>
          </>
        }
        lede="Tell me what you're building or what's going wrong. I reply within 24 hours with how I'd approach it."
      />

      <style jsx>{`
        .projects-page-wrapper {
          padding-bottom: 40px;
          position: relative;
          background: var(--bg-primary);
        }

        /* Filters */
        .console-section {
          padding: 72px 0 40px;
        }
        .filter-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
        }
        .filter-chip {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px 9px 16px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-secondary);
          font-size: 14px;
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .filter-chip:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
        }
        .filter-chip.active {
          color: var(--text-primary);
          border-color: var(--accent-line);
          background: rgba(var(--accent-rgb), 0.08);
        }
        .filter-count {
          font-family: var(--font-mono);
          font-size: 11px;
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: rgba(var(--fg-rgb), 0.06);
          color: var(--text-muted);
        }
        .filter-chip.active .filter-count {
          background: var(--accent);
          color: var(--accent-ink);
        }
        .filter-chip:focus-visible,
        .proj-row:focus-visible,
        .console-tab-btn:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }

        /* Explorer layout */
        .workstation-grid {
          display: grid;
          grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
          gap: 32px;
          align-items: start;
        }
        .workstation-sidebar {
          position: sticky;
          top: 96px;
        }
        .sidebar-projects-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--border-color);
        }
        .proj-row {
          position: relative;
          display: grid;
          grid-template-columns: 36px minmax(0, 1fr) 20px;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 20px 4px;
          text-align: left;
          background: none;
          border: none;
          border-bottom: 1px solid var(--border-color);
          color: inherit;
          cursor: pointer;
        }
        .proj-row::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: -1px;
          height: 2px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .proj-row.active::before {
          transform: scaleX(1);
        }
        .proj-num {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          transition: color 0.2s ease;
        }
        .proj-row.active .proj-num {
          color: var(--accent-text);
        }
        .proj-txt {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }
        .proj-title {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-secondary);
          transition: color 0.2s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .proj-row:hover .proj-title,
        .proj-row.active .proj-title {
          color: var(--text-primary);
        }
        .proj-row.active .proj-title {
          transform: translateX(6px);
        }
        .proj-client {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .proj-row :global(.proj-chev) {
          color: var(--text-muted);
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s ease, transform 0.3s ease, color 0.2s ease;
        }
        .proj-row:hover :global(.proj-chev),
        .proj-row.active :global(.proj-chev) {
          opacity: 1;
          transform: none;
        }
        .proj-row.active :global(.proj-chev) {
          color: var(--accent-text);
        }

        /* Case study panel */
        .workstation-console {
          --console-accent: var(--accent);
          --console-accent-rgb: var(--accent-rgb);
          position: relative;
          border: 1px solid var(--border-color);
          border-radius: 24px;
          background: var(--bg-secondary);
          overflow: hidden;
          isolation: isolate;
        }
        .console-light {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(420px circle at var(--mx, 80%) var(--my, 0%), rgba(var(--accent-rgb), 0.08), transparent 60%),
            radial-gradient(rgba(var(--fg-rgb), 0.06) 1px, transparent 1px) 0 0 / 22px 22px;
          -webkit-mask-image: linear-gradient(180deg, #000, transparent 420px);
          mask-image: linear-gradient(180deg, #000, transparent 420px);
        }
        .console-header-bar {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          padding: 36px 36px 28px;
        }
        .console-badge {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-text);
          margin-bottom: 12px;
        }
        .console-header-bar h2 {
          font-size: 36px;
          font-weight: 600;
          line-height: 1.05;
          letter-spacing: -0.04em;
          margin-bottom: 10px;
        }
        .console-meta-sub {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 14px;
          color: var(--text-secondary);
        }
        .meta-divider {
          color: var(--border-hover);
        }
        .console-actions-block {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
          flex-shrink: 0;
        }
        .console-platforms {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 12px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-secondary);
          max-width: 280px;
        }
        .console-store-buttons {
          display: flex;
          gap: 8px;
        }
        .store-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          font-size: 13px;
          color: var(--text-primary);
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .store-link-btn:hover {
          border-color: var(--accent-line);
          background: rgba(var(--accent-rgb), 0.08);
        }

        /* Tabs */
        .console-tab-bar {
          display: flex;
          gap: 4px;
          padding: 0 28px;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          overflow-x: auto;
        }
        .console-tab-btn {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 16px 12px;
          background: none;
          border: none;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
          cursor: pointer;
          white-space: nowrap;
          transition: color 0.2s ease;
        }
        .console-tab-btn:hover,
        .console-tab-btn.active {
          color: var(--text-primary);
        }
        .console-tab-btn::after {
          content: "";
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: -1px;
          height: 2px;
          background: var(--accent);
          transform: scaleX(0);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .console-tab-btn.active::after {
          transform: scaleX(1);
        }

        /* Panel body */
        .console-body {
          padding: 32px 36px 40px;
          animation: panelIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes panelIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        .project-highlight-p {
          font-size: 18px;
          line-height: 1.6;
          color: var(--text-primary);
          max-width: 720px;
        }
        .spec-splits {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .spec-split-card {
          padding: 24px;
          border-radius: 16px;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          transition: border-color 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .spec-split-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-2px);
        }
        .split-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: var(--accent-text);
        }
        .split-header h4 {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-secondary);
        }
        .spec-split-card p {
          font-size: 15px;
          line-height: 1.7;
          color: var(--text-secondary);
        }
        .spec-split-card blockquote {
          margin: 0;
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 20px;
          line-height: 1.5;
          color: var(--text-primary);
        }
        .spec-split-card figcaption {
          font-size: 13px;
          color: var(--text-muted);
        }
        .store-review-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .project-shots {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 12px;
        }
        .project-shots img {
          width: 100%;
          border-radius: 14px;
          border: 1px solid var(--border-color);
        }
        .mini-preview-panel {
          border-top: 1px dashed var(--border-color);
          padding-top: 28px;
        }
        .preview-lbl {
          display: block;
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 14px;
        }
        .project-mini-visual {
          width: 100%;
          height: 240px;
          border-radius: 16px;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          overflow: hidden;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Developer tab */
        .dir-tree-box {
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          border-radius: 16px;
          overflow: hidden;
        }
        .dir-tree-header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          border-bottom: 1px solid var(--border-color);
          color: var(--accent-text);
        }
        .dir-tree-header span {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }
        .dir-tree-pre {
          padding: 20px;
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
          overflow-x: auto;
        }

        /* Results tab */
        .impact-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .impact-badge-card {
          position: relative;
          padding: 22px 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          border-radius: 16px;
          overflow: hidden;
          animation: impact-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: calc(var(--i) * 110ms);
        }
        .impact-badge-card::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          height: 2px;
          width: 100%;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          animation: impact-line 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: calc(var(--i) * 110ms + 200ms);
        }
        .impact-lbl {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }
        .tech-capsules-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .tech-badge-capsule {
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
        }
        .reveal-tab {
          animation: none;
        }

        /* Toolbox */
        .tech-radar-section {
          padding: 112px 0 40px;
        }
        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }
        .section-head .section-title {
          max-width: 640px;
          margin-bottom: 0;
        }
        .section-aside {
          max-width: 340px;
          font-size: 15px;
          color: var(--text-secondary);
        }
        .radar-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .radar-card {
          padding: 32px 28px;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          background: var(--bg-secondary);
          transition: border-color 0.25s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .radar-card:hover {
          border-color: var(--accent-line);
          transform: translateY(-4px);
        }
        .radar-num {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent-text);
        }
        .radar-card h3 {
          font-size: 24px;
          font-weight: 600;
          letter-spacing: -0.03em;
          margin: 16px 0 8px;
        }
        .radar-desc {
          font-size: 15px;
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
        .radar-skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .radar-tag {
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .radar-card:hover .radar-tag {
          color: var(--text-primary);
        }

        /* Motion: rows, results and tool tags come in one after another */
        .workstation-grid.in-view .proj-row {
          animation: row-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: calc(var(--i) * 60ms);
        }
        .radar-tag {
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, color 0.2s ease;
          transition-delay: calc(var(--i) * 50ms + 250ms);
        }
        .radar-card.in-view .radar-tag {
          opacity: 1;
          transform: none;
        }
        .radar-card:hover .radar-tag {
          transition-delay: 0s;
        }
        @keyframes row-in {
          from {
            opacity: 0;
            transform: translateX(-14px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes impact-in {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes impact-line {
          to {
            transform: scaleX(0.35);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .console-body,
          .impact-badge-card,
          .impact-badge-card::after,
          .workstation-grid.in-view .proj-row {
            animation: none;
          }
          .radar-tag {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .proj-row.active .proj-title,
          .spec-split-card:hover,
          .radar-card:hover {
            transform: none;
          }
        }

        /* Illustrations */
        .hudle-visual {
          background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.05) 0%, rgba(0, 0, 0, 0) 100%);
        }
        .hudle-phone-frame {
          width: 85%;
          height: 90%;
          border: 1px solid rgba(var(--accent-rgb), 0.2);
          border-radius: 12px;
          background: var(--bg-tertiary);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          justify-content: space-between;
        }
        .hudle-card-active {
          background: rgba(var(--accent-rgb), 0.05);
          border: 1px solid rgba(var(--accent-rgb), 0.15);
          border-radius: 8px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .hudle-active-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .hudle-status-pill {
          font-size: 7px;
          background: rgba(var(--accent-rgb), 0.2);
          color: var(--accent-text);
          padding: 2px 6px;
          border-radius: 20px;
          font-weight: 700;
          text-transform: uppercase;
        }
        .hudle-lbl {
          font-size: 8px;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 700;
        }
        .hudle-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .hudle-time {
          font-size: 11px;
          color: var(--accent-text);
        }
        .hudle-grid-slots-preview {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .hudle-mini-slot {
          font-size: 9px;
          text-align: center;
          padding: 6px;
          border-radius: 6px;
          border: 1px solid var(--border-color);
        }
        .hudle-mini-slot.booked {
          background: rgba(var(--fg-rgb), 0.02);
          color: var(--text-muted);
          text-decoration: line-through;
        }
        .hudle-mini-slot.selected {
          background: rgba(var(--accent-rgb), 0.15);
          border-color: var(--accent);
          color: var(--text-primary);
          font-weight: 600;
        }
        .hudle-mini-slot.available {
          background: rgba(var(--fg-rgb), 0.05);
          color: var(--text-secondary);
        }
        .hudle-action-btn {
          width: 100%;
          background: var(--accent);
          color: var(--accent-ink);
          border: none;
          font-family: var(--font-headings);
          font-size: 11px;
          font-weight: 700;
          padding: 8px;
          border-radius: 6px;
          cursor: pointer;
        }

        /* Milkman Visual */
        .milkman-visual {
          background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.05) 0%, rgba(0, 0, 0, 0) 100%);
        }
        .milkman-dashboard {
          width: 85%;
          height: 90%;
          border: 1px solid rgba(var(--accent-rgb), 0.2);
          border-radius: 12px;
          background: var(--bg-tertiary);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          justify-content: space-between;
        }
        .milkman-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .milkman-badge {
          font-size: 7px;
          background: rgba(var(--accent-rgb), 0.2);
          color: var(--accent-text);
          padding: 2px 6px;
          border-radius: 20px;
          font-weight: 700;
          text-transform: uppercase;
        }
        .milkman-title-row {
          font-size: 10px;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .milkman-grid-calendar {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 6px;
        }
        .cal-day {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          font-size: 9px;
          padding: 6px;
          border-radius: 6px;
          background: rgba(var(--fg-rgb), 0.02);
          border: 1px solid var(--border-color);
        }
        .cal-day.active {
          background: rgba(var(--accent-rgb), 0.05);
          border-color: rgba(var(--accent-rgb), 0.2);
        }
        .cal-day.active.paused {
          border-color: rgba(249, 115, 22, 0.3);
          background: rgba(249, 115, 22, 0.05);
        }
        .cal-day.current {
          background: var(--accent-blue);
          border-color: var(--accent-blue-border);
        }
        .cal-date {
          font-weight: 600;
          color: var(--text-primary);
        }
        .cal-status {
          font-size: 8px;
        }
        .milkman-telemetry {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .milkman-progress {
          width: 100%;
          height: 6px;
          background: rgba(var(--fg-rgb), 0.05);
          border-radius: 3px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          width: 75%;
          background: var(--accent);
        }
        .telemetry-labels {
          display: flex;
          justify-content: space-between;
          font-size: 8px;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
        }

        /* goStops Visual */
        .gostops-visual {
          background: linear-gradient(135deg, rgba(239, 68, 68, 0.05) 0%, rgba(0, 0, 0, 0) 100%);
        }
        .gostops-interface {
          width: 85%;
          height: 90%;
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 12px;
          background: var(--bg-tertiary);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          justify-content: space-between;
        }
        .gostops-booking-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(var(--fg-rgb), 0.02);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 10px 12px;
        }
        .gs-booking-details {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .hostel-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .hostel-stars {
          font-size: 8px;
          color: var(--text-muted);
        }
        .price-lbl {
          font-size: 11px;
          font-weight: 700;
          color: #ef4444;
        }
        .gostops-checkout {
          display: flex;
          gap: 8px;
        }
        .chk-step {
          flex: 1;
          font-size: 9px;
          text-align: center;
          padding: 6px;
          border-radius: 6px;
          border: 1px solid var(--border-color);
        }
        .chk-step.done {
          background: rgba(var(--accent-rgb), 0.05);
          border-color: rgba(var(--accent-rgb), 0.2);
          color: var(--accent-text);
        }
        .chk-step.active {
          background: rgba(239, 68, 68, 0.08);
          border-color: rgba(239, 68, 68, 0.3);
          color: #ef4444;
          font-weight: 600;
        }
        .gostops-security-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 9px;
          color: var(--accent-text);
          background: rgba(var(--accent-rgb), 0.04);
          border: 1px solid rgba(var(--accent-rgb), 0.15);
          padding: 6px;
          border-radius: 6px;
          justify-content: center;
        }
        .gs-sec-shield {
          font-size: 10px;
        }

        /* RightHand Visual */
        .righthand-visual {
          background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.05) 0%, rgba(0, 0, 0, 0) 100%);
        }
        .righthand-interface {
          width: 85%;
          height: 90%;
          border: 1px solid rgba(var(--accent-rgb), 0.2);
          border-radius: 12px;
          background: var(--bg-tertiary);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          justify-content: space-between;
        }
        .rh-phone-header {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(var(--fg-rgb), 0.03);
          border: 1px solid var(--border-color);
          padding: 6px 10px;
          border-radius: 8px;
        }
        .rh-search-icon {
          font-size: 10px;
        }
        .rh-search-placeholder {
          font-size: 10px;
          color: var(--text-muted);
        }
        .righthand-services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .service-item {
          font-size: 9px;
          padding: 8px;
          border-radius: 8px;
          background: rgba(var(--fg-rgb), 0.02);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          color: var(--text-secondary);
        }
        .service-item.active {
          background: rgba(var(--accent-rgb), 0.1);
          border-color: rgba(var(--accent-rgb), 0.3);
          color: var(--text-primary);
          font-weight: 600;
        }
        .service-icon {
          font-size: 14px;
        }
        .rh-checkout-flow {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 8px;
        }
        .rh-flow-step {
          font-size: 8px;
          color: var(--text-muted);
        }
        .rh-flow-step.done {
          color: var(--accent-text);
        }
        .rh-flow-step.active {
          color: var(--text-primary);
          font-weight: 700;
        }

        /* SOCTR Visual */
        .soctr-visual {
          background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.05) 0%, rgba(0, 0, 0, 0) 100%);
        }
        .soctr-interface {
          width: 85%;
          height: 90%;
          border: 1px solid rgba(var(--accent-rgb), 0.2);
          border-radius: 12px;
          background: var(--bg-tertiary);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          justify-content: space-between;
        }
        .soctr-ticker-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .ticker-left {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ticker-symbol {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .ticker-price {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .ticker-change {
          font-size: 9px;
          color: var(--accent-text);
          font-weight: 700;
        }
        .soctr-chart-mock {
          height: 60px;
          border-bottom: 1px dashed rgba(var(--fg-rgb), 0.05);
          position: relative;
          display: flex;
          align-items: flex-end;
          padding: 0 4px;
        }
        .chart-sparkline {
          width: 100%;
          height: 100%;
        }
        .chart-line {
          stroke: var(--accent);
          stroke-width: 1.5;
          fill: none;
        }
        .chart-cursor-dot {
          position: absolute;
          width: 6px;
          height: 6px;
          background: var(--accent);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent);
          top: 10px;
          right: 38px;
        }
        .soctr-action-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .soctr-btn {
          flex: 1;
          background: var(--accent);
          border: none;
          color: var(--accent-ink);
          font-family: var(--font-headings);
          font-size: 10px;
          font-weight: 700;
          padding: 6px;
          border-radius: 6px;
          cursor: pointer;
        }
        .qty-picker {
          font-size: 10px;
          color: var(--text-secondary);
          background: rgba(var(--fg-rgb), 0.02);
          border: 1px solid var(--border-color);
          padding: 4px 8px;
          border-radius: 4px;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .workstation-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .workstation-sidebar {
            position: static;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
          }
          .sidebar-projects-list {
            flex-direction: row;
            gap: 10px;
            border-top: none;
            padding-bottom: 6px;
          }
          .proj-row {
            width: 240px;
            flex-shrink: 0;
            padding: 16px;
            border: 1px solid var(--border-color);
            border-radius: 16px;
          }
          .proj-row::before {
            left: 16px;
            right: 16px;
            top: auto;
            bottom: -1px;
          }
          .proj-row.active {
            border-color: var(--accent-line);
          }
          .proj-row.active .proj-title {
            transform: none;
          }
          .radar-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (max-width: 768px) {
          .console-section {
            padding-top: 48px;
          }
          .spec-splits,
          .impact-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .console-header-bar {
            flex-direction: column;
            gap: 16px;
            padding: 24px 20px 20px;
          }
          .console-header-bar h2 {
            font-size: 28px;
          }
          .console-actions-block {
            align-items: flex-start;
          }
          .console-tab-bar {
            padding: 0 12px;
          }
          .console-body {
            padding: 24px 20px 28px;
          }
          .project-highlight-p {
            font-size: 16px;
          }
          .tech-radar-section {
            padding-top: 80px;
          }
        }
      `}</style>
    </div>
  );
}
