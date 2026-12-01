// 카드 03 미니 화면 — 읽기 시간·되돌아 읽기, 문단별 막대, 시선 지표 칩. 모든 수치는 "학습 화면 예시" 값 (SPEC 3장)
import { READING_RECORD_MINI, type ParagraphShare } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 인라인 style 없이 막대 길이를 정하려고 비율마다 폭 클래스를 둔다
const PARAGRAPH_BAR_WIDTH_CLASS_NAMES = {
  40: "w-2/5",
  60: "w-3/5",
} as const satisfies Record<ParagraphShare, string>;

export function ReadingRecordMini() {
  return (
    <div className="flex flex-col gap-4 screen-shorter:gap-2">
      <dl className="grid grid-cols-2 gap-2">
        {READING_RECORD_MINI.stats.map((stat) => (
          <div key={stat.id} className="flex flex-col rounded-md bg-surface p-3 screen-shorter:py-2">
            <dt className="text-caption text-ink-sub">{stat.label}</dt>
            <dd className="text-title-2 text-ink screen-shorter:text-body-lg screen-shorter:font-bold">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-col gap-2">
        {READING_RECORD_MINI.paragraphs.map((paragraph) => (
          <li key={paragraph.id} className="flex flex-col gap-1 text-caption text-ink-sub">
            {paragraph.label}
            {/* 길이는 옆 글자(시간)와 같은 내용이라 장식으로 둔다 */}
            <span aria-hidden="true" className="h-2 rounded-full bg-primary-soft">
              <span
                className={cn("block h-full rounded-full bg-primary", PARAGRAPH_BAR_WIDTH_CLASS_NAMES[paragraph.share])}
              />
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2">
        <h4 className="text-label text-ink">{READING_RECORD_MINI.gazeTitle}</h4>
        <ul className="flex flex-wrap gap-2 screen-short:gap-1 screen-shorter:gap-1">
          {READING_RECORD_MINI.gazeMetrics.map((metric) => (
            <li
              key={metric}
              className="rounded-full bg-primary-soft px-3 py-1 text-caption font-bold text-primary screen-short:py-0.5 screen-shorter:py-0.5"
            >
              {metric}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
