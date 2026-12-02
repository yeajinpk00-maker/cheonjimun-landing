// 리포트 예시 지문 — 줄마다 줄바꿈을 막아(nowrap) 화면 폭과 상관없이 같은 모양으로 그린다 (STYLE_GUIDE 6장)
// 다시 읽은 줄 → 시선이 머문 줄이 이어져 있고, 화살표는 시선이 머문 줄 끝에서 다시 읽은 줄로 돌아간다
import { Pill } from "@/components/ui/Pill";
import type { ReportLine } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 시선 고정점 4개 — 형광 구간 위에 고르게
const FIXATION_POINT_CLASS_NAMES = ["left-1/8", "left-3/8", "left-5/8", "left-7/8"] as const;

type ReadingReportPassageProps = {
  lines: readonly ReportLine[];
  rereadLabel: string;
  fixationLabel: string;
};

function RereadArrow() {
  // 좌표는 글자 크기(em) 기준 칸(reread-arrow) 안의 비율이라, 글자 크기가 바뀌어도 두 줄에 붙어 있다.
  // non-scaling-stroke: 칸이 늘어나도 선 굵기는 2px
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 32"
      preserveAspectRatio="none"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="reread-arrow overflow-visible stroke-primary"
    >
      <path d="M70 25C80 25 80 8 70 8H16" vectorEffect="non-scaling-stroke" />
      <path d="M22 4L16 8L22 12" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function ReadingReportPassage({ lines, rereadLabel, fixationLabel }: ReadingReportPassageProps) {
  const rereadIndex = lines.findIndex((line) => line.mark === "reread");
  const linesBefore = lines.slice(0, rereadIndex);
  // 다시 읽은 줄 바로 다음 줄이 시선이 머문 줄이다(content/home.ts)
  const [rereadLine, fixationLine] = lines.slice(rereadIndex, rereadIndex + 2);
  const linesAfter = lines.slice(rereadIndex + 2);

  return (
    <div className="flex w-fit flex-col text-body whitespace-nowrap text-ink screen-shorter:text-caption">
      {linesBefore.map((line) => (
        <span key={line.id}>{line.text}</span>
      ))}
      <span className="flex justify-end py-1">
        <Pill size="small">{rereadLabel}</Pill>
      </span>
      {/* 화살표 칸의 기준 — 폭은 시선이 머문 줄 길이 */}
      <span className="relative flex w-fit flex-col">
        <span>{rereadLine.text}</span>
        {/* 위 줄과 4px 띄워 시선 고정점(형광 위 끝에 걸침)이 위 줄 글자에 닿지 않게 한다 */}
        <span className="relative mt-1 rounded-sm bg-primary-soft">
          {fixationLine.text}
          {FIXATION_POINT_CLASS_NAMES.map((className) => (
            <span
              key={className}
              aria-hidden="true"
              className={cn("absolute -top-1 size-1.5 rounded-full bg-primary", className)}
            />
          ))}
        </span>
        <RereadArrow />
      </span>
      <span className="flex py-1">
        <Pill size="small">{fixationLabel}</Pill>
      </span>
      {linesAfter.map((line) => (
        <span key={line.id}>{line.text}</span>
      ))}
    </div>
  );
}
