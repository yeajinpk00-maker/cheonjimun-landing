// `/event` 신청 — 서버 컴포넌트로 제목·유의사항·장식을 그리고, 상태가 필요한 신청 폼만 클라이언트 컴포넌트로 둔다
// 데스크톱은 5칸 그리드(제목·안내·유의사항·마스코트 2 / 폼 3)로 폼이 왼쪽에 몰려 오른쪽이 비지 않게 한다 (STYLE_GUIDE 4장)
// 앵커 id(#apply)는 화면 시작점에 멈추도록 이 섹션을 감싼 EventScreen에 둔다
import { ApplicationForm } from "@/components/event/ApplicationForm";
import { ApplyMascot } from "@/components/event/ApplyMascot";
import { ApplyNotice } from "@/components/event/ApplyNotice";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPLY } from "@/content/event";

const APPLY_TITLE_ID = "apply-title";

export function ApplySection() {
  return (
    <Section spacing="screen" titleId={APPLY_TITLE_ID}>
      {/* data-apply-screen: 신청 완료 상태를 왼쪽 마스코트가 CSS로 읽는 범위 (globals.css apply-success) */}
      <div data-apply-screen className="grid gap-8 md:gap-10 lg:grid-cols-5 lg:gap-12">
        {/* 왼쪽 칸은 폼 높이만큼 늘어나고, 마스코트는 그 바닥에 붙는다 */}
        <div className="flex flex-col gap-8 lg:col-span-2 screen-shorter:gap-6">
          <SectionHeading
            label={APPLY.label}
            title={APPLY.title}
            titleId={APPLY_TITLE_ID}
            description={APPLY.description}
            isOnSoftBackground
          />
          <ApplyNotice />
          <div className="lg:mt-auto">
            <ApplyMascot />
          </div>
        </div>
        <div className="lg:col-span-3">
          <ApplicationForm />
        </div>
      </div>
    </Section>
  );
}
