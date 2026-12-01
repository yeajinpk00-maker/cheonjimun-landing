// `/event` 신청(#apply) — 서버 컴포넌트로 제목을 그리고, 상태가 필요한 신청 폼만 클라이언트 컴포넌트로 둔다
// 데스크톱은 5칸 그리드(제목·안내 2 / 폼 3)로 폼이 왼쪽에 몰려 오른쪽이 비지 않게 한다 (STYLE_GUIDE 4장)
import { ApplicationForm } from "@/components/event/ApplicationForm";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPLY, APPLY_SECTION_ID } from "@/content/event";

const APPLY_TITLE_ID = "apply-title";

export function ApplySection() {
  return (
    <Section id={APPLY_SECTION_ID} titleId={APPLY_TITLE_ID} className="bg-primary-soft">
      <div className="grid gap-8 md:gap-10 lg:grid-cols-5 lg:gap-12">
        <div className="lg:col-span-2">
          <SectionHeading
            label={APPLY.label}
            title={APPLY.title}
            titleId={APPLY_TITLE_ID}
            description={APPLY.description}
            isOnSoftBackground
          />
        </div>
        <div className="lg:col-span-3">
          <ApplicationForm />
        </div>
      </div>
    </Section>
  );
}
