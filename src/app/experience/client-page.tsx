"use client";

import Link from "next/link";
import { Briefcase, Calendar, MapPin, Award, CheckCircle } from "lucide-react";
import { experiences } from "../../content/experience";

export default function ClientExperiencePage() {

  return (
    <div className="experience-page-wrapper">
      <section className="experience-hero">
        <div className="container">
          <span className="section-tag">CAREER HISTORY</span>
          <h1>My professional timeline</h1>
          <p className="subtitle">
            An in-depth review of my engineering roles, technical responsibilities, and key product outcomes.
          </p>
        </div>
      </section>

      <section className="experience-list-section">
        <div className="container exp-cards-col">
          {experiences.map((exp, idx) => (
            <div key={idx} className="detailed-exp-card card-glass">
              <div className="exp-card-header-row">
                <div className="role-company-group">
                  <div className="exp-icon-bullet">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <h3>{exp.role}</h3>
                    <span className="company-meta">{exp.company}</span>
                  </div>
                </div>
                
                <div className="loc-date-group">
                  <div className="meta-sub-row">
                    <Calendar size={13} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="meta-sub-row">
                    <MapPin size={13} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div className="exp-tech-radar-tags m-t-20">
                <strong>Technologies:</strong>
                <div className="tags-row-meta">
                  {exp.tech.split(", ").map((t) => (
                    <span key={t} className="tech-tag-meta">{t}</span>
                  ))}
                </div>
              </div>

              <div className="exp-achievements-block m-t-20">
                <h4>Key Achievements & Impact:</h4>
                <ul className="achievements-bullet-list">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx}>
                      <span className="ach-bullet">
                        <CheckCircle size={14} className="text-blue" />
                      </span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .experience-page-wrapper {
          padding-bottom: 80px;
        }

        /* Hero */
        .experience-hero {
          padding: 80px 0 40px;
          border-bottom: 1px solid var(--border-color);
        }
        .experience-hero h1 {
          font-size: 48px;
          margin-bottom: 16px;
        }
        .experience-hero .subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 720px;
        }

        /* Experience cards */
        .experience-list-section {
          padding: 60px 0;
        }
        .exp-cards-col {
          display: flex;
          flex-direction: column;
          gap: 30px;
          max-width: 840px;
          margin: 0 auto;
        }
        .detailed-exp-card {
          padding: 40px;
          position: relative;
        }
        .detailed-exp-card:hover {
          border-color: var(--accent-blue-border);
          transform: translateY(-2px);
        }
        .exp-card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 20px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 20px;
        }
        .role-company-group {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .exp-icon-bullet {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--accent-blue-glow);
          border: 1px solid var(--accent-blue-border);
          color: var(--accent-blue-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .role-company-group h3 {
          font-size: 20px;
          color: var(--text-primary);
        }
        .company-meta {
          font-size: 13.5px;
          color: var(--text-secondary);
          display: block;
          margin-top: 2px;
        }
        .loc-date-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 12px;
          color: var(--text-muted);
          align-items: flex-end;
        }
        .meta-sub-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        /* Tech tags */
        .exp-tech-radar-tags strong {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          display: block;
          margin-bottom: 8px;
        }
        .tags-row-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .tech-tag-meta {
          font-size: 11px;
          background: rgba(var(--fg-rgb), 0.02);
          border: 1px solid var(--border-color);
          padding: 2px 8px;
          border-radius: 4px;
          color: var(--text-secondary);
        }

        /* Achievements */
        .exp-achievements-block h4 {
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 12px;
        }
        .achievements-bullet-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .achievements-bullet-list li {
          display: flex;
          align-items: start;
          gap: 12px;
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .ach-bullet {
          margin-top: 2px;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .exp-card-header-row {
            flex-direction: column;
            gap: 16px;
          }
          .loc-date-group {
            align-items: flex-start;
          }
          .detailed-exp-card {
            padding: 24px;
          }
        }
      `}</style>
    </div>
  );
}
