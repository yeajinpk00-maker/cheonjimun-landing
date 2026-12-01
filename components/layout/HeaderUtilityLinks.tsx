// 헤더 CTA 왼쪽의 작은 보조 링크 "로그인 | 회원가입 | 문의하기" — 기능이 없어 누르면 준비 중 안내를 띄운다 (SPEC 5장, STYLE_GUIDE 6장)
// CTA보다 훨씬 약하게 보이도록 caption 글자·ink-sub 색만 쓰고, 1280 이상에서만 보인다
// (1024~1279는 로고·메뉴 7열·CTA만으로 한 줄이 차서 넣으면 로고가 가려진다)
import { HEADER_UTILITY_LINKS } from "@/content/site";
import { cn } from "@/lib/utils/cn";

type HeaderUtilityLinksProps = {
  onUnavailableSelect: () => void;
  className?: string;
};

export function HeaderUtilityLinks({ onUnavailableSelect, className }: HeaderUtilityLinksProps) {
  return (
    <ul aria-label={HEADER_UTILITY_LINKS.label} className={cn("items-center", className)}>
      {HEADER_UTILITY_LINKS.items.map((item, index) => (
        <li key={item.id} className="flex items-center">
          {/* 장식용 구분선이라 대비 기준은 적용하지 않고, line(흰 배경에서 거의 안 보임) 대신 ink-sub 30%를 쓴다 */}
          {index > 0 && <span aria-hidden="true" className="h-3 w-px bg-ink-sub/30" />}
          <button
            type="button"
            className="cursor-pointer rounded-md px-2 py-1 text-caption whitespace-nowrap text-ink-sub transition-colors duration-150 hover:text-ink"
            onClick={onUnavailableSelect}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
