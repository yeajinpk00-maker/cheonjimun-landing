// `/` 화면 제목 블록 — 태그 pill + h2(강조 포함) + 설명(선택), 가운데 정렬. 글자색은 화면 배경(tone)에 맞춘다
import { HighlightedLines } from "@/components/home/HighlightedLines";
import type { HomeScreenTone } from "@/components/home/HomeScreen";
import { MobileLines } from "@/components/ui/MobileLines";
import { Pill } from "@/components/ui/Pill";
import type { HighlightedLine } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 연보라·회색 배경 위 작은 ink-sub 글씨는 대비가 부족해(연보라 위 4.25:1) 설명을 ink로 쓴다 (STYLE_GUIDE 2장)
const HEADING_TONE_STYLES = {
  white: { pill: "soft", title: "text-ink", highlight: "text-primary", description: "text-ink-sub" },
  soft: { pill: "white", title: "text-ink", highlight: "text-primary", description: "text-ink" },
  surface: { pill: "white", title: "text-ink", highlight: "text-primary", description: "text-ink" },
  dark: { pill: "dark", title: "text-white", highlight: "text-primary-soft", description: "text-primary-soft" },
} as const;

type ScreenHeadingProps = {
  titleId: string;
  tag: string;
  titleLines: readonly HighlightedLine[];
  tone: HomeScreenTone;
  // 줄 배열이면 1024 미만에서만 그 지점에서 줄을 나눈다(데스크톱은 한 문장)
  description?: string | readonly string[];
};

export function ScreenHeading({ titleId, tag, titleLines, tone, description }: ScreenHeadingProps) {
  const styles = HEADING_TONE_STYLES[tone];

  return (
    <div className="flex flex-col items-center gap-3 text-center screen-shorter:gap-2">
      <Pill variant={styles.pill}>{tag}</Pill>
      <h2 id={titleId} className={cn("text-title-1 screen-shorter:text-title-2", styles.title)}>
        <HighlightedLines lines={titleLines} highlightClassName={styles.highlight} />
      </h2>
      {description && (
        <p className={cn("text-body-lg", styles.description)}>
          {typeof description === "string" ? description : <MobileLines lines={description} />}
        </p>
      )}
    </div>
  );
}
