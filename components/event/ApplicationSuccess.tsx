// 신청 성공 화면 — 캐릭터(장식) + 제목(포커스 대상) + API 성공 메시지 + 다시 신청하기. 200ms 페이드로 나타난다 (STYLE_GUIDE 6·7·8장)
// 배경은 감싸는 카드(success 변형)가 맡아 한 겹으로 보인다. 글자 success는 success-soft 위 5.0:1
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { APPLICATION_FORM, SUCCESS_CHARACTER_IMAGE } from "@/content/event";

// 표시 크기 160×144와 같은 값으로 맞춰 필요한 크기의 이미지만 받는다
const SUCCESS_CHARACTER_SIZES = "160px";

type ApplicationSuccessProps = {
  titleId: string;
  message: string;
  onReset: () => void;
};

export function ApplicationSuccess({ titleId, message, onReset }: ApplicationSuccessProps) {
  // @starting-style(starting:)로 처음 그려질 때만 투명에서 시작한다. reduced-motion이면 전역 규칙이 전환을 끈다
  return (
    <div className="flex flex-col items-start gap-4 text-success transition-opacity duration-200 ease-out starting:opacity-0">
      {/* 원본 비율(788:712)대로 높이를 계산하면 소수 px가 되므로 160×144 칸을 정하고 그 안에 맞춘다 */}
      <Image
        src={SUCCESS_CHARACTER_IMAGE.src}
        alt={SUCCESS_CHARACTER_IMAGE.alt}
        width={SUCCESS_CHARACTER_IMAGE.width}
        height={SUCCESS_CHARACTER_IMAGE.height}
        sizes={SUCCESS_CHARACTER_SIZES}
        className="h-36 w-40 object-contain"
      />
      {/* 제출 직후 포커스를 받아 결과를 바로 읽히게 한다. 누를 수 있는 요소가 아니므로 탭 순서에 넣지 않고
          포커스 테두리도 그리지 않는다 (버튼처럼 보이지 않게) */}
      <h3 id={titleId} tabIndex={-1} className="text-title-2 focus-visible:outline-none">
        {APPLICATION_FORM.success.title}
      </h3>
      <p className="text-body">{message}</p>
      {/* 보조 버튼(primary-soft)은 success-soft 카드와 색 차이가 1.05:1이라 버튼 모양이 보이지 않아 주 버튼을 쓴다 */}
      <Button shape="pill" onClick={onReset}>
        {APPLICATION_FORM.success.resetLabel}
      </Button>
    </div>
  );
}
