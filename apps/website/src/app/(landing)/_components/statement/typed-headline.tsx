"use client";

import { HEADLINE_SEGMENTS } from "@/constants/statement";
import useScrollProgress from "@/hooks/use-scroll-progress";

const TOTAL = HEADLINE_SEGMENTS.reduce((sum, segment) => sum + segment.text.length, 0);

const TypedHeadline: React.FC = () => {
  const { ref, progress } = useScrollProgress<HTMLParagraphElement>();
  const typed = Math.round(progress * TOTAL);

  return (
    <p ref={ref} className="max-w-230 text-center text-pretty text-heading-m lg:text-heading-l">
      <span className="sr-only">{HEADLINE_SEGMENTS.map((segment) => segment.text).join("")}</span>
      <span aria-hidden="true">
        {HEADLINE_SEGMENTS.map((segment, index) => {
          const start = HEADLINE_SEGMENTS.slice(0, index).reduce(
            (sum, previous) => sum + previous.text.length,
            0,
          );
          const count = Math.min(segment.text.length, Math.max(0, typed - start));
          const hasCaret = typed > start && typed < start + segment.text.length;

          return (
            <span key={segment.text} className={segment.className}>
              {segment.text.slice(0, count)}
              {hasCaret && (
                <span className="-mr-0.5 border-r-2 border-primary motion-safe:animate-pulse" />
              )}
              <span className="invisible">{segment.text.slice(count)}</span>
            </span>
          );
        })}
      </span>
    </p>
  );
};

export default TypedHeadline;
