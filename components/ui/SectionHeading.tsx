// 섹션 제목 블록 — 라벨(primary 글자) + h2 + 설명(선택). h2의 id는 Section의 aria-labelledby와 연결된다
type SectionHeadingProps = {
  label: string;
  title: string;
  titleId: string;
  description?: string;
};

export function SectionHeading({ label, title, titleId, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-label text-primary">{label}</p>
      <h2 id={titleId} className="text-title-1 text-ink">
        {title}
      </h2>
      {description && <p className="text-body-lg text-ink-sub">{description}</p>}
    </div>
  );
}
