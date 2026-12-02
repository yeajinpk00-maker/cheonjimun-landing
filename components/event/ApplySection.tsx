// `/event` 신청 — 서버 컴포넌트로 제목·유의사항·장식을 그리고, 상태가 필요한 신청 폼만 클라이언트 컴포넌트로 둔다
// 데스크톱은 5칸 그리드(제목·안내·유의사항·마스코트 2 / 폼 3)로 폼이 왼쪽에 몰려 오른쪽이 비지 않게 한다 (STYLE_GUIDE 4장)
// 앵커 id(#apply)는 화면 시작점에 멈추도록 이 섹션을 감싼 EventScreen에 둔다
import { ApplicationForm } from "@/components/event/ApplicationForm";
import { ApplyMascot } from "@/components/event/ApplyMascot";
import { ApplyNotice } from "@/components/event/ApplyNotice";
import { TelescopeMascot } from "@/components/event/TelescopeMascot";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPLY } from "@/content/event";

const APPLY_TITLE_ID = "apply-title";

// 1024 미만 제목 오른쪽 마스코트 칸 96×112(캔버스 718:864에 가까운 짝수 칸)
const MOBILE_MASCOT_IMAGE_SIZES = "96px";

export function ApplySection() {
  return (
    <Section spacing="screen" titleId={APPLY_TITLE_ID}>
      {/* data-apply-screen: 신청 완료 상태를 왼쪽 마스코트가 CSS로 읽는 범위 (globals.css apply-success) */}
      <div data-apply-screen className="grid gap-8 md:gap-10 lg:grid-cols-5 lg:gap-12">
        {/* 왼쪽 칸은 폼 높이만큼 늘어나고, 마스코트는 그 바닥에 붙는다 */}
        <div className="flex flex-col gap-8 lg:col-span-2 screen-shorter:gap-6">
          {/* 1024 미만은 제목 블록 오른쪽 빈 공간에 망원경 마스코트를 좌우 반전해 망원경이 화면 안쪽(왼쪽)을 향하게 둔다.
              글자와 겹치지 않게 제목 블록 오른쪽에 마스코트 폭만큼 여백을 준다 */}
          <div className="relative">
            <div className="max-lg:pr-26">
              <SectionHeading
                label={APPLY.label}
                title={APPLY.title}
                titleId={APPLY_TITLE_ID}
                description={APPLY.description}
                isOnSoftBackground
              />
            </div>
            <div aria-hidden="true" className="absolute right-0 bottom-0 -scale-x-100 lg:hidden">
              <TelescopeMascot className="relative h-28 w-24 apply-success:hidden" sizes={MOBILE_MASCOT_IMAGE_SIZES} />
            </div>
          </div>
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
