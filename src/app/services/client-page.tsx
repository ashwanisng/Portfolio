"use client";

import availability from "../../config/availability.json";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { logFirebaseEvent } from "../../lib/firebase";
import PageIntro from "../../components/PageIntro";
import StatStrip, { type Stat } from "../../components/StatStrip";
import ClosingCta from "../../components/ClosingCta";
import SplitWords from "../../components/SplitWords";

// Small line icons drawn here, one per service, in the order the services are listed.
const SERVICE_ICONS: ReactNode[] = [
  // AI features: a spark
  <path key="ai" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />,
  // Check-up: a pulse line
  <path key="fix" d="M3 12h4l2-5 4 10 2-5h6" />,
  // Payments: a card
  <g key="pay">
    <rect x="3" y="6" width="18" height="12" rx="2.5" />
    <path d="M3 10h18M7 14.5h4" />
  </g>,
  // Live data: a rising chart
  <path key="live" d="M4 18l5-6 4 3 7-9M15 6h5v5" />,
  // Upgrade: two arrows going round
  <path key="up" d="M20 11a8 8 0 0 0-14.3-4.6L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.6L20 16M20 20v-4h-4" />,
  // New app: a phone
  <g key="new">
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M11 18.5h2" />
  </g>,
  // Part-time: two people
  <g key="team">
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" />
    <circle cx="17" cy="9.5" r="2.4" />
    <path d="M16 14.6c2.4-.2 4 1.1 4.6 3.9" />
  </g>
];

// Icons for the four things users notice, in order.
const IMPROVE_ICONS: ReactNode[] = [
  // Opens faster: a bolt
  <path key="open" d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8z" />,
  // Loads faster: a cloud with an arrow down
  <path key="load" d="M7 17.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8M12 11v9M9 17l3 3 3-3" />,
  // Scrolls smoothly: a wave
  <path key="scroll" d="M2.5 12c2.5-4 4.5-4 7 0s4.5 4 7 0 4.5-4 5 0" />,
  // Crashes less: a shield with a tick
  <path key="crash" d="M12 2.8 4.5 5.8v5.4c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10V5.8L12 2.8zM8.8 12l2.2 2.2 4.4-4.6" />
];

export default function ClientServicesPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // On phones the services are a row you swipe; keep the picked one in view
  useEffect(() => {
    const rail = railRef.current;
    const row = tabRefs.current[activeIdx];
    if (!rail || !row || rail.scrollWidth <= rail.clientWidth) return;
    // The rail is positioned, so offsetLeft is measured from its own left edge
    const left = row.offsetLeft - 16;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: Math.max(left, 0), behavior: smooth ? "smooth" : "auto" });
  }, [activeIdx]);

  const checkupPrice = availability.checkupPriceIndia
    ? `${availability.checkupPriceIntl} (${availability.checkupPriceIndia} in India)`
    : availability.checkupPriceIntl;

  const serviceOfferings = [
    {
      title: "AI features in your app",
      timeline: "Agreed after a free call",
      price: "Fixed price",
      bestFor: "Apps that want AI features their users will actually use",
      outcome: "Useful AI in your app, like drafted replies, summaries and scores, that keeps working when an AI service is slow or down.",
      proof: "Built ClosePitch's AI follow-up drafts, call feedback and lead scores in Go with Claude and Gemini, and flutter_doctor_ai, which gets fix suggestions from Groq, Gemini, OpenAI or Anthropic.",
      deliverables: [
        "A short plan of where AI would help your users, and where it wouldn't",
        "AI features like drafted messages, summaries or scores, built into your Flutter app",
        "AI calls made from your server, so your keys never ship inside the app",
        "Each AI answer checked before the app shows it",
        "A backup AI model that takes over if the main one fails",
        "Testing on real iPhone and Android phones"
      ],
      colorTheme: "theme-purple"
    },
    {
      title: "App check-up & crash fixes",
      timeline: "Usually within a week",
      price: checkupPrice ? `Fixed price, from ${checkupPrice}` : "Fixed price",
      bestFor: "Apps that crash, freeze, run slowly or get bad reviews",
      outcome: "Find out in plain words what's wrong with your app, and get the most important problems fixed first.",
      proof: "Fixed checkout failures in the Right Hands app and kept SOCTR's live stock charts smooth while prices stream in.",
      deliverables: [
        "A full check of your app on iPhone and Android",
        "A short written report, in plain words, of what's wrong and why",
        "A call to walk you through what I found",
        "A fixed price for each fix, so you choose what to do next",
        "Fixes for the most urgent crashes and bugs"
      ],
      colorTheme: "theme-green"
    },
    {
      title: "Payments & checkout",
      timeline: "1 – 3 weeks",
      price: "Fixed price",
      bestFor: "Apps that need to take payments, or lose orders at checkout",
      outcome: "Customers can pay smoothly, and a failed or interrupted payment doesn't lose you the order.",
      proof: "Rebuilt the Right Hands checkout in Qatar with Stripe and MyFatoorah.",
      deliverables: [
        "Stripe, MyFatoorah or your payment provider set up in the app",
        "Bank security checks (3-D Secure) handled smoothly",
        "Clear messages and an easy retry when a payment fails",
        "Orders kept safe if a customer switches apps mid-payment",
        "Testing on real iPhone and Android phones"
      ],
      colorTheme: "theme-blue"
    },
    {
      title: "Live data & trading screens",
      timeline: "1 – 3 weeks",
      price: "Fixed price or monthly retainer",
      bestFor: "Trading, finance and live-tracking apps",
      outcome: "Live prices, charts and order screens that stay fast and smooth, even when the numbers change many times a second.",
      proof: "Built smooth live stock charts for the SOCTR investing app.",
      deliverables: [
        "Live price and order updates in the app",
        "Charts that update without freezing the screen",
        "Order, watchlist and portfolio screens",
        "Speed checks on real phones before release"
      ],
      colorTheme: "theme-purple"
    },
    {
      title: "Upgrade an older app",
      timeline: "2 – 6 weeks",
      price: "Fixed price",
      bestFor: "Apps that are slow, unstable or hard to change",
      outcome: "A faster, more stable app that any developer can keep building on.",
      proof: "Restructured the Hudle partner app's code and made its server calls 40% faster.",
      deliverables: [
        "Outdated libraries and Flutter versions brought up to date",
        "Slow screens and long loading times fixed",
        "Code tidied up so new features are quicker to add",
        "Crash reporting, so you hear about problems before users complain",
        "Automatic test builds for every change"
      ],
      colorTheme: "theme-red"
    },
    {
      title: "New app from scratch",
      timeline: "6 – 10 weeks",
      price: "Fixed price",
      bestFor: "Founders and businesses launching a new app",
      outcome: "A polished iPhone and Android app you can show to investors and your first customers.",
      proof: "Shipped the Right Hands home services app in Qatar with payments, maps and live alerts.",
      deliverables: [
        "One app for both iPhone and Android, built in Flutter",
        "Sign-up, login and user profiles",
        "Payments, maps and search where you need them",
        "A backend for your app's data, if you don't have one",
        "Publishing to the App Store and Google Play"
      ],
      colorTheme: "theme-emerald"
    },
    {
      title: "Part-time Flutter developer",
      timeline: "Monthly retainer",
      price: "Monthly retainer",
      bestFor: "Teams that need a senior app developer without a full-time hire",
      outcome: "Get features and fixes shipped every week, with senior oversight, without hiring full-time.",
      proof: "Worked inside product teams at HDFC Securities, Hudle and Mr. Milkman.",
      deliverables: [
        "Work planned around your roadmap and deadlines",
        "New features, bug fixes and store releases",
        "Reviews of other developers' code",
        "A short progress video every week",
        "Day-to-day chat in your Slack, Discord or WhatsApp"
      ],
      colorTheme: "theme-blue"
    }
  ];

  const activeService = serviceOfferings[activeIdx] || serviceOfferings[0];

  const faqData = [
    {
      q: "I'm not technical. Can you still help?",
      a: "Yes. I explain what I find and what I'm doing in plain words, and tell you what each choice means for your users and your budget. You never need to read code."
    },
    {
      q: "Can you work on an app someone else built?",
      a: "Yes. I often start by checking an existing app, then fix what's broken and tidy up the code without breaking what already works for your users."
    },
    {
      q: "How fast will the work be done?",
      a: "We agree a deadline before I start, and I finish within it, as quickly as the work allows."
    },
    {
      q: "Can you work with my existing developers or designer?",
      a: "Yes. I work alongside backend developers and designers, turning their designs into the app and connecting it to your existing servers."
    },
    {
      q: "Do you work with companies and agencies?",
      a: "Yes. I've worked inside product teams at HDFC Securities, Hudle and Mr. Milkman, and with clients through the Squareboat product studio. I can join your planning, code reviews and release process."
    },
    {
      q: "Do you sign NDAs?",
      a: "Yes. We can sign an NDA before you share your designs, app or code."
    },
    {
      q: "How will we stay in touch?",
      a: "Slack, Discord or WhatsApp for quick questions, a short video every week showing progress, and a shared board so you can always see what's done and what's next."
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
    logFirebaseEvent("toggle_faq", { index: idx, question: faqData[idx].q });
  };

  const handleServiceSelect = (idx: number) => {
    setActiveIdx(idx);
    logFirebaseEvent("view_service_detail", {
      service: serviceOfferings[idx].title
    });
  };

  // Pointing at a service with a mouse shows it after a short pause, so sweeping across the
  // list on the way somewhere else doesn't flick the panel. Taps and keys pick at once.
  const previewService = (e: PointerEvent<HTMLButtonElement>, idx: number) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActiveIdx(idx), 120);
  };
  const cancelPreview = () => window.clearTimeout(hoverTimer.current);

  const onServiceKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = serviceOfferings.length - 1;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    window.clearTimeout(hoverTimer.current);
    handleServiceSelect(next);
    tabRefs.current[next]?.focus();
  };

  // A soft light follows the pointer across the details panel
  const onPanelMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = panelRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const steps = [
    { title: "Free call", desc: "We talk about your app, your goals, your deadline and your budget." },
    { title: "Fixed plan", desc: "You get a written plan with milestones and a fixed price." },
    { title: "Building", desc: "I do the work and send you a short video and a test version every week." },
    { title: "Testing", desc: "I test on real iPhones and Android phones and fix what I find." },
    { title: "Launch", desc: "I publish to the App Store and Google Play for you." },
    { title: "Support", desc: "I watch for crashes after launch and fix anything urgent." }
  ];

  const improvements = [
    { title: "Opens faster", desc: "Lighter images and less work at launch, so the app opens quickly." },
    { title: "Loads faster", desc: "Data is saved on the phone and sent in smaller pieces, so screens load quickly even on weak internet." },
    { title: "Scrolls smoothly", desc: "Screens are reworked so scrolling and animations don't stutter or freeze." },
    { title: "Crashes less", desc: "Crash reports are set up and the causes fixed, so fewer users see the app close on them." }
  ];

  const plans = [
    {
      title: "One-off job",
      desc: "A check-up, a fix, payments, or a new feature.",
      specs: [
        ["Price", checkupPrice ? `Fixed, from ${checkupPrice}` : "Fixed, agreed up front"],
        ["Timeline", "Agreed before I start"],
        ["Best for", "A clear problem to solve"]
      ]
    },
    {
      title: "Part-time developer",
      desc: "Steady progress on an app that keeps growing.",
      specs: [
        ["Deadlines", "Agreed with you up front"],
        ["Price", "Monthly retainer"],
        ["Best for", "Teams shipping every week"]
      ]
    },
    {
      title: "New app",
      desc: "From idea to the App Store and Google Play.",
      specs: [
        ["Timeline", "6 – 10 weeks"],
        ["Price", "Fixed, agreed up front"],
        ["Best for", "Founders launching something new"]
      ]
    }
  ];

  const slug = (text: string) => encodeURIComponent(text.toLowerCase().replace(/ /g, "-"));

  const bookingHref = availability.bookingUrl || "/contact";
  const bookingLabel = availability.bookingUrl ? "Book a free call" : "Tell me about your app";

  // The lowest fixed price, read from the same setting the price lines use
  const priceParts = (availability.checkupPriceIntl || "").match(/^(\D*)([\d,]+)/);
  const stats: Stat[] = [
    { value: serviceOfferings.length, label: "Ways I can help" },
    ...(priceParts ? [{ value: Number(priceParts[2].replace(/,/g, "")), prefix: priceParts[1], label: "Fixed prices from" }] : []),
    { value: 24, suffix: "h", label: "Reply time" },
    { value: steps.length, label: "Steps, call to launch" }
  ];

  return (
    <div className="services-page">
      <PageIntro
        tag="Services"
        title={
          <>
            <SplitWords text="Help for your app," /> <em><SplitWords text="from fixes to AI." start={4} /></em>
          </>
        }
        lede="I fix, improve and build iPhone and Android apps in Flutter, and add AI features your users will actually use. Every job has a fixed price, agreed before I start."
        actions={
          <>
            <a
              href={bookingHref}
              target={availability.bookingUrl ? "_blank" : undefined}
              rel={availability.bookingUrl ? "noopener noreferrer" : undefined}
              className="btn btn-primary"
              onClick={() => logFirebaseEvent("click_services_intro_cta", {})}
            >
              {bookingLabel}
              <ArrowRight size={16} />
            </a>
            <Link href="/projects" className="btn btn-outline">
              See my work
            </Link>
          </>
        }
      >
        <StatStrip stats={stats} />
      </PageIntro>

      {/* Services: a list beside one details panel */}
      <section className="block svc-block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">What I can do</span>
              <h2 className="section-title">
                <SplitWords text="Seven ways" /> <em><SplitWords text="I can help." start={2} /></em>
              </h2>
            </div>
            <p className="section-aside">
              Point at a service to see what it includes, what it costs and where I&apos;ve done it before.
            </p>
          </div>

          <div className="svc-board">
            <div ref={railRef} className="svc-rail" role="tablist" aria-label="Services" aria-orientation="vertical">
              {serviceOfferings.map((service, idx) => {
                const on = activeIdx === idx;
                return (
                  <button
                    key={service.title}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`svc-tab-${idx}`}
                    aria-selected={on}
                    aria-controls="service-panel"
                    tabIndex={on ? 0 : -1}
                    className={`svc-row ${on ? "on" : ""}`}
                    onClick={() => {
                      window.clearTimeout(hoverTimer.current);
                      handleServiceSelect(idx);
                    }}
                    onPointerEnter={(e) => previewService(e, idx)}
                    onPointerLeave={cancelPreview}
                    onKeyDown={(e) => onServiceKey(e, idx)}
                  >
                    <span className="svc-row-num">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="svc-row-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        {SERVICE_ICONS[idx % SERVICE_ICONS.length]}
                      </svg>
                    </span>
                    <span className="svc-row-text">
                      <span className="svc-row-title">{service.title}</span>
                      <span className="svc-row-meta">{service.timeline}</span>
                    </span>
                    <span className="svc-row-chev" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="14" height="14">
                        <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              ref={panelRef}
              id="service-panel"
              role="tabpanel"
              aria-labelledby={`svc-tab-${activeIdx}`}
              className="svc-console"
              onPointerMove={onPanelMove}
            >
              <span className="svc-light" aria-hidden="true" />
              <div key={activeIdx} className="svc-console-body">
                <div className="svc-console-top">
                  <span className="svc-badge">
                    Service · {String(activeIdx + 1).padStart(2, "0")} / {String(serviceOfferings.length).padStart(2, "0")}
                  </span>
                  <span className="svc-console-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {SERVICE_ICONS[activeIdx % SERVICE_ICONS.length]}
                    </svg>
                  </span>
                </div>

                <h3 className="svc-console-title">{activeService.title}</h3>
                <p className="svc-outcome">{activeService.outcome}</p>

                <dl className="svc-facts">
                  <div>
                    <dt>Timeline</dt>
                    <dd>{activeService.timeline}</dd>
                  </div>
                  <div>
                    <dt>Price</dt>
                    <dd>{activeService.price}</dd>
                  </div>
                  <div>
                    <dt>Best for</dt>
                    <dd>{activeService.bestFor}</dd>
                  </div>
                </dl>

                <div className="svc-cols">
                  <div>
                    <span className="svc-label">Includes</span>
                    <ul className="svc-checklist">
                      {activeService.deliverables.map((item, dIdx) => (
                        <li key={item} style={{ "--i": dIdx } as CSSProperties}>
                          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {activeService.proof && (
                    <div className="svc-proof">
                      <span className="svc-label">Done before</span>
                      <p>{activeService.proof}</p>
                    </div>
                  )}
                </div>

                <div className="svc-console-foot">
                  <Link
                    href={`/contact?service=${slug(activeService.title)}`}
                    className="btn btn-primary btn-sm"
                    onClick={() => logFirebaseEvent("click_service_contact", { service: activeService.title })}
                  >
                    Tell me about your app
                    <ArrowRight size={14} />
                  </Link>
                  <span className="svc-dots" aria-hidden="true">
                    {serviceOfferings.map((s, i) => (
                      <span key={s.title} className={i === activeIdx ? "on" : ""} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How a project runs */}
      <section className="block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">How it works</span>
              <h2 className="section-title">
                <SplitWords text="From first message" /> <em><SplitWords text="to finished app." start={3} /></em>
              </h2>
            </div>
            <p className="section-aside">Clear steps, so you always know what&apos;s happening and what comes next.</p>
          </div>

          <div className="steps-wrap reveal-on-scroll">
            <span className="steps-line" aria-hidden="true" />
            <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title} className="step" style={{ "--i": i } as CSSProperties}>
                <span className="step-dot" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </section>

      {/* What users notice */}
      <section className="block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">What I improve</span>
              <h2 className="section-title">
                <SplitWords text="Things your users" /> <em><SplitWords text="will notice." start={3} /></em>
              </h2>
            </div>
            <p className="section-aside">A faster, steadier app keeps more of your users and makes more of them pay.</p>
          </div>

          <div className="improve-grid">
            {improvements.map((item, i) => (
              <div key={item.title} className="improve-card reveal-on-scroll" style={{ "--i": i } as CSSProperties}>
                <span className="improve-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {IMPROVE_ICONS[i]}
                  </svg>
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to work together */}
      <section className="block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">Ways to work together</span>
              <h2 className="section-title">
                <SplitWords text="Pick what" /> <em><SplitWords text="fits you." start={2} /></em>
              </h2>
            </div>
            <p className="section-aside">Start small with a one-off job, or keep me on your team every month.</p>
          </div>

          <div className="plans-grid">
            {plans.map((plan, i) => (
              <div key={plan.title} className="plan-card reveal-on-scroll" style={{ "--i": i } as CSSProperties}>
                <span className="plan-num">Option {String(i + 1).padStart(2, "0")}</span>
                <h3>{plan.title}</h3>
                <p className="plan-desc">{plan.desc}</p>
                <dl className="plan-specs">
                  {plan.specs.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={`/contact?service=${slug(plan.title)}`}
                  className="plan-link"
                  onClick={() => logFirebaseEvent("click_plan_contact", { plan: plan.title })}
                >
                  Ask about this
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="block">
        <div className="container faq-layout">
          <div className="faq-head reveal-on-scroll">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title">
              <SplitWords text="Common questions," /> <em><SplitWords text="straight answers." start={2} /></em>
            </h2>
            <p className="section-aside">What business owners and teams usually ask me first.</p>
          </div>

          <div className="faq-list">
            {faqData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${idx}`}
                      onClick={() => toggleFaq(idx)}
                      className="faq-q"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown size={18} className="faq-chev" aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`faq-a-${idx}`} role="region" aria-labelledby={`faq-q-${idx}`} className="faq-a">
                    <div className="faq-a-inner" aria-hidden={!isOpen}>
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current status */}
      <section className="block status-block">
        <div className="container">
          <div className="availability-panel reveal-on-scroll">
            <span className="av-live">
              <span className="av-dot" aria-hidden="true" />
              Current status
            </span>
            <dl className="av-grid">
              <div>
                <dt>Availability</dt>
                <dd>{availability.text}</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>{availability.promise}</dd>
              </div>
              <div>
                <dt>Reply time</dt>
                <dd>Within 24 hours</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div
        onClickCapture={(e) => {
          if ((e.target as HTMLElement).closest(".btn-primary")) logFirebaseEvent("click_final_services_cta", {});
        }}
      >
        <ClosingCta
          title={
            <>
              <SplitWords text="Tell me about" /> <em><SplitWords text="your app." start={3} /></em>
            </>
          }
          lede="Send a few lines about what's going wrong or what you want built. I reply within 24 hours."
        />
      </div>

      <style jsx>{`
        .services-page {
          padding-bottom: 40px;
        }
        .block {
          padding: 112px 0 0;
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

        /* Services: list beside a details panel */
        .svc-board {
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
          gap: 32px;
          align-items: start;
        }
        .svc-rail {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--border-color);
          position: sticky;
          top: 96px;
        }
        .svc-row {
          position: relative;
          display: grid;
          grid-template-columns: 30px 36px minmax(0, 1fr) 16px;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 18px 4px;
          text-align: left;
          background: none;
          border: none;
          border-bottom: 1px solid var(--border-color);
          color: inherit;
          cursor: pointer;
        }
        .svc-row::before {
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
        .svc-row.on::before {
          transform: scaleX(1);
        }
        .svc-row:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: -2px;
          border-radius: 8px;
        }
        .svc-row-num {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          transition: color 0.2s ease;
        }
        .svc-row-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-row-text {
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }
        .svc-row-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: -0.01em;
          transition: color 0.2s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-row-meta {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }
        .svc-row-chev {
          color: var(--accent-text);
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-row:hover .svc-row-title {
          color: var(--text-primary);
        }
        .svc-row.on .svc-row-num {
          color: var(--accent-text);
        }
        .svc-row.on .svc-row-icon {
          color: var(--accent-ink);
          background: var(--accent);
          border-color: var(--accent);
          transform: rotate(-6deg);
        }
        .svc-row.on .svc-row-title {
          color: var(--text-primary);
          transform: translateX(4px);
        }
        .svc-row.on .svc-row-chev {
          opacity: 1;
          transform: none;
        }

        .svc-console {
          --mx: 50%;
          --my: 0%;
          position: relative;
          border: 1px solid var(--border-color);
          border-radius: 24px;
          background: var(--bg-secondary);
          overflow: hidden;
          min-height: 560px;
        }
        .svc-light {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(420px circle at var(--mx) var(--my), rgba(var(--accent-rgb), 0.08), transparent 65%),
            radial-gradient(rgba(var(--fg-rgb), 0.07) 1px, transparent 1px) 0 0 / 18px 18px;
          mask-image: linear-gradient(180deg, #000 0%, transparent 55%);
          -webkit-mask-image: linear-gradient(180deg, #000 0%, transparent 55%);
        }
        .svc-console-body {
          position: relative;
          padding: 40px;
          animation: svc-panel-in 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-console-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .svc-badge {
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-text);
        }
        .svc-console-icon {
          display: grid;
          place-items: center;
          width: 56px;
          height: 56px;
          border-radius: 16px;
          border: 1px solid var(--accent-line);
          color: var(--accent-text);
          background: rgba(var(--accent-rgb), 0.06);
          animation: svc-icon-in 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-console-title {
          font-size: 40px;
          font-weight: 600;
          line-height: 1.05;
          letter-spacing: -0.045em;
          margin-bottom: 16px;
        }
        .svc-outcome {
          font-size: 18px;
          line-height: 1.55;
          color: var(--text-secondary);
          max-width: 620px;
          margin-bottom: 28px;
        }
        .svc-facts {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          margin: 0 0 28px;
        }
        .svc-facts > div {
          padding: 18px 18px 18px 0;
        }
        .svc-facts > div + div {
          padding-left: 18px;
          border-left: 1px solid var(--border-color);
        }
        .svc-facts dt,
        .svc-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .svc-facts dd {
          margin: 0;
          font-size: 15px;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.4;
        }
        .svc-cols {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
          gap: 28px;
        }
        .svc-checklist {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .svc-checklist li {
          display: grid;
          grid-template-columns: 22px minmax(0, 1fr);
          gap: 10px;
          font-size: 15px;
          line-height: 1.5;
          color: var(--text-secondary);
          animation: svc-item-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: calc(var(--i) * 70ms + 120ms);
        }
        .svc-checklist li :global(svg) {
          margin-top: 3px;
          width: 22px;
          height: 22px;
          padding: 4px;
          border-radius: 50%;
          color: var(--accent-ink);
          background: var(--accent);
        }
        .svc-proof {
          padding: 22px;
          border-radius: 16px;
          border: 1px solid var(--border-color);
          border-left: 2px solid var(--accent);
          background: var(--bg-primary);
          align-self: start;
        }
        .svc-proof p {
          font-size: 15px;
          line-height: 1.6;
          color: var(--text-primary);
          margin: 0;
        }
        .svc-console-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid var(--border-color);
        }
        .svc-dots {
          display: flex;
          gap: 6px;
        }
        .svc-dots span {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: rgba(var(--fg-rgb), 0.18);
          transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.25s ease;
        }
        .svc-dots span.on {
          width: 22px;
          background: var(--accent);
        }

        /* Steps */
        .steps-wrap {
          position: relative;
        }
        .steps {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 20px;
        }
        .steps-line {
          position: absolute;
          top: 22px;
          left: 22px;
          right: 22px;
          height: 1px;
          background: linear-gradient(90deg, var(--accent), rgba(var(--accent-rgb), 0.15));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
        }
        .steps-wrap.in-view .steps-line {
          transform: scaleX(1);
        }
        .step {
          position: relative;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 140ms + 200ms);
        }
        .steps-wrap.in-view .step {
          opacity: 1;
          transform: none;
        }
        .step-dot {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent-text);
          background: var(--bg-primary);
          border: 1px solid var(--accent-line);
          margin-bottom: 20px;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .step:hover .step-dot {
          background: var(--accent);
          color: var(--accent-ink);
        }
        .step h3 {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }
        .step p {
          font-size: 14px;
          line-height: 1.55;
          color: var(--text-secondary);
        }

        /* What users notice */
        .improve-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .improve-card {
          position: relative;
          padding: 28px 24px 30px;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          background: var(--bg-secondary);
          overflow: hidden;
          transition-delay: calc(var(--i) * 90ms);
        }
        .improve-card::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          height: 2px;
          width: 100%;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .improve-card:hover {
          border-color: var(--accent-line);
        }
        .improve-card:hover::after {
          transform: scaleX(1);
        }
        .improve-icon {
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          color: var(--accent-text);
          background: rgba(var(--accent-rgb), 0.08);
          margin-bottom: 28px;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .improve-card:hover .improve-icon {
          transform: translateY(-4px) rotate(-6deg);
        }
        .improve-card h3 {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }
        .improve-card p {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* Plans */
        .plans-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .plan-card {
          position: relative;
          display: flex;
          flex-direction: column;
          padding: 32px 28px;
          border: 1px solid var(--border-color);
          border-radius: 22px;
          background:
            radial-gradient(360px 160px at 100% 0%, rgba(var(--accent-rgb), 0.06), transparent 70%),
            var(--bg-secondary);
          transition-delay: calc(var(--i) * 90ms);
        }
        .plan-card.in-view {
          transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;
          transition-delay: calc(var(--i) * 90ms), calc(var(--i) * 90ms), 0s;
        }
        .plan-card:hover {
          border-color: var(--accent-line);
          transform: translateY(-4px);
        }
        .plan-num {
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-text);
          margin-bottom: 20px;
        }
        .plan-card h3 {
          font-size: 28px;
          font-weight: 600;
          letter-spacing: -0.04em;
          margin-bottom: 8px;
        }
        .plan-desc {
          font-size: 15px;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }
        .plan-specs {
          margin: 0 0 28px;
          border-top: 1px solid var(--border-color);
        }
        .plan-specs > div {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 14px 0;
          border-bottom: 1px solid var(--border-color);
        }
        .plan-specs dt {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          padding-top: 2px;
          flex-shrink: 0;
        }
        .plan-specs dd {
          margin: 0;
          font-size: 14px;
          font-weight: 500;
          text-align: right;
          color: var(--text-primary);
        }
        .plan-card :global(.plan-link) {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 600;
          color: var(--accent-text);
          text-decoration: none;
        }
        .plan-card :global(.plan-link svg) {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .plan-card:hover :global(.plan-link svg) {
          transform: translateX(4px);
        }

        /* FAQ */
        .faq-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
          gap: 48px;
          align-items: start;
        }
        .faq-head {
          position: sticky;
          top: 120px;
        }
        .faq-head .section-aside {
          margin-top: 16px;
        }
        .faq-list {
          border-top: 1px solid var(--border-color);
        }
        .faq-item {
          border-bottom: 1px solid var(--border-color);
        }
        .faq-item h3 {
          margin: 0;
        }
        .faq-q {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          width: 100%;
          padding: 24px 4px;
          background: none;
          border: none;
          text-align: left;
          font: inherit;
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          cursor: pointer;
        }
        .faq-q:hover {
          color: var(--accent-text);
        }
        .faq-q:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
          border-radius: 8px;
        }
        .faq-q :global(.faq-chev) {
          flex-shrink: 0;
          color: var(--text-muted);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
        }
        .faq-item.open .faq-q :global(.faq-chev) {
          transform: rotate(180deg);
          color: var(--accent-text);
        }
        .faq-a {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .faq-item.open .faq-a {
          grid-template-rows: 1fr;
        }
        .faq-a-inner {
          overflow: hidden;
        }
        .faq-a-inner p {
          padding: 0 40px 24px 4px;
          font-size: 16px;
          line-height: 1.65;
          color: var(--text-secondary);
          opacity: 0;
          transform: translateY(-6px);
          transition: opacity 0.3s ease, transform 0.35s ease;
        }
        .faq-item.open .faq-a-inner p {
          opacity: 1;
          transform: none;
          transition-delay: 0.08s;
        }

        /* Status */
        .status-block {
          padding-top: 96px;
        }
        .availability-panel {
          display: flex;
          align-items: center;
          gap: 40px;
          padding: 24px 32px;
          border: 1px solid var(--border-color);
          border-radius: 18px;
          background: var(--bg-secondary);
        }
        .av-live {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .av-dot {
          position: relative;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
        }
        .av-dot::after {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid var(--accent);
          animation: av-ping 2s ease-out infinite;
        }
        .av-grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          margin: 0;
        }
        .av-grid dt {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 6px;
        }
        .av-grid dd {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
        }

        @keyframes svc-panel-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes svc-icon-in {
          from {
            transform: scale(0.6) rotate(-20deg);
            opacity: 0;
          }
          to {
            transform: none;
            opacity: 1;
          }
        }
        @keyframes svc-item-in {
          from {
            opacity: 0;
            transform: translateX(-8px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes av-ping {
          0% {
            transform: scale(0.6);
            opacity: 0.9;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .svc-console-body,
          .svc-console-icon,
          .svc-checklist li,
          .av-dot::after {
            animation: none;
          }
          .steps-line,
          .step,
          .faq-a,
          .faq-a-inner p {
            transition: none;
          }
          .steps-line {
            transform: scaleX(1);
          }
          .step {
            opacity: 1;
            transform: none;
          }
          .svc-row.on .svc-row-icon,
          .improve-card:hover .improve-icon,
          .plan-card:hover {
            transform: none;
          }
        }

        @media (max-width: 1024px) {
          .svc-board {
            grid-template-columns: 1fr;
          }
          .svc-rail {
            position: relative;
            top: 0;
            flex-direction: row;
            overflow-x: auto;
            gap: 10px;
            border-top: none;
            padding-bottom: 8px;
            scroll-snap-type: x mandatory;
          }
          .svc-row {
            flex: 0 0 240px;
            grid-template-columns: 36px minmax(0, 1fr);
            border: 1px solid var(--border-color);
            border-radius: 16px;
            padding: 14px;
            scroll-snap-align: start;
          }
          .svc-row::before {
            left: 14px;
            right: 14px;
            top: auto;
            bottom: -1px;
          }
          .svc-row-num,
          .svc-row-chev {
            display: none;
          }
          .svc-row.on .svc-row-title {
            transform: none;
          }
          .steps {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 40px;
          }
          .steps-line {
            display: none;
          }
          .improve-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .plans-grid {
            grid-template-columns: 1fr;
          }
          .faq-layout {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .faq-head {
            position: static;
          }
        }

        @media (max-width: 768px) {
          .block {
            padding-top: 80px;
          }
          .svc-console {
            min-height: 0;
          }
          .svc-console-body {
            padding: 28px 22px;
          }
          .svc-console-title {
            font-size: 30px;
          }
          .svc-outcome {
            font-size: 16px;
          }
          .svc-facts {
            grid-template-columns: 1fr;
          }
          .svc-facts > div,
          .svc-facts > div + div {
            padding: 14px 0;
            border-left: none;
          }
          .svc-facts > div + div {
            border-top: 1px solid var(--border-color);
          }
          .svc-cols {
            grid-template-columns: 1fr;
          }
          .svc-console-foot {
            flex-direction: column;
            align-items: flex-start;
          }
          .steps {
            grid-template-columns: 1fr;
            row-gap: 28px;
          }
          .step {
            display: grid;
            grid-template-columns: 44px minmax(0, 1fr);
            column-gap: 16px;
          }
          .step-dot {
            grid-row: span 2;
            margin-bottom: 0;
          }
          .improve-grid {
            grid-template-columns: 1fr;
          }
          .faq-q {
            font-size: 16px;
            padding: 20px 2px;
          }
          .availability-panel {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            padding: 22px;
          }
          .av-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
}
