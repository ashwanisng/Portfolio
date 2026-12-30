import { Fragment, type CSSProperties } from "react";

type SplitWordsProps = {
  text: string;
  // Index of the first word, so a heading split into parts keeps one stagger
  start?: number;
};

// Wraps each word in a span so headings inside a `.reveal-on-scroll` block rise in word by word
// (styles in globals.css). Screen readers still read the heading as normal text.
export default function SplitWords({ text, start = 0 }: SplitWordsProps) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="word" style={{ "--i": start + i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
