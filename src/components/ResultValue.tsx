"use client";

import CountUp from "./CountUp";

// Splits a result like "+30% user engagement" into a big number that counts up ("+30%")
// and the words after it ("user engagement"). A result that doesn't start with a number,
// like "Smooth charts at 60 frames a second", is shown as it is.
const LEADING = /^([+]?)(\d+(?:\.\d+)?)(K\+?|%|★|\+)?\s+(.+)$/;

export default function ResultValue({ text }: { text: string }) {
  const m = text.match(LEADING);
  if (!m) {
    return (
      <span className="rv rv-plain">
        {text}
        <style jsx>{`
          .rv-plain {
            display: block;
            font-size: 18px;
            font-weight: 600;
            line-height: 1.3;
            letter-spacing: -0.02em;
            color: var(--text-primary);
          }
        `}</style>
      </span>
    );
  }
  const [, sign, digits, unit = "", rest] = m;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  // "50K+" is written as 50 with a K+ after it, so the count stays in the same units as the text
  const value = Number(digits);
  return (
    <span className="rv">
      <span className="rv-num">
        <CountUp end={value} prefix={sign} suffix={unit} decimals={decimals} duration={1300} />
      </span>
      <span className="rv-text">{rest}</span>
      <style jsx>{`
        .rv {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .rv-num {
          font-size: 40px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.05em;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
        }
        .rv-text {
          font-size: 15px;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `}</style>
    </span>
  );
}
