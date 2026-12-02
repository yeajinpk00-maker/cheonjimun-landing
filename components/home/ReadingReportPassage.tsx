// 리포트 예시 지문 — 줄마다 줄바꿈을 막아(nowrap) 화면 폭과 상관없이 같은 모양으로 그린다 (STYLE_GUIDE 6장)
// 구간이 끝나는 줄은 줄 끝에서 휴대폰 밖 오른쪽 라벨까지 선을 잇는다. 지문 사이에 라벨이 끼지 않아 문단이 끊기지 않는다
import type { ReactNode } from "react";

import { Pill } from "@/components/ui/Pill";
import type { ReportLine, ReportTextPart } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 줄 끝(글 칸 오른쪽 끝)에서 라벨 왼쪽까지 = 화면 안쪽 여백 + 틀 8 + 간격 8.
// 안쪽 여백이 16(가장 낮은 화면 12)이라 32(28)이다 (ReadingReportScreen)
const LABEL_OFFSET_CLASS_NAME = "ml-8 screen-shorter:ml-7";
const LINE_TO_LABEL_CLASS_NAME = "-right-8 screen-shorter:-right-7";

const PART_MARK_CLASS_NAMES = {
  fixation: "bg-primary-soft",
  reread: "",
} as const;

type ReadingReportPassageProps = {
  lines: readonly ReportLine[];
  rereadLabel: string;
  fixationLabel: string;
};

function ReportPart({ text, mark, hasFixationPoint }: ReportTextPart) {
  return (
    <span className={cn("relative isolate", mark && PART_MARK_CLASS_NAMES[mark])}>
      {text}
      {/* 시선 고정점 — 단어 가운데 반투명 원, 글자 뒤(-z-10)에 깔아 글자를 가리지 않는다 */}
      {hasFixationPoint && (
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -z-10 size-3.5 -translate-1/2 rounded-full bg-primary/20 ring-2 ring-primary md:size-5 screen-shorter:size-4"
        />
      )}
    </span>
  );
}

// 다시 읽은 구간 — 위쪽 라벨에서 내려와 줄 끝("동안")을 가리키는 곡선 화살표
function RereadAnnotation({ label }: { label: string }) {
  return (
    <>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="2"
        className={cn("absolute -top-3 bottom-1/2 left-0 overflow-visible stroke-primary", LINE_TO_LABEL_CLASS_NAME)}
      >
        {/* 칸 폭이 줄마다 달라 곡선만 늘리고, 화살촉은 따로 그려 모양을 지킨다 */}
        <path d="M100 0C45 0 55 100 0 100" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg
        viewBox="0 0 10 10"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 stroke-primary"
      >
        <path d="M7 1L1 5L7 9" />
      </svg>
      <span className={cn("absolute bottom-full left-full", LABEL_OFFSET_CLASS_NAME)}>
        <Pill variant="white" size="small">
          {label}
        </Pill>
      </span>
    </>
  );
}

// 시선이 머문 구간 — 형광 끝에서 오른쪽 라벨까지 짧은 직선
function FixationAnnotation({ label }: { label: string }) {
  return (
    <>
      <span className={cn("absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-primary", LINE_TO_LABEL_CLASS_NAME)} />
      <span className={cn("absolute top-1/2 left-full -translate-y-1/2", LABEL_OFFSET_CLASS_NAME)}>
        <Pill variant="white" size="small">
          {label}
        </Pill>
      </span>
    </>
  );
}

export function ReadingReportPassage({ lines, rereadLabel, fixationLabel }: ReadingReportPassageProps) {
  // 줄의 마지막 조각이 구간이면 그 줄 끝에서 라벨로 잇는다
  const annotations: Record<NonNullable<ReportTextPart["mark"]>, ReactNode> = {
    reread: <RereadAnnotation label={rereadLabel} />,
    fixation: <FixationAnnotation label={fixationLabel} />,
  };

  return (
    <div className="flex w-fit flex-col text-caption whitespace-nowrap text-ink md:text-body screen-shorter:text-caption">
      {lines.map((line) => {
        const lastMark = line.parts.at(-1)?.mark;
        return (
          <span key={line.id} className="flex">
            {/* 조각을 한 칸에 묶어 조각 사이 띄어쓰기가 flex 칸 경계에서 사라지지 않게 한다 */}
            <span>
              {line.parts.map((part) => (
                <ReportPart key={part.text} {...part} />
              ))}
            </span>
            {/* 줄 끝 ~ 글 칸 오른쪽 끝을 채우는 칸. 선과 라벨은 이 칸을 기준으로 휴대폰 밖까지 나간다 */}
            {lastMark && (
              <span aria-hidden="true" className="relative ml-1 flex-1">
                {annotations[lastMark]}
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
