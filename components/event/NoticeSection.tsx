// `/event` 유의사항 — 데모 고지·보상 예시·만 14세 미만 안내를 안내 박스(surface, radius-md)에 모은다
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NOTICE } from "@/content/event";

const NOTICE_TITLE_ID = "notice-title";

export function NoticeSection() {
  return (
    <Section titleId={NOTICE_TITLE_ID}>
      <SectionHeading title={NOTICE.title} titleId={NOTICE_TITLE_ID} />
      <div className="mt-6 rounded-md bg-surface p-5 lg:p-7">
        <ul className="flex list-disc flex-col gap-2 pl-5 text-caption text-ink-sub">
          {NOTICE.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
