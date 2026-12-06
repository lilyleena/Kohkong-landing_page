import type { ElementType, ReactNode } from "react";

/** Authored line breaks, each in its own mask so it can rise into place. */
export function Lines({
  as: Tag = "span",
  lines,
  className,
  lineClassName,
  reveal = true,
  id,
}: {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  reveal?: boolean;
  id?: string;
}) {
  return (
    <Tag id={id} className={className} data-reveal={reveal ? "lines" : undefined}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className={lineClassName}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
