// 강조 부분이 있는 여러 줄 제목 — 줄은 <br />로 잇고 강조는 <em>(기울임 없이 색만)으로 표시한다
import { Fragment } from "react";

import type { HighlightedLine } from "@/content/home";
import { cn } from "@/lib/utils/cn";

type HighlightedLinesProps = {
  lines: readonly HighlightedLine[];
  // 어두운 배경에서는 primary 대신 primary-soft로 강조한다
  highlightClassName?: string;
};

export function HighlightedLines({ lines, highlightClassName = "text-primary" }: HighlightedLinesProps) {
  return lines.map((line, index) => (
    <Fragment key={line.id}>
      {index > 0 && <br />}
      {line.before}
      {line.highlight && <em className={cn("not-italic", highlightClassName)}>{line.highlight}</em>}
      {line.after}
    </Fragment>
  ));
}
