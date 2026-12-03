// 섹션 제목 블록 — 라벨(선택, primary 글자) + h2 + 설명(선택). h2의 id는 Section의 aria-labelledby와 연결된다
import { MobileLines } from "@/components/ui/MobileLines";
import { cn } from "@/lib/utils/cn";

type SectionHeadingProps = {
  title: string;
  titleId: string;
  label?: string;
  // 줄 배열이면 1024 미만에서만 그 지점에서 줄을 나눈다(데스크톱은 한 문장)
  description?: string | readonly string[];
  // 연보라 배경 위에서는 ink-sub 대비가 부족해(4.25:1) 설명을 ink로 쓴다 (STYLE_GUIDE 2장)
  isOnSoftBackground?: boolean;
};

export function SectionHeading({
  title,
  titleId,
  label,
  description,
  isOnSoftBackground = false,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      {label && <p className="text-label text-primary">{label}</p>}
      <h2 id={titleId} className="text-title-1 text-ink">
        {title}
      </h2>
      {description && (
        <p className={cn("text-body-lg", isOnSoftBackground ? "text-ink" : "text-ink-sub")}>
          {typeof description === "string" ? description : <MobileLines lines={description} />}
        </p>
      )}
    </div>
  );
}
