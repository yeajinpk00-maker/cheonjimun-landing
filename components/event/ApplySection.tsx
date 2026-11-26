// `/event` 신청(#apply) — 이번 단계는 제목 블록만. 신청 폼은 5단계에서 이 섹션 안에 들어간다
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPLY, APPLY_SECTION_ID } from "@/content/event";

const APPLY_TITLE_ID = "apply-title";

export function ApplySection() {
  return (
    <Section id={APPLY_SECTION_ID} titleId={APPLY_TITLE_ID} className="bg-primary-soft">
      <SectionHeading
        label={APPLY.label}
        title={APPLY.title}
        titleId={APPLY_TITLE_ID}
        description={APPLY.description}
        isOnSoftBackground
      />
    </Section>
  );
}
