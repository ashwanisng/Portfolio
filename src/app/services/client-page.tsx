"use client";

import availability from "../../config/availability.json";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { logFirebaseEvent } from "../../lib/firebase";

export default function ClientServicesPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

  return (
    <div className="services-page-wrapper">
      
      {/* Services Title Header */}
      <section className="services-title-header">
        <div className="container">
          <span className="section-tag">SERVICES</span>
          <h1>Help for your iPhone and Android app</h1>
          <p className="subtitle">Fix • Improve • Build • Add AI</p>
        </div>
      </section>

      {/* Mission Control Command Center UI */}
      <section className="command-center-section">
        <div className="container">
          <div className="command-center-panel card-glass">
            
            {/* Left Panel: Navigation Directory */}
            <div className="cc-sidebar">
              <span className="cc-header-lbl font-mono">WHAT I CAN DO</span>
              <div className="cc-selector-list">
                {serviceOfferings.map((service, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleServiceSelect(idx)}
                      className={`cc-selector-btn ${isActive ? "active " + service.colorTheme : ""}`}
                    >
                      <span className="selector-icon">{isActive ? "▶" : " "}</span>
                      <span className="selector-text">{service.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Panel: Spec Console */}
            <div className={`cc-spec-board ${activeService.colorTheme}`}>
              <div className="cc-spec-header">
                <span className="cc-header-lbl font-mono">DETAILS</span>
                <h2>{activeService.title}</h2>
              </div>

              <div className="cc-spec-grid" key={activeIdx}>
                
                {/* Meta details column */}
                <div className="cc-spec-meta-col">
                  <div className="cc-meta-item">
                    <span className="cc-meta-lbl font-mono">TIMELINE</span>
                    <span className="cc-meta-val">{activeService.timeline}</span>
                  </div>

                  <div className="cc-meta-item">
                    <span className="cc-meta-lbl font-mono">PRICE</span>
                    <span className="cc-meta-val">{activeService.price}</span>
                  </div>

                  <div className="cc-meta-item">
                    <span className="cc-meta-lbl font-mono">BEST FOR</span>
                    <span className="cc-meta-val">{activeService.bestFor}</span>
                  </div>

                  <div className="cc-meta-item">
                    <span className="cc-meta-lbl font-mono">WHAT YOU GET</span>
                    <span className="cc-meta-val text-primary">{activeService.outcome}</span>
                  </div>

                  {activeService.proof && (
                    <div className="cc-meta-item cc-proof-item">
                      <span className="cc-meta-lbl font-mono text-emerald">DONE BEFORE</span>
                      <span className="cc-meta-val">{activeService.proof}</span>
                    </div>
                  )}
                </div>

                {/* Deliverables column */}
                <div className="cc-spec-deliverables-col">
                  <span className="cc-meta-lbl font-mono">INCLUDES</span>
                  <ul className="cc-checklist">
                    {activeService.deliverables.map((item, dIdx) => (
                      <li key={dIdx}>
                        <span className="cc-check-icon">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Button inside Cockpit */}
              <div className="cc-spec-footer">
                <Link
                  href={`/contact?service=${activeService.title.toLowerCase().replace(/ /g, "-")}`}
                  className="cc-action-btn card-glass"
                  onClick={() => logFirebaseEvent("click_service_contact", { service: activeService.title })}
                >
                  <span>Tell me about your app</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Engineering Process Roadmap */}
      <section className="process-roadmap-section">
        <div className="container">
          <div className="section-header text-center m-b-50">
            <span className="section-tag">HOW IT WORKS</span>
            <h2 className="section-title">From first message to finished app</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Clear steps, so you always know what&apos;s happening and what comes next.
            </p>
          </div>

          <div className="process-flow-row">
            <div className="process-step card-glass">
              <span className="step-num font-mono">01</span>
              <h4>Free call</h4>
              <p>We talk about your app, your goals, your deadline and your budget.</p>
            </div>
            <div className="process-arrow">&rarr;</div>
            
            <div className="process-step card-glass">
              <span className="step-num font-mono">02</span>
              <h4>Fixed plan</h4>
              <p>You get a written plan with milestones and a fixed price.</p>
            </div>
            <div className="process-arrow">&rarr;</div>

            <div className="process-step card-glass">
              <span className="step-num font-mono">03</span>
              <h4>Building</h4>
              <p>I do the work and send you a short video and a test version every week.</p>
            </div>
            <div className="process-arrow">&rarr;</div>

            <div className="process-step card-glass">
              <span className="step-num font-mono">04</span>
              <h4>Testing</h4>
              <p>I test on real iPhones and Android phones and fix what I find.</p>
            </div>
            <div className="process-arrow">&rarr;</div>

            <div className="process-step card-glass">
              <span className="step-num font-mono">05</span>
              <h4>Launch</h4>
              <p>I publish to the App Store and Google Play for you.</p>
            </div>
            <div className="process-arrow">&rarr;</div>

            <div className="process-step card-glass">
              <span className="step-num font-mono">06</span>
              <h4>Support</h4>
              <p>I watch for crashes after launch and fix anything urgent.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Metrics Indicators */}
      <section className="metrics-dashboard-section">
        <div className="container">
          <div className="section-header text-center m-b-50">
            <span className="section-tag">WHAT I IMPROVE</span>
            <h2 className="section-title">Things your users will notice</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              A faster, steadier app keeps more of your users and makes more of them pay.
            </p>
          </div>

          <div className="metrics-grid">
            <div className="metric-item-card card-glass">
              <div className="metric-header">
                <span className="metric-arrow text-emerald">&darr;</span>
                <h3>Opens faster</h3>
              </div>
              <p>Lighter images and less work at launch, so the app opens quickly.</p>
            </div>

            <div className="metric-item-card card-glass">
              <div className="metric-header">
                <span className="metric-arrow text-emerald">&darr;</span>
                <h3>Loads faster</h3>
              </div>
              <p>Data is saved on the phone and sent in smaller pieces, so screens load quickly even on weak internet.</p>
            </div>

            <div className="metric-item-card card-glass">
              <div className="metric-header">
                <span className="metric-arrow text-blue">&uarr;</span>
                <h3>Scrolls smoothly</h3>
              </div>
              <p>Screens are reworked so scrolling and animations don&apos;t stutter or freeze.</p>
            </div>

            <div className="metric-item-card card-glass">
              <div className="metric-header">
                <span className="metric-arrow text-blue">&uarr;</span>
                <h3>Crashes less</h3>
              </div>
              <p>Crash reports are set up and the causes fixed, so fewer users see the app close on them.</p>
            </div>
          </div>
        </div>
      </section>

      {/* macOS Window Card Engagement Models */}
      <section className="engagement-models-section">
        <div className="container">
          <div className="section-header text-center m-b-50">
            <span className="section-tag">WAYS TO WORK TOGETHER</span>
            <h2 className="section-title">Pick what fits you</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Start small with a one-off job, or keep me on your team every month.
            </p>
          </div>

          <div className="macos-grid">
            
            {/* macOS Card 1 */}
            <div className="macos-card card-glass">
              <div className="macos-titlebar">
                <div className="macos-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="macos-title font-mono">Option 1</span>
              </div>
              <div className="macos-content">
                <h3>ONE-OFF JOB</h3>
                <p className="macos-subtitle-desc">A check-up, a fix, payments, or a new feature.</p>
                <div className="macos-divider"></div>
                <ul className="macos-specs">
                  <li><strong>Price:</strong> {checkupPrice ? `Fixed, from ${checkupPrice}` : "Fixed, agreed up front"}</li>
                  <li><strong>Timeline:</strong> Agreed before I start</li>
                  <li><strong>Best for:</strong> A clear problem to solve</li>
                </ul>
              </div>
            </div>

            {/* macOS Card 2 */}
            <div className="macos-card card-glass">
              <div className="macos-titlebar">
                <div className="macos-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="macos-title font-mono">Option 2</span>
              </div>
              <div className="macos-content">
                <h3>PART-TIME DEVELOPER</h3>
                <p className="macos-subtitle-desc">Steady progress on an app that keeps growing.</p>
                <div className="macos-divider"></div>
                <ul className="macos-specs">
                  <li><strong>Deadlines:</strong> Agreed with you up front</li>
                  <li><strong>Price:</strong> Monthly retainer</li>
                  <li><strong>Best for:</strong> Teams shipping every week</li>
                </ul>
              </div>
            </div>

            {/* macOS Card 3 */}
            <div className="macos-card card-glass">
              <div className="macos-titlebar">
                <div className="macos-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="macos-title font-mono">Option 3</span>
              </div>
              <div className="macos-content">
                <h3>NEW APP</h3>
                <p className="macos-subtitle-desc">From idea to the App Store and Google Play.</p>
                <div className="macos-divider"></div>
                <ul className="macos-specs">
                  <li><strong>Timeline:</strong> 6 – 10 weeks</li>
                  <li><strong>Price:</strong> Fixed, agreed up front</li>
                  <li><strong>Best for:</strong> Founders launching something new</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Founder FAQ Accordion */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header text-center m-b-50">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title">Common questions</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Straight answers to what business owners and teams usually ask me first.
            </p>
          </div>

          <div className="faq-list">
            {faqData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="faq-item card-glass">
                  <button onClick={() => toggleFaq(idx)} className="faq-question-row">
                    <h3>{faq.q}</h3>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && (
                    <div className="faq-answer-row reveal-tab">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Availability Panel Console */}
      <section className="availability-section">
        <div className="container">
          <div className="availability-panel card-glass">
            <div className="av-header">
              <span className="av-dot"></span>
              <span className="av-title font-mono">CURRENT STATUS</span>
            </div>
            <div className="av-grid">
              <div className="av-item">
                <span className="av-lbl font-mono">AVAILABILITY</span>
                <span className="av-val text-emerald">{availability.text}</span>
              </div>
              <div className="av-item">
                <span className="av-lbl font-mono">DELIVERY</span>
                <span className="av-val text-purple">{availability.promise}</span>
              </div>
              <div className="av-item">
                <span className="av-lbl font-mono">REPLY TIME</span>
                <span className="av-val text-blue">Within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Sticky/Static Footer CTA */}
      <section className="footer-cta-section">
        <div className="container">
          <div className="footer-cta-card card-glass">
            <div className="cta-txt-col">
              <span className="cc-header-lbl font-mono text-purple">NEXT STEP</span>
              <h2>Tell me about your app.</h2>
              <p>Send a few lines about what&apos;s going wrong or what you want built. I reply within 24 hours.</p>
            </div>
            <a
              href={availability.bookingUrl || "/contact"}
              target={availability.bookingUrl ? "_blank" : undefined}
              rel={availability.bookingUrl ? "noopener noreferrer" : undefined}
              className="btn btn-primary"
              onClick={() => logFirebaseEvent("click_final_services_cta", {})}
            >
              Book a free call
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        .services-page-wrapper {
          padding-bottom: 120px;
        }

        /* Title Header */
        .services-title-header {
          padding: 100px 0 40px;
          border-bottom: 1px solid var(--border-color);
        }
        .services-title-header h1 {
          font-size: 48px;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 12px;
          letter-spacing: -0.02em;
        }
        .services-title-header .subtitle {
          font-family: var(--font-headings);
          font-size: 14px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.25em;
        }

        /* Mission Control Command Center */
        .command-center-section {
          padding: 60px 0;
        }
        .command-center-panel {
          display: grid;
          grid-template-columns: 260px 1fr;
          border-radius: 16px;
          overflow: hidden;
          min-height: 540px;
          border: 1px solid var(--border-color);
        }
        .cc-sidebar {
          background: rgba(var(--fg-rgb), 0.01);
          border-right: 1px solid var(--border-color);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .cc-header-lbl {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }
        .cc-selector-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cc-selector-btn {
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 12px 14px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 8px;
          transition: all 0.25s ease;
        }
        .cc-selector-btn:hover {
          color: var(--text-primary);
          background: rgba(var(--fg-rgb), 0.02);
        }
        .selector-icon {
          font-size: 10px;
          color: transparent;
          transition: color 0.2s ease;
        }

        /* Selector states */
        .cc-selector-btn.active.theme-blue {
          background: rgba(var(--accent-rgb), 0.06);
          color: var(--accent-text);
        }
        .cc-selector-btn.active.theme-blue .selector-icon { color: var(--accent-text); }

        .cc-selector-btn.active.theme-emerald {
          background: rgba(var(--accent-rgb), 0.06);
          color: var(--accent-text);
        }
        .cc-selector-btn.active.theme-emerald .selector-icon { color: var(--accent-text); }

        .cc-selector-btn.active.theme-purple {
          background: rgba(var(--accent-rgb), 0.06);
          color: var(--accent-text);
        }
        .cc-selector-btn.active.theme-purple .selector-icon { color: var(--accent-text); }

        .cc-selector-btn.active.theme-red {
          background: rgba(var(--accent-rgb), 0.06);
          color: var(--accent-text);
        }
        .cc-selector-btn.active.theme-red .selector-icon { color: var(--accent-text); }

        .cc-selector-btn.active.theme-green {
          background: rgba(var(--accent-rgb), 0.06);
          color: var(--accent-text);
        }
        .cc-selector-btn.active.theme-green .selector-icon { color: var(--accent-text); }

        /* CC Spec Board */
        .cc-spec-board {
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: rgba(var(--cc-accent-rgb), 0.005);
          transition: background 0.4s ease;
        }
        .cc-spec-board.theme-blue { --cc-accent: var(--accent); --cc-accent-rgb: 198, 242, 94; }
        .cc-spec-board.theme-emerald { --cc-accent: var(--accent); --cc-accent-rgb: 198, 242, 94; }
        .cc-spec-board.theme-purple { --cc-accent: var(--accent); --cc-accent-rgb: 198, 242, 94; }
        .cc-spec-board.theme-red { --cc-accent: var(--accent); --cc-accent-rgb: 198, 242, 94; }
        .cc-spec-board.theme-green { --cc-accent: var(--accent); --cc-accent-rgb: 198, 242, 94; }

        .cc-spec-header {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 24px;
          margin-bottom: 24px;
        }
        .cc-spec-header h2 {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin-top: 6px;
        }

        .cc-spec-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: start;
        }
        
        .cc-spec-meta-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .cc-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .cc-meta-lbl {
          font-size: 9px;
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }
        .cc-meta-val {
          font-size: 14.5px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .cc-proof-item {
          border-top: 1px dashed var(--border-color);
          padding-top: 16px;
        }

        /* Checklist */
        .cc-spec-deliverables-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .cc-checklist {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cc-checklist li {
          display: flex;
          align-items: start;
          gap: 12px;
          font-size: 13.5px;
          color: var(--text-secondary);
          line-height: 1.4;
        }
        .cc-check-icon {
          color: var(--cc-accent);
          font-weight: bold;
          flex-shrink: 0;
        }

        .cc-spec-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 24px;
          margin-top: 32px;
        }
        .cc-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 28px;
          border-radius: 8px;
          font-family: var(--font-headings);
          font-size: 13px;
          font-weight: 700;
          color: var(--text-primary);
          background: rgba(var(--cc-accent-rgb), 0.08);
          border: 1px solid rgba(var(--cc-accent-rgb), 0.25);
          cursor: pointer;
          transition: all 0.25s ease;
          text-decoration: none;
        }
        .cc-action-btn:hover {
          background: rgba(var(--cc-accent-rgb), 0.15);
          border-color: var(--cc-accent);
          transform: translateY(-1px);
        }

        /* Process Roadmap */
        .process-roadmap-section {
          padding: 80px 0;
          border-top: 1px solid var(--border-color);
        }
        .process-flow-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 20px;
        }
        .process-step {
          flex: 1;
          min-width: 160px;
          padding: 24px;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: relative;
        }
        .step-num {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-muted);
        }
        .process-step h4 {
          font-size: 14.5px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .process-step p {
          font-size: 12px;
          color: var(--text-secondary);
          line-height: 1.4;
          margin: 0;
        }
        .process-arrow {
          font-family: var(--font-headings);
          font-size: 18px;
          color: var(--text-muted);
          flex-shrink: 0;
        }

        /* Metrics Section */
        .metrics-dashboard-section {
          padding: 80px 0;
          border-top: 1px solid var(--border-color);
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .metric-item-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border: 1px solid var(--border-color);
        }
        .metric-header {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .metric-arrow {
          font-size: 24px;
          font-weight: 800;
        }
        .metric-item-card h3 {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .metric-item-card p {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
        }

        /* Stack Meters */
        .stack-meters-section {
          padding: 80px 0;
          border-top: 1px solid var(--border-color);
        }
        .meters-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .ascii-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border: 1px solid var(--border-color);
        }
        .ascii-header {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-headings);
          font-size: 12px;
          font-weight: 700;
          color: var(--text-secondary);
        }
        .ascii-val {
          color: var(--text-primary);
        }
        .ascii-bar {
          font-size: 18px;
          letter-spacing: 0.05em;
          line-height: 1;
        }

        /* macOS Window Cards Grid */
        .engagement-models-section {
          padding: 80px 0;
          border-top: 1px solid var(--border-color);
        }
        .macos-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .macos-card {
          border-radius: 12px;
          border: 1px solid var(--border-color);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .macos-titlebar {
          background: rgba(var(--fg-rgb), 0.015);
          border-bottom: 1px solid var(--border-color);
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .macos-dots {
          display: flex;
          gap: 6px;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .dot.red { background: #ef4444; }
        .dot.yellow { background: #f59e0b; }
        .dot.green { background: var(--accent); }
        .macos-title {
          font-size: 10px;
          color: var(--text-muted);
        }
        .macos-content {
          padding: 24px;
        }
        .macos-content h3 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }
        .macos-subtitle-desc {
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 16px;
        }
        .macos-divider {
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 16px;
        }
        .macos-specs {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        .macos-specs li strong {
          color: var(--text-primary);
        }

        /* FAQ Accordion */
        .faq-section {
          padding: 80px 0;
          border-top: 1px solid var(--border-color);
        }
        .faq-list {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .faq-item {
          border-radius: 8px;
          border: 1px solid var(--border-color);
          overflow: hidden;
        }
        .faq-question-row {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          text-align: left;
        }
        .faq-question-row h3 {
          font-size: 15px;
          font-weight: 600;
          margin: 0;
        }
        .faq-answer-row {
          padding: 0 24px 20px;
          border-top: 1px dashed rgba(var(--fg-rgb), 0.05);
          margin-top: -4px;
        }
        .faq-answer-row p {
          font-size: 13.5px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
          padding-top: 14px;
        }

        /* Availability Status */
        .availability-section {
          padding: 80px 0;
          border-top: 1px solid var(--border-color);
        }
        .availability-panel {
          padding: 24px 32px;
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }
        .av-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }
        .av-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 10px var(--accent);
          animation: blink 2s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .av-title {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-muted);
        }
        .av-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .av-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .av-lbl {
          font-size: 9px;
          font-weight: 700;
          color: var(--text-muted);
        }
        .av-val {
          font-size: 14.5px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* Dynamic Sticky/Static Footer CTA */
        .footer-cta-section {
          padding: 60px 0;
          border-top: 1px solid var(--border-color);
        }
        .footer-cta-card {
          padding: 40px;
          border-radius: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid var(--border-color);
        }
        .cta-txt-col h2 {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 6px 0;
        }
        .cta-txt-col p {
          font-size: 13.5px;
          color: var(--text-secondary);
          margin: 0;
        }

        /* Staggered tab animation */
        .reveal-tab {
          animation: revealTab 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes revealTab {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .command-center-panel {
            grid-template-columns: minmax(0, 1fr);
          }
          .cc-sidebar {
            border-right: none;
            border-bottom: 1px solid var(--border-color);
          }
          .cc-selector-list {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .cc-selector-btn {
            width: auto;
            border: 1px solid var(--border-color);
          }
          .cc-spec-board {
            padding: 24px;
          }
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .macos-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .av-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        @media (max-width: 768px) {
          .cc-spec-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .meters-grid {
            grid-template-columns: 1fr;
          }
          .footer-cta-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 24px;
            padding: 24px;
          }
          .services-title-header h1 {
            font-size: 36px;
          }
        }
      `}</style>
    </div>
  );
}
