// `/event` 첫 화면 — pill·H1·부제·요약·신청 버튼 | 챌린지 시안 휴대폰 틀 + 캐릭터. 모바일은 글 → 버튼 → 휴대폰 1열 가운데 정렬
// 배경 구름·풀은 EventHeroDecoration (STYLE_GUIDE 2장 예외)
import Image from "next/image";

import { SparkleLinesIcon } from "@/components/event/event-icons";
import { EventHeroDecoration } from "@/components/event/EventHeroDecoration";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pill } from "@/components/ui/Pill";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Section } from "@/components/ui/Section";
import { EVENT_HERO } from "@/content/event";

const EVENT_HERO_TITLE_ID = "event-hero-title";

// 원본 비율(788:712)에 가까운 짝수 칸 — 모바일 88×80(휴대폰 옆 여백 안), 데스크톱 160×144
const CHARACTER_IMAGE_SIZES = "(min-width: 1024px) 160px, 88px";

export function EventHeroSection() {
  return (
    // 고정 화면에서는 화면 높이를 꽉 채워 구름·풀 장식이 화면 아래 끝에 붙게 한다
    <Section
      titleId={EVENT_HERO_TITLE_ID}
      spacing="hero"
      className="relative isolate flex flex-col justify-center overflow-hidden bg-primary-soft snap-screen:flex-1"
    >
      <EventHeroDecoration />
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <Pill variant="white">{EVENT_HERO.label}</Pill>
            <h1 id={EVENT_HERO_TITLE_ID} className="text-display text-ink">
              {EVENT_HERO.title}
            </h1>
            {/* 연보라 배경 위라 보조 문구도 ink로 쓴다 (STYLE_GUIDE 2장) */}
            <p className="text-body-lg text-ink">{EVENT_HERO.description}</p>
            {/* 대상·기간 — 위 태그와 같은 흰 알약으로 한 줄에 나란히, 좁으면 줄바꿈.
                알약 안은 "대상 | 중1~고3" — 구분선은 연한 primary 세로선(장식), 화면 낭독기에는 사이 공백으로 읽힌다 */}
            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {EVENT_HERO.summary.map((item) => (
                <li key={item.term}>
                  <Pill variant="white">
                    {item.term}{" "}
                    <span aria-hidden="true" className="mx-2 h-3 w-0.5 self-center rounded-full bg-primary/30" />
                    {item.value}
                  </Pill>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href={EVENT_HERO.cta.href} className="w-full md:w-auto">
            {EVENT_HERO.cta.label}
          </ButtonLink>
        </div>
        {/* 캐릭터·반짝임은 휴대폰 왼쪽 아래에 겹쳐 띄워 휴대폰 자리(레이아웃)는 그대로 둔다 */}
        <div className="relative mx-auto">
          {/* 모든 폭에서 보이는 이미지라 미리 불러와도 버려지는 내려받기가 없다 */}
          <PhoneFrame {...EVENT_HERO.image} isAboveFold />
          <Image
            src={EVENT_HERO.character.src}
            alt={EVENT_HERO.character.alt}
            width={EVENT_HERO.character.width}
            height={EVENT_HERO.character.height}
            sizes={CHARACTER_IMAGE_SIZES}
            preload
            className="absolute -bottom-4 -left-10 h-20 w-22 object-contain lg:-bottom-6 lg:-left-28 lg:h-36 lg:w-40"
          />
          {/* 모바일은 캐릭터가 작아 반짝임이 뭉개 보이므로 데스크톱에서만 보인다 */}
          <SparkleLinesIcon className="absolute bottom-30 -left-32 hidden size-8 -rotate-12 text-primary lg:block" />
        </div>
      </div>
    </Section>
  );
}
