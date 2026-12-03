// 화면 5 마지막 CTA 카드 — 캐릭터(장식) + 제목 + 설명 + 앱 받기(스토어 선택 창) / 챌린지 신청 버튼
// 어두운 화면 안의 흰 카드라, 누를 수 있는 요소의 공통 포커스 링(primary)이 흰 바탕 위에서 보인다 (STYLE_GUIDE 2장)
import Image from "next/image";

import { AppDownloadMenu } from "@/components/ui/AppDownloadMenu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FINAL_CTA } from "@/content/home";

export function FinalCtaCard() {
  const { character, appCta, challengeCta } = FINAL_CTA;

  return (
    <div className="flex flex-col items-center gap-5 rounded-xl bg-white p-6 text-center text-ink md:flex-row md:text-left lg:px-8">
      {/* 원본 비율(788:712)에 가까운 짝수 칸 96×88 안에 맞춘다 */}
      <Image
        src={character.src}
        alt={character.alt}
        width={character.width}
        height={character.height}
        sizes="96px"
        className="h-22 w-24 shrink-0 object-contain"
      />
      <div className="flex flex-col gap-1">
        <h3 className="text-title-2 text-ink">{FINAL_CTA.title}</h3>
        <p className="text-body text-ink-sub">{FINAL_CTA.description}</p>
      </div>
      <div className="flex w-full flex-col gap-3 md:ml-auto md:w-auto md:shrink-0 lg:flex-row">
        <AppDownloadMenu label={appCta.label} />
        <ButtonLink href={challengeCta.href} variant="outline" shape="pill">
          {challengeCta.label}
        </ButtonLink>
      </div>
    </div>
  );
}
