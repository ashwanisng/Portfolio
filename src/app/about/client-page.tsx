"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import availability from "../../config/availability.json";
import PageIntro from "../../components/PageIntro";
import StatStrip from "../../components/StatStrip";
import ClosingCta from "../../components/ClosingCta";
import SplitWords from "../../components/SplitWords";
import ExperienceTimeline from "../../components/ExperienceTimeline";
import type { Experience } from "../../content/experience";

// Line icons for the three things I hold to, in order.
const PRINCIPLE_ICONS: ReactNode[] = [
  // Fast, smooth apps: a gauge
  <path key="fast" d="M4.5 17a8 8 0 1 1 15 0M12 13l4-4M12 13a1.5 1.5 0 1 0 0 .01" />,
  // Code that lasts: stacked layers
  <path key="code" d="M12 3 3 7.5 12 12l9-4.5L12 3zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" />,
  // Easy to work with: a speech bubble
  <path key="talk" d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12zM8.5 12h.01M12 12h.01M15.5 12h.01" />
];

export default function ClientAboutPage() {
  const milestones = [
    {
      company: "HDFC Securities",
      year: "Feb 2026 – Present",
      title: "Senior Mobile Engineer @ HDFC Securities",
      location: "Mumbai (Remote)",
      description: "Defining high-performance Flutter mobile application architectures and shipping secure financial features for active traders."
    },
    {
      company: "Right Hands",
      year: "May 2025 – Feb 2026",
      title: "Freelance Flutter Developer @ Right Hands",
      location: "Qatar (Remote)",
      description: "Led the complete UX/UI revamp of the marketplace mobile app, integrated Stripe & MyFatoorah payment gateways, and migrated legacy layouts into BLoC & Cubit state layers."
    },
    {
      company: "Hudle",
      year: "Feb 2024 – Jan 2026",
      title: "Mobile Engineer @ Hudle",
      location: "New Delhi (Hybrid)",
      description: "Led the interface redesign using custom Flutter widgets (30% engagement boost) and optimized API integration logic with caching (40% latency reduction)."
    },
    {
      company: "SOCTR",
      year: "Jun 2024 – Nov 2024",
      title: "Freelance Flutter Developer @ SOCTR",
      location: "India (Remote)",
      description: "Built the social investing mobile application from the ground up, integrated WebSockets for real-time stock ticks, and constructed technical charting dashboards."
    },
    {
      company: "MrMilkMan By EverAg",
      year: "May 2023 – Jan 2024",
      title: "Mobile Engineer @ MrMilkman by EverAg",
      location: "Gurgaon, Haryana",
      description: "Built automated GitHub Actions CI/CD release cycles (60% build speed gain) and optimized GraphQL queries (35% data fetch latency reduction)."
    },
    {
      company: "Squareboat",
      year: "Jan 2022 – May 2023",
      title: "Mobile Engineer @ Squareboat",
      location: "Gurgaon, Haryana",
      description: "Shipped 3 production-grade Flutter applications serving 100K+ users with a 99.5% crash-free rate and pixel-perfect design parity."
    },
    {
      company: "Sudan's Tech",
      year: "May 2021 – Aug 2021",
      title: "Flutter Developer Intern @ Sudan's Tech",
      location: "Remote",
      description: "Prototyped customizable mobile layouts, validated REST API schemas, and resolved component parity bugs."
    },
    {
      company: "Galgotias University",
      year: "Aug 2018 – Jun 2022",
      title: "B.Tech in Computer Science & Engineering",
      location: "Galgotias University",
      description: "Graduated with a 7.97/10 CGPA. Active open-source contributor during SoC hackathons."
    }
  ];

  // The same timeline as the home page, fed with this page's fuller list (internship and degree included)
  const timeline: Experience[] = milestones.map((m) => ({
    company: m.company,
    role: m.title.includes(" @ ") ? m.title.split(" @ ")[0] : m.title,
    period: m.year,
    location: m.location === m.company ? "" : m.location,
    tech: "",
    achievements: [m.description],
    highlights: [m.description]
  }));
  const roles = milestones.filter((m) => m.title.includes(" @ ")).length;

  const principles = [
    { title: "Fast, smooth apps", desc: "Smooth scrolling and animations, quick loading and less data used." },
    { title: "Code that lasts", desc: "Tidy, well-organised code that the next developer can pick up easily." },
    { title: "Easy to work with", desc: "A short video update every week, clear milestones and no surprises." }
  ];

  const credentials = [
    { label: "Award", value: "Rising Star, Q2 2023" },
    { label: "GitHub", value: "1,452+ contributions" },
    { label: "GeeksforGeeks", value: "Rank 36 of 2,297" }
  ];

  const facts = [
    { label: "Currently building", value: "ClosePitch (AI SaaS)" },
    { label: "Availability", value: "Fixes, new apps, part-time" },
    { label: "Favorite stack", value: "Flutter + Go + AWS" },
    { label: "Response time", value: "Within 24 hours" }
  ];

  return (
    <div className="about-page">
      <PageIntro
        tag="About"
        title={
          <>
            <SplitWords text="Who I am," /> <em><SplitWords text="and what drives me." start={3} /></em>
          </>
        }
        lede={
          <>
            I am a Senior Flutter Developer based in India. I build and fix iPhone and Android apps with{" "}
            <strong>Flutter</strong>, the servers behind them, and the <strong>AI features</strong> inside them.
          </>
        }
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Tell me about your app
              <ArrowRight size={16} />
            </Link>
            <Link href="/resume" className="btn btn-outline">
              View resume
            </Link>
          </>
        }
      >
        <StatStrip
          stats={[
            { value: 5, suffix: "+", label: "Years building apps" },
            { value: 100000, suffix: "+", label: "Users served" },
            { value: roles, label: "Roles and clients" },
            { value: 36, prefix: "#", label: "GFG rank of 2,297" }
          ]}
        />
      </PageIntro>

      {/* Story beside the profile card */}
      <section className="block">
        <div className="container story-grid">
          <div className="story reveal-on-scroll">
            <span className="section-tag">My story</span>
            <p className="story-lead">
              I don&apos;t just write code. I <strong>partner with founders</strong> to turn ideas into successful software
              products.
            </p>
            <p>
              Over the last five years, I have built production-grade apps that have served <strong>over 100K users</strong>{" "}
              and streamlined release cycles. On my own time I build AI products:{" "}
              <Link href="/projects/closepitch">ClosePitch</Link>, a sales assistant that drafts follow-ups and gives feedback on
              sales calls with Claude and Gemini, and{" "}
              <a href="https://pub.dev/packages/flutter_doctor_ai" target="_blank" rel="noopener noreferrer">
                flutter_doctor_ai
              </a>
              , an open-source tool that finds problems in Flutter code and asks an AI model for the fix.
            </p>
            <p>
              Startups enjoy working with me because I communicate clearly, work independently, and prioritize{" "}
              <strong>modular, maintainable architectures</strong> over quick hacks. I believe that performance is a feature,
              and code should be documented and tested.
            </p>
          </div>

          <aside className="profile-card reveal-on-scroll" aria-label="Profile">
            <span className="profile-light" aria-hidden="true" />
            <span className="profile-status">
              <span className="profile-dot" aria-hidden="true" />
              {availability.text}
            </span>
            <span className="profile-avatar" aria-hidden="true">
              <span className="profile-ring" />
              AS
            </span>
            <h2 className="profile-name">Ashwani Kumar Singh</h2>
            <span className="profile-role">Senior Flutter Developer</span>

            <ul className="profile-creds">
              {credentials.map((c, i) => (
                <li key={c.label} style={{ "--i": i } as CSSProperties}>
                  <span>{c.label}</span>
                  <strong>{c.value}</strong>
                </li>
              ))}
            </ul>

            <dl className="profile-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Principles */}
      <section className="block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">How I work</span>
              <h2 className="section-title">
                <SplitWords text="What you can" /> <em><SplitWords text="count on." start={3} /></em>
              </h2>
            </div>
            <p className="section-aside">Three things I hold to on every app, whatever its size.</p>
          </div>
          <div className="principles">
            {principles.map((p, i) => (
              <div key={p.title} className="principle reveal-on-scroll" style={{ "--i": i } as CSSProperties}>
                <span className="principle-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="principle-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {PRINCIPLE_ICONS[i]}
                  </svg>
                </span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">Timeline</span>
              <h2 className="section-title">
                <SplitWords text="Where I've" /> <em><SplitWords text="been building." start={2} /></em>
              </h2>
            </div>
            <p className="section-aside">Every role and my degree, newest first.</p>
          </div>
          <ExperienceTimeline items={timeline} />
        </div>
      </section>

      <ClosingCta
        title={
          <>
            <SplitWords text="Have an app" /> <em><SplitWords text="that needs help?" start={3} /></em>
          </>
        }
        lede="Tell me what you're building or what's going wrong. I reply within 24 hours with how I'd approach it."
      />

      <style jsx>{`
        .about-page {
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

        /* Story and profile */
        .story-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
          gap: 64px;
          align-items: start;
        }
        .story p {
          font-size: 18px;
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 22px;
        }
        .story .story-lead {
          font-size: 30px;
          line-height: 1.3;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          margin: 18px 0 28px;
        }
        .story strong {
          color: var(--text-primary);
          font-weight: 600;
        }
        .story :global(a) {
          color: var(--accent-text);
          text-decoration: underline;
          text-decoration-color: var(--accent-line);
          text-underline-offset: 3px;
          transition: text-decoration-color 0.2s ease;
        }
        .story :global(a:hover) {
          text-decoration-color: var(--accent);
        }

        .profile-card {
          --mx: 50%;
          --my: 0%;
          position: sticky;
          top: 104px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 36px 28px 28px;
          border: 1px solid var(--border-color);
          border-radius: 24px;
          background: var(--bg-secondary);
          overflow: hidden;
        }
        .profile-light {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(320px 200px at 50% 0%, rgba(var(--accent-rgb), 0.12), transparent 70%),
            radial-gradient(rgba(var(--fg-rgb), 0.07) 1px, transparent 1px) 0 0 / 18px 18px;
          mask-image: linear-gradient(180deg, #000 0%, transparent 50%);
          -webkit-mask-image: linear-gradient(180deg, #000 0%, transparent 50%);
        }
        .profile-status {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border: 1px solid var(--accent-line);
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-text);
          margin-bottom: 24px;
        }
        .profile-dot {
          position: relative;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
        }
        .profile-dot::after {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid var(--accent);
          animation: ping 2s ease-out infinite;
        }
        .profile-avatar {
          position: relative;
          display: grid;
          place-items: center;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          font-size: 30px;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--accent-ink);
          background: var(--accent);
          margin-bottom: 20px;
        }
        .profile-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 1px dashed var(--accent-line);
          animation: spin 18s linear infinite;
        }
        .profile-name {
          position: relative;
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }
        .profile-role {
          position: relative;
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }
        .profile-creds {
          list-style: none;
          width: 100%;
          padding: 0;
          margin: 0 0 8px;
          border-top: 1px solid var(--border-color);
        }
        .profile-creds li {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
          font-size: 14px;
          text-align: left;
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 90ms + 250ms);
        }
        .profile-card.in-view .profile-creds li {
          opacity: 1;
          transform: none;
        }
        .profile-creds span {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          padding-top: 2px;
        }
        .profile-creds strong {
          font-weight: 600;
          color: var(--text-primary);
          text-align: right;
        }
        .profile-facts {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px 16px;
          margin: 16px 0 0;
          text-align: left;
        }
        .profile-facts dt {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .profile-facts dd {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.35;
        }

        /* Principles */
        .principles {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .principle {
          position: relative;
          padding: 32px 28px;
          border: 1px solid var(--border-color);
          border-radius: 22px;
          background: var(--bg-secondary);
          overflow: hidden;
          transition-delay: calc(var(--i) * 90ms);
        }
        .principle::after {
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
        .principle:hover {
          border-color: var(--accent-line);
        }
        .principle:hover::after {
          transform: scaleX(1);
        }
        .principle-num {
          position: absolute;
          top: 24px;
          right: 28px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
        }
        .principle-icon {
          display: grid;
          place-items: center;
          width: 52px;
          height: 52px;
          border-radius: 16px;
          color: var(--accent-text);
          background: rgba(var(--accent-rgb), 0.08);
          margin-bottom: 32px;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .principle:hover .principle-icon {
          transform: translateY(-4px) rotate(-6deg);
        }
        .principle h3 {
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.03em;
          margin-bottom: 10px;
        }
        .principle p {
          font-size: 15px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @keyframes ping {
          0% {
            transform: scale(0.6);
            opacity: 0.9;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .profile-dot::after,
          .profile-ring {
            animation: none;
          }
          .profile-creds li {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .principle:hover .principle-icon {
            transform: none;
          }
        }
        @media (max-width: 1024px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .profile-card {
            position: relative;
            top: 0;
            max-width: 480px;
          }
          .principles {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .block {
            padding-top: 80px;
          }
          .story .story-lead {
            font-size: 24px;
          }
          .story p {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}
