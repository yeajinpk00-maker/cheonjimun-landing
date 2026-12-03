// 첫 화면 캐러셀 장 아래 흰 띠 — 항목 3개를 한 줄에 나누고, 아래에 예시 안내(가운데) 또는 출처 ⓘ(오른쪽)를 붙인다.
// 1024 미만은 큰 띠 대신 같은 폭의 작은 흰 카드 3개(간격 8)로 나눈다(카드 모양은 SlideBandItem)
// 띠는 장 안에 있어 장을 넘기면 함께 바뀐다 (SPEC 5-1)
import { Children, isValidElement, type ReactNode } from "react";

type SlideBandProps = {
  children: ReactNode;
  // 띠 아래 가운데 안내 글
  note?: string;
  // 띠 아래 오른쪽 끝에 붙일 출처(SourceInfo). 안내 글과 같은 한 줄 높이(caption 18)라 띠 위 배치가 바뀌지 않는다
  source?: ReactNode;
};

export function SlideBand({ children, note, source }: SlideBandProps) {
  return (
    // 1024 미만은 장 안 남는 높이를 나눠 받는다 — 768~1023은 위아래(my-auto), 768 미만은 아래가 버튼 줄이라 위만(mt-auto).
    // (ServiceSlide·ChallengeSlide). 가운데 정렬 줄이라 폭을 채운다
    <div className="flex flex-col gap-2 max-md:mt-auto max-md:gap-1 max-lg:w-full md:max-lg:my-auto">
      {/* 모바일은 같은 폭 3칸. 1024 이상은 묶음을 글자 폭대로 두고 양 끝 여백을 같게(px-8) 사이를 고르게 벌린다(justify-between).
          세로선도 같은 줄의 항목이라 두 묶음 사이 정중앙에 온다 */}
      <ul className="grid grid-cols-3 rounded-xl bg-white py-4 shadow-card max-lg:gap-2 max-lg:bg-transparent max-lg:py-0 max-lg:shadow-none lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-5 screen-shorter:py-3">
        {Children.map(children, (child, index) => (
          <>
            {index > 0 && (
              <li
                key={isValidElement(child) ? `divider-${child.key}` : undefined}
                aria-hidden="true"
                className="hidden w-px self-stretch bg-line lg:block"
              />
            )}
            {child}
          </>
        ))}
      </ul>
      {/* 연보라 배경 위 작은 글씨라 ink-sub 대신 ink (STYLE_GUIDE 2장) */}
      {note && <p className="text-center text-caption text-ink">{note}</p>}
      {source && <div className="flex justify-end">{source}</div>}
    </div>
  );
}
