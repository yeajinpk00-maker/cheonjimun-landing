// 리포트 예시 지문 — 줄마다 줄바꿈을 막아(nowrap) 화면 폭과 상관없이 같은 모양으로 그린다 (STYLE_GUIDE 6장)
// 시선이 머문 줄은 줄 전체를 알약 형광으로 칠하고, 형광 모서리에서 휴대폰 밖 라벨 두 개로 잇는다.
// 시선이 머문 구간: 형광 오른쪽 위 모서리의 점 → 조금 위 오른쪽 라벨로 짧은 직선.
// 다시 읽은 구간: 휴대폰 아래 가운데 라벨 → 오른쪽으로 크게 부풀었다 왼쪽으로 감겨 형광 오른쪽 아래 끝에 닿는 S자 화살표
// ("끝까지 읽고 다시 위로 올라가 읽는 시선"). 직선은 형광 위, 화살표는 형광 아래라 서로 엇갈리지 않는다
import { Pill } from "@/components/ui/Pill";
import type { ReportLine } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 그림 좌표는 형광 알약의 오른쪽 아래 모서리가 기준(0, 0)이다. 지문은 nowrap이라 형광과 휴대폰 틀 사이 거리가 고정된다.
// 형광 오른쪽 → 휴대폰 바깥 오른쪽: 줄 뒤 칸 12(FIXATION_ROW_SPACER) + 화면 안쪽 여백 16(1024 이상 12) + 틀 8 = 36 / 32
// 형광 아래 → 휴대폰 바깥 아래: 줄 아래 여백 4 + 아래 줄 3개(26 / 28씩) + 화면 안쪽 여백 16 / 12 + 틀 8 = 106 / 108
// 휴대폰 가로 가운데: 형광 오른쪽에서 왼쪽으로 64 / 76 (가장 긴 줄 = 형광 줄 폭에서 나온 값)

// 시선이 머문 구간 라벨 — 휴대폰 오른쪽 바깥 8(형광에서 44 / 40), 세로 중심은 점보다 10 위(형광 위 끝에서 8 위)
const FIXATION_LABEL_CLASS_NAME = "top-0 left-full ml-11 -mt-2 -translate-y-1/2 lg:ml-10";
// 점(형광 오른쪽 위 끝에서 안으로 2) → 라벨 왼쪽 가운데까지 직선 상자: 가로 46 / 42, 세로 10
const FIXATION_LINE_CLASS_NAME = "top-0 left-full -ml-0.5 -mt-2 h-2.5 w-11.5 lg:w-10.5";
// 다시 읽은 구간 라벨 — 휴대폰 가로 가운데, 틀 아래 8(형광 아래에서 114 / 116)
const REREAD_LABEL_CLASS_NAME = "top-full left-full mt-28.5 -ml-16 -translate-x-1/2 lg:mt-29 lg:-ml-19";

// 화살표 상자: 형광 모서리 왼쪽 40 ~ 오른쪽 46, 아래 0 ~ 110 (상자 좌표 = 그림 좌표 + (40, 0))
// 라벨 위(−40, 110)에서 오른쪽 위로 올라와 휴대폰 오른쪽 아래 모서리 근처를 지나 틀 밖 오른쪽으로 부풀고(가장 오른쪽 약 +44),
// 왼쪽 위로 감겨 형광 모서리 바로 밖(2, 2)에 닿는 3차 곡선 하나(변곡점 하나). 아래 줄 글자(형광 오른쪽에서 24 이상 왼쪽)를 지나지 않는다
const REREAD_ARROW_PATH = "M0 110C26 74 150 80 42 2";
// 화살촉 — 끝 접선(끝 → 둘째 조절점 방향의 반대, 왼쪽 위 약 36°)에서 ±30°로 벌린 길이 7의 두 갈래
const REREAD_ARROWHEAD_PATH = "M44.9 8.4L42 2L49 2.7";

// 줄 뒤 칸 — 형광 끝(글자 끝 + 6) 뒤로 12를 더 둬 휴대폰 폭(가장 긴 줄 기준)을 유지하고, 화살표 끝이 들어올 자리를 남긴다
const FIXATION_ROW_SPACER_CLASS_NAME = "w-4.5";

type ReadingReportPassageProps = {
  lines: readonly ReportLine[];
  rereadLabel: string;
  fixationLabel: string;
};

function FixationAnnotations({ rereadLabel, fixationLabel }: Omit<ReadingReportPassageProps, "lines">) {
  return (
    <>
      {/* 시선 고정 점 — 알약 오른쪽 위 둥근 모서리에 중심을 얹는다 */}
      <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary" />
      <svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="2"
        className={cn("absolute overflow-visible stroke-primary", FIXATION_LINE_CLASS_NAME)}
      >
        <path d="M0 1L1 0" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className={cn("absolute", FIXATION_LABEL_CLASS_NAME)}>
        <Pill variant="white" size="annotation">
          {fixationLabel}
        </Pill>
      </span>
      <svg
        viewBox="0 0 86 110"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-full left-full -ml-10 h-27.5 w-21.5 overflow-visible stroke-primary"
      >
        <path d={REREAD_ARROW_PATH} />
        <path d={REREAD_ARROWHEAD_PATH} />
      </svg>
      <span className={cn("absolute", REREAD_LABEL_CLASS_NAME)}>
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
            {/* 알약 모양 형광 — 좌우로 6 넓히되(-mx) 글자 시작은 다른 줄과 맞춘다. 점·선·라벨·화살표는 이 알약 기준 */}
            <span className="relative -mx-1.5 rounded-full bg-primary-soft px-1.5">
              {line.text}
              <span aria-hidden="true">
                <FixationAnnotations rereadLabel={rereadLabel} fixationLabel={fixationLabel} />
              </span>
            </span>
            <span aria-hidden="true" className={cn("shrink-0", FIXATION_ROW_SPACER_CLASS_NAME)} />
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
