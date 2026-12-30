"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { submitContactForm } from "../actions/contact";
import { CheckCircle2, ArrowLeft, ArrowRight, ArrowUpRight, Mail, FileText } from "lucide-react";
import PageIntro from "../../components/PageIntro";
import SplitWords from "../../components/SplitWords";
import { logFirebaseEvent } from "../../lib/firebase";
import availability from "../../config/availability.json";

export default function ClientContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    stage: "",
    budget: "Not sure yet",
    timeline: "",
    description: ""
  });

  const [needs, setNeeds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleNeed = (need: string) => {
    if (needs.includes(need)) {
      setNeeds(needs.filter((n) => n !== need));
    } else {
      setNeeds([...needs, need]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await submitContactForm({
      ...formData,
      needs
    });

    setLoading(false);
    if (result.success) {
      logFirebaseEvent("contact_form_submit", {
        stage: formData.stage,
        budget: formData.budget,
        timeline: formData.timeline
      });
      setSubmitted(true);
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="contact-page-wrapper">
        <div className="container success-container text-center">
          <div className="success-icon-badge">
            <CheckCircle2 size={48} className="text-green" />
          </div>
          <h1>Thanks, I&apos;ve got your message.</h1>
          <p className="success-sub">
            I&apos;ll read it properly and reply within 24 hours with how I&apos;d approach it.
          </p>

          <div className="success-next-steps card-glass">
            <h3>What happens next?</h3>
            <ul className="next-steps-list">
              <li>
                <span className="step-num">1</span>
                <div>
                  <strong>I reply within 24 hours</strong>
                  <p>You&apos;ll get a reply by email with my first thoughts and any questions.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <strong>Prefer to talk?</strong>
                  <p>Pick a time for a free call on my calendar.</p>
                  <a href={availability.bookingUrl || "https://calendly.com/ashwanisng/"} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm m-t-10">
                    Book a free call
                  </a>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <strong>LinkedIn Connect</strong>
                  <p>You can also connect with me on LinkedIn.</p>
                  <a href="https://linkedin.com/in/ashwanisng" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm m-t-10">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> Connect on LinkedIn
                  </a>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <strong>Review Resume</strong>
                  <p>See my full work history, or save it as a PDF.</p>
                  <Link href="/resume" className="btn btn-outline btn-sm m-t-10">
                    <FileText size={14} /> View Online Resume
                  </Link>
                </div>
              </li>
            </ul>
          </div>
          <Link href="/" className="back-home-link m-t-40">
            <ArrowLeft size={16} /> Back to Homepage
          </Link>
        </div>

        <style jsx>{`
          .success-container {
            max-width: 600px;
            padding: 80px 0;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .success-icon-badge {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: rgba(var(--accent-rgb), 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 24px;
          }
          .success-container h1 {
            font-size: 32px;
            margin-bottom: 16px;
          }
          .success-sub {
            font-size: 16px;
            color: var(--text-secondary);
            margin-bottom: 40px;
          }
          .success-next-steps {
            width: 100%;
            padding: 40px;
            text-align: left;
          }
          .success-next-steps h3 {
            font-size: 18px;
            margin-bottom: 24px;
            color: var(--text-primary);
          }
          .next-steps-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 30px;
          }
          .next-steps-list li {
            display: flex;
            gap: 20px;
            align-items: start;
          }
          .step-num {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: rgba(var(--accent-rgb), 0.1);
            border: 1px solid var(--accent-line);
            color: var(--accent-text);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 13px;
            flex-shrink: 0;
          }
          .next-steps-list strong {
            display: block;
            font-size: 15px;
            color: var(--text-primary);
            margin-bottom: 4px;
          }
          .next-steps-list p {
            font-size: 13px;
            color: var(--text-secondary);
            line-height: 1.5;
          }
          .back-home-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            color: var(--text-secondary);
          }
          .back-home-link:hover {
            color: var(--text-primary);
          }
        `}</style>
      </div>
    );
  }

  const needOptions = [
    "Fix crashes or bugs",
    "Check my app's code",
    "Make my app faster",
    "Add payments",
    "Add new features",
    "Build a new app",
    "App design",
    "Publish to the app stores",
    "AI features"
  ];

  // How much of the form that's needed is filled in, for the bar at the top
  const requiredDone = [
    formData.name.trim().length > 0,
    /\S+@\S+\.\S+/.test(formData.email),
    formData.description.trim().length > 0
  ].filter(Boolean).length;

  const bookingHref = availability.bookingUrl || "https://calendly.com/ashwanisng/";

  const channels = [
    { href: "mailto:ashwanicena5@gmail.com", label: "Email", value: "ashwanicena5@gmail.com", icon: <Mail size={16} />, external: false },
    {
      href: "https://linkedin.com/in/ashwanisng",
      label: "LinkedIn",
      value: "linkedin.com/in/ashwanisng",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
      )
    },
    {
      href: "https://github.com/ashwanisng",
      label: "GitHub",
      value: "github.com/ashwanisng",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
      )
    },
    {
      href: "https://wa.me/919999848986",
      label: "WhatsApp",
      value: "WhatsApp",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      )
    },
    {
      href: "https://medium.com/@ashwanisng",
      label: "Medium",
      value: "medium.com/@ashwanisng",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42s-3.38-2.88-3.38-6.42 1.51-6.42 3.38-6.42 3.38 2.88 3.38 6.42zm3.04 0c0 3.24-.31 5.86-.7 5.86s-.7-2.62-.7-5.86.31-5.86.7-5.86.7 2.62.7 5.86z"/></svg>
      )
    }
  ];

  const promises = [
    "Small one-off fixes and long-term work are both welcome.",
    "You get a fixed price before any work starts.",
    "I explain things in plain words, not jargon.",
    "I don't promise deadlines I can't meet."
  ];

  return (
    <div className="contact-page">
      <PageIntro
        tag="Contact"
        title={
          <>
            <SplitWords text="Tell me about" /> <em><SplitWords text="your app." start={3} /></em>
          </>
        }
        lede={
          <>
            Whether it&apos;s crashing, slow, missing a feature or not built yet, send a few lines below. I reply within 24
            hours with how I&apos;d approach it. Prefer to talk?{" "}
            <a href={bookingHref} target="_blank" rel="noopener noreferrer" className="intro-link">
              Book a free call
            </a>
            .
          </>
        }
      />

      <section className="contact-main">
        <div className="container contact-grid">
          <form className="contact-form reveal-on-scroll" onSubmit={handleSubmit}>
            <div className="form-progress" aria-hidden="true">
              <span className="form-progress-bar" style={{ "--p": requiredDone / 3 } as CSSProperties} />
            </div>
            <p className="form-progress-text" aria-live="polite">
              {requiredDone === 3 ? "Ready to send" : `${requiredDone} of 3 required fields filled`}
            </p>

            <fieldset className="form-step" style={{ "--i": 0 } as CSSProperties}>
              <legend>
                <span className="step-badge">01</span> About you
              </legend>
              <div className="form-group-row">
                <div className="form-input-box">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. John Doe" />
                </div>
                <div className="form-input-box">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="e.g. john@company.com" />
                </div>
              </div>
              <div className="form-input-box">
                <label htmlFor="company">Business or app name (optional)</label>
                <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} placeholder="e.g. Acme Bakery" />
              </div>
            </fieldset>

            <fieldset className="form-step" style={{ "--i": 1 } as CSSProperties}>
              <legend>
                <span className="step-badge">02</span> Your app
              </legend>
              <div className="form-group-row">
                <div className="form-input-box">
                  <label htmlFor="stage">Where is your app today?</label>
                  <select id="stage" name="stage" value={formData.stage} onChange={handleChange}>
                    <option value="">Choose one</option>
                    <option value="Idea">Just an idea</option>
                    <option value="Prototype">Designs or a prototype</option>
                    <option value="MVP">Built, not launched yet</option>
                    <option value="Production">Live in the app stores</option>
                    <option value="Scaling">Live and growing fast</option>
                  </select>
                </div>
                <div className="form-input-box">
                  <label htmlFor="budget">Rough budget (US dollars)</label>
                  <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
                    <option value="Not sure yet">Not sure yet</option>
                    <option value="<$1K">Under $1,000</option>
                    <option value="$1K - $5K">$1,000 - $5,000</option>
                    <option value="$5K - $10K">$5,000 - $10,000</option>
                    <option value="$10K - $25K">$10,000 - $25,000</option>
                    <option value="$25K+">$25,000 or more</option>
                  </select>
                </div>
              </div>
              <div className="form-input-box">
                <label htmlFor="timeline">When do you need it?</label>
                <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange}>
                  <option value="">Not sure yet</option>
                  <option value="ASAP">As soon as possible</option>
                  <option value="<1 month">Within a month</option>
                  <option value="1 - 3 months">1 to 3 months</option>
                  <option value="3+ months">3 months or longer</option>
                </select>
              </div>
            </fieldset>

            <fieldset className="form-step" style={{ "--i": 2 } as CSSProperties}>
              <legend>
                <span className="step-badge">03</span> What you need
              </legend>
              <div className="form-checkbox-group">
                <span className="group-label" id="needs-label">
                  What do you need help with?
                </span>
                <div className="checkboxes-grid" role="group" aria-labelledby="needs-label">
                  {needOptions.map((need) => {
                    const isChecked = needs.includes(need);
                    return (
                      <button
                        key={need}
                        type="button"
                        aria-pressed={isChecked}
                        className={`custom-checkbox-btn ${isChecked ? "checked" : ""}`}
                        onClick={() => toggleNeed(need)}
                      >
                        <span className="checkbox-box" aria-hidden="true">
                          <svg viewBox="0 0 16 16" width="12" height="12">
                            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span>{need}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="form-input-box">
                <label htmlFor="description">Tell me about your app</label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="What does your app do, what's going wrong or what do you want added, and by when?"
                ></textarea>
              </div>
            </fieldset>

            <button type="submit" className="btn btn-primary btn-full submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send message
                  <ArrowRight size={16} />
                </>
              )}
            </button>
            <p className="submit-note">Typical response within 24 hours.</p>
          </form>

          <aside className="contact-side">
            <div className="side-card status-card reveal-on-scroll">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {availability.text}
              </span>
              <p className="status-promise">{availability.promise}</p>
              <a href={bookingHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                Book a free call
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="side-card reveal-on-scroll">
              <h2 className="side-title">How I work</h2>
              <ul className="promise-list">
                {promises.map((p, i) => (
                  <li key={p} style={{ "--i": i } as CSSProperties}>
                    <span className="promise-tick" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="12" height="12">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-card reveal-on-scroll">
              <h2 className="side-title">Direct channels</h2>
              <ul className="channel-list">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      className="channel-link"
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                    >
                      <span className="channel-icon">{c.icon}</span>
                      <span className="channel-text">
                        <span className="channel-label">{c.label}</span>
                        <span className="channel-value">{c.value}</span>
                      </span>
                      <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          padding-bottom: 80px;
        }
        .contact-page :global(.intro-link) {
          color: var(--accent-text);
          text-decoration: underline;
          text-decoration-color: var(--accent-line);
          text-underline-offset: 3px;
        }
        .contact-main {
          padding-top: 24px;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.85fr);
          gap: 32px;
          align-items: start;
        }

        /* Form */
        .contact-form {
          position: relative;
          padding: 40px;
          border: 1px solid var(--border-color);
          border-radius: 28px;
          background:
            radial-gradient(520px 260px at 100% 0%, rgba(var(--accent-rgb), 0.07), transparent 70%),
            var(--bg-secondary);
          overflow: hidden;
        }
        .form-progress {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: rgba(var(--fg-rgb), 0.06);
        }
        .form-progress-bar {
          display: block;
          height: 100%;
          background: var(--accent);
          transform-origin: left;
          transform: scaleX(var(--p));
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .form-progress-text {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 28px;
        }
        .form-step {
          border: none;
          padding: 0;
          margin: 0 0 32px;
          min-width: 0;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 120ms + 150ms);
        }
        .contact-form.in-view .form-step {
          opacity: 1;
          transform: none;
        }
        .form-step legend {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          margin-bottom: 20px;
          padding: 0;
        }
        .step-badge {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          color: var(--accent-text);
          border: 1px solid var(--accent-line);
          background: rgba(var(--accent-rgb), 0.06);
        }
        .form-group-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .form-input-box {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }
        .form-input-box label,
        .group-label {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
        }
        .form-input-box input,
        .form-input-box select,
        .form-input-box textarea {
          width: 100%;
          padding: 14px 16px;
          font: inherit;
          font-size: 15px;
          color: var(--text-primary);
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .form-input-box textarea {
          resize: vertical;
          min-height: 130px;
          line-height: 1.55;
        }
        .form-input-box input::placeholder,
        .form-input-box textarea::placeholder {
          color: var(--text-muted);
        }
        .form-input-box input:hover,
        .form-input-box select:hover,
        .form-input-box textarea:hover {
          border-color: var(--border-hover);
        }
        .form-input-box input:focus,
        .form-input-box select:focus,
        .form-input-box textarea:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.12);
        }
        .form-checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 16px;
        }
        .checkboxes-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .custom-checkbox-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px 9px 10px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          color: var(--text-secondary);
          font: inherit;
          font-size: 14px;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }
        .custom-checkbox-btn:hover {
          border-color: var(--border-hover);
          color: var(--text-primary);
        }
        .custom-checkbox-btn:active {
          transform: scale(0.97);
        }
        .custom-checkbox-btn:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
        .custom-checkbox-btn.checked {
          border-color: var(--accent-line);
          background: rgba(var(--accent-rgb), 0.1);
          color: var(--text-primary);
        }
        .checkbox-box {
          display: grid;
          place-items: center;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 1px solid var(--border-hover);
          color: transparent;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .checkbox-box svg {
          transform: scale(0.4);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .custom-checkbox-btn.checked .checkbox-box {
          background: var(--accent);
          border-color: var(--accent);
          color: var(--accent-ink);
        }
        .custom-checkbox-btn.checked .checkbox-box svg {
          transform: scale(1);
        }
        .contact-form :global(.submit-btn) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          margin-top: 4px;
        }
        .spinner {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid currentColor;
          border-right-color: transparent;
          animation: spin 0.8s linear infinite;
        }
        .submit-note {
          text-align: center;
          margin-top: 12px;
          font-size: 13px;
          color: var(--text-muted);
        }

        /* Side */
        .contact-side {
          display: flex;
          flex-direction: column;
          gap: 16px;
          position: sticky;
          top: 96px;
        }
        .side-card {
          padding: 28px;
          border: 1px solid var(--border-color);
          border-radius: 22px;
          background: var(--bg-secondary);
        }
        .status-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
          background:
            radial-gradient(320px 160px at 0% 0%, rgba(var(--accent-rgb), 0.1), transparent 70%),
            var(--bg-secondary);
        }
        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-text);
        }
        .status-dot {
          position: relative;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
        }
        .status-dot::after {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid var(--accent);
          animation: ping 2s ease-out infinite;
        }
        .status-promise {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .side-title {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: -0.01em;
          margin-bottom: 16px;
        }
        .promise-list,
        .channel-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .promise-list li {
          display: grid;
          grid-template-columns: 22px minmax(0, 1fr);
          gap: 10px;
          font-size: 14px;
          line-height: 1.55;
          color: var(--text-secondary);
          padding: 8px 0;
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 90ms + 200ms);
        }
        .side-card.in-view .promise-list li {
          opacity: 1;
          transform: none;
        }
        .promise-tick {
          display: grid;
          place-items: center;
          width: 20px;
          height: 20px;
          margin-top: 1px;
          border-radius: 50%;
          background: var(--accent);
          color: var(--accent-ink);
        }
        .channel-list li + li {
          border-top: 1px solid var(--border-color);
        }
        .channel-link {
          display: grid;
          grid-template-columns: 36px minmax(0, 1fr) 16px;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          text-decoration: none;
          color: inherit;
        }
        .channel-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .channel-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .channel-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
        }
        .channel-value {
          font-size: 14px;
          color: var(--text-primary);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .channel-link :global(.channel-arrow) {
          color: var(--text-muted);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
        }
        .channel-link:hover .channel-icon {
          color: var(--accent-ink);
          background: var(--accent);
          border-color: var(--accent);
        }
        .channel-link:hover :global(.channel-arrow) {
          color: var(--accent-text);
          transform: translate(2px, -2px);
        }
        .channel-link:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
          border-radius: 10px;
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
          .form-step,
          .promise-list li {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .status-dot::after,
          .spinner {
            animation: none;
          }
          .form-progress-bar,
          .checkbox-box svg {
            transition: none;
          }
        }
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
          .contact-side {
            position: static;
          }
        }
        @media (max-width: 768px) {
          .contact-form {
            padding: 28px 20px;
          }
          .form-group-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  );
}
