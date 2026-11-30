// `/event` 신청(#apply) — 서버 컴포넌트로 제목을 그리고, 상태가 필요한 신청 폼만 클라이언트 컴포넌트로 둔다
import { ApplicationForm } from "@/components/event/ApplicationForm";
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
      <ApplicationForm />
    </Section>
  );
}
