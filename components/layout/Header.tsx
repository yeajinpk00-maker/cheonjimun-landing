// 모든 페이지 상단 — 로고(→ `/`), 앱 메뉴(데스크톱 펼침 메뉴), 보조 링크(데스크톱), CTA. 모든 폭에서 화면 위에 붙어 있다 (SPEC 5장, STYLE_GUIDE 4장)
// 모바일은 1줄 로고 + CTA, 2줄 앱 메뉴(합계 100). 768 이상은 한 줄(로고 · 메뉴 · CTA, 72).
// 데스크톱은 본문보다 넓은 3칸(왼쪽 로고 / 화면 정중앙 메뉴 / 오른쪽 보조 링크·CTA)
import Image from "next/image";
import Link from "next/link";

import { HeaderCtaLink } from "@/components/layout/HeaderCtaLink";
import { HeaderNavigation } from "@/components/layout/HeaderNavigation";
import { Container } from "@/components/ui/Container";
import { LOGO_CHARACTER_IMAGE } from "@/content/home";
import { HOME_PATH, SITE_LOGO_ID, SITE_NAME } from "@/content/site";

export function Header() {
  // 높이는 테두리를 포함해 768 미만 h-header-mobile(100), 이상 h-header(72)로 고정해, html의 scroll-padding-top(헤더 높이)과 정확히 맞춘다.
  // sticky라 펼침 패널·모바일 하위 메뉴 패널(absolute)의 기준이 된다. 1024 미만은 플로팅 버튼(z-10)보다 위(z-20)에 덮인다.
  // 768 미만 두 줄 = 위 2 + 로고·CTA 줄 48 + 사이 4 + 메뉴 줄 44(터치 높이) — 고정해도 화면을 덜 가리게 위아래 여백을 줄였다
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white max-md:h-header-mobile md:h-header lg:z-10">
      <Container
        width="header"
        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-0.5 md:h-full md:flex-nowrap md:pt-0 lg:grid lg:grid-cols-header"
      >
        <Link
          id={SITE_LOGO_ID}
          href={HOME_PATH}
          className="flex items-center gap-2 text-title-2 font-extrabold text-ink lg:justify-self-start"
        >
          {/* 원본 비율(788:712)에 가까운 짝수 칸 36×32 안에 맞춘다. 장식이라 링크 이름은 "천지문" 글자가 전달 */}
          <Image
            src={LOGO_CHARACTER_IMAGE.src}
            alt={LOGO_CHARACTER_IMAGE.alt}
            width={LOGO_CHARACTER_IMAGE.width}
            height={LOGO_CHARACTER_IMAGE.height}
            sizes="36px"
            preload
            className="h-8 w-9 object-contain"
          />
          {SITE_NAME}
        </Link>
        <HeaderNavigation cta={<HeaderCtaLink />} />
      </Container>
    </header>
  );
}
