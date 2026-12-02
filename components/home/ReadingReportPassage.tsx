// 리포트 예시 지문 — 줄마다 줄바꿈을 막아(nowrap) 화면 폭과 상관없이 같은 모양으로 그린다 (STYLE_GUIDE 6장)
// 시선이 머문 줄은 줄 전체를 형광으로 칠하고, 그 끝 점에서 휴대폰 밖 라벨 두 개로 잇는다.
// 시선이 머문 구간은 같은 높이의 직선, 다시 읽은 구간은 아래에서 올라오는 곡선 화살표라 두 선이 엇갈리지 않는다
import { Pill } from "@/components/ui/Pill";
import type { ReportLine } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 줄 끝(글 칸 오른쪽 끝)에서 라벨 왼쪽까지.
// 1024 미만은 휴대폰을 화면 가운데 두므로 라벨이 화면 안에 들도록 화면 안쪽 여백(16) 안 4에서 시작해 틀 위로 걸쳐 삐져나간다.
// 1024 이상은 휴대폰 밖 = 화면 안쪽 여백 12 + 틀 8 + 간격 8 = 28 (ReadingReportScreen)
const LABEL_OFFSET_CLASS_NAME = "ml-1 lg:ml-7";
const LINE_TO_LABEL_CLASS_NAME = "-right-1 lg:-right-7";

// 다시 읽은 구간 라벨은 휴대폰 아래 바깥. 시선이 머문 줄 아래 끝 → 라벨 위 끝 =
// 아래 줄 3개(26, 1024 이상 28씩) + 화면 안쪽 여백(16 / 12) + 틀 8 + 간격 8 = 110 / 112
const REREAD_DROP_CLASS_NAME = "h-27.5 lg:h-28";
const REREAD_LABEL_TOP_CLASS_NAME = "mt-27.5 lg:mt-28";

type ReadingReportPassageProps = {
  lines: readonly ReportLine[];
  rereadLabel: string;
  fixationLabel: string;
};

type AnnotationLabelProps = {
  label: string;
  className: string;
};

function AnnotationLabel({ label, className }: AnnotationLabelProps) {
  return (
    <span className={cn("absolute left-full -translate-y-1/2", LABEL_OFFSET_CLASS_NAME, className)}>
      <Pill variant="white" size="annotation">
        {label}
      </Pill>
    </span>
  );
}

// 형광 끝 점에서 나가는 두 갈래 — 같은 높이: 시선이 머문 구간(직선),
// 아래: 다시 읽은 구간(휴대폰 아래 라벨에서 거의 수직으로 올라와 왼쪽으로 둥글게 꺾여 형광 오른쪽 끝 아래를 가리키는 원호 화살표).
// 화살표는 줄 아래라 직선과 엇갈리지 않는다. 기준 칸(이 함수가 들어가는 칸)의 왼쪽 끝은 글 칸 오른쪽 끝이다
function FixationAnnotations({ rereadLabel, fixationLabel }: Omit<ReadingReportPassageProps, "lines">) {
  return (
    <>
      <span className={cn("absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-primary", LINE_TO_LABEL_CLASS_NAME)} />
      <AnnotationLabel label={fixationLabel} className="top-1/2" />
      {/* 원호 하나(반지름 157, 45° 꺾임) — 화살촉(칸 왼쪽 끝 −16)에서 오른쪽으로 46 떨어진 라벨 가운데 위에서 시작한다 */}
      <svg
        viewBox="0 0 46 112"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="2"
        className={cn("absolute top-full -left-4 w-11.5 overflow-visible stroke-primary", REREAD_DROP_CLASS_NAME)}
      >
        <path d="M46 112A157 157 0 0 0 0 1" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* 화살촉은 끝의 접선 방향(왼쪽 위 45°)으로 돌린다 */}
      <svg
        viewBox="0 0 10 10"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-full -left-4 size-2.5 -translate-x-1/2 overflow-visible stroke-primary"
      >
        <path d="M1 7L5 1L9 7" transform="rotate(-45 5 1)" />
      </svg>
      <span className={cn("absolute top-full left-7.5 -translate-x-1/2", REREAD_LABEL_TOP_CLASS_NAME)}>
        <Pill variant="white" size="annotation">
          {rereadLabel}
        </Pill>
      </span>
    </>
  );
}

export function ReadingReportPassage({ lines, rereadLabel, fixationLabel }: ReadingReportPassageProps) {
  // 줄마다 위아래 4를 더해 줄 간격을 넉넉하게 통일한다(12/18 → 26, 1024 이상 14/20 → 28)
  return (
    <div className="flex w-fit flex-col text-caption whitespace-nowrap text-ink">
      {lines.map((line) =>
        line.isFixation ? (
          <span key={line.id} className="flex items-center py-1">
            {/* 알약 모양 형광 — 좌우로 6 넓히되(-mx) 글자 시작은 다른 줄과 맞춘다 */}
            <span className="-mx-1.5 rounded-full bg-primary-soft px-1.5">{line.text}</span>
            <span aria-hidden="true" className="ml-2.5 size-2 shrink-0 rounded-full bg-primary" />
            {/* 점 오른쪽 ~ 글 칸 끝을 채우는 칸. 선과 라벨은 이 칸을 기준으로 휴대폰 밖까지 나간다 */}
            <span aria-hidden="true" className="relative flex-1 self-stretch">
              <FixationAnnotations rereadLabel={rereadLabel} fixationLabel={fixationLabel} />
            </span>
          </span>
        ) : (
          <span key={line.id} className="py-1">
            {line.text}
          </span>
        ),
      )}
    </div>
  );
}
