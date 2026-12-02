// `/event` 신청 화면 왼쪽 칸 맨 아래 장식 — 책 더미 위에서 망원경을 든 캐릭터 + 아래 풀 (STYLE_GUIDE 8장, 2장 예외)
// 1024 미만은 폼이 우선이라 숨기고 제목 오른쪽 작은 마스코트(ApplySection)로 대신한다.
// 신청을 마치면 완료 카드에 캐릭터가 있어 마스코트만 숨기고 풀은 둔다
import { BushShape } from "@/components/event/BushShape";
import { TelescopeMascot } from "@/components/event/TelescopeMascot";

// 캔버스 비율(718:864)에 맞춘 짝수 칸 240×288
const MASCOT_IMAGE_SIZES = "240px";

export function ApplyMascot() {
  return (
    <div aria-hidden="true" className="relative hidden h-76 lg:block">
      <BushShape hasOutline className="left-0 w-80" />
      <TelescopeMascot
        className="absolute bottom-2 left-10 h-72 w-60 apply-success:hidden"
        sizes={MASCOT_IMAGE_SIZES}
      />
    </div>
  );
}
