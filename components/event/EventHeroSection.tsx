// `/event` 첫 화면 — pill·H1·부제·요약·신청 버튼 | 챌린지 시안 휴대폰 틀. 모바일은 글 → 버튼 → 휴대폰 1열 가운데 정렬
import { Fragment } from "react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pill } from "@/components/ui/Pill";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Section } from "@/components/ui/Section";
import { EVENT_HERO } from "@/content/event";

const EVENT_HERO_TITLE_ID = "event-hero-title";

export function EventHeroSection() {
  return (
    <Section titleId={EVENT_HERO_TITLE_ID} spacing="hero" className="bg-primary-soft">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <Pill variant="white">{EVENT_HERO.label}</Pill>
            <h1 id={EVENT_HERO_TITLE_ID} className="text-display text-ink">
              {EVENT_HERO.title}
            </h1>
            {/* 연보라 배경 위라 보조 문구도 ink로 쓴다 (STYLE_GUIDE 2장) */}
            <p className="text-body-lg text-ink">{EVENT_HERO.description}</p>
            <p className="text-body text-ink">
              {EVENT_HERO.summary.map((item, index) => (
                <Fragment key={item.term}>
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  <strong className="font-bold">{item.term}</strong> {item.value}
                </Fragment>
              ))}
            </p>
          </div>
          <ButtonLink href={EVENT_HERO.cta.href} className="w-full md:w-auto">
            {EVENT_HERO.cta.label}
          </ButtonLink>
        </div>
        {/* 모든 폭에서 보이는 이미지라 미리 불러와도 버려지는 내려받기가 없다 */}
        <PhoneFrame {...EVENT_HERO.image} isAboveFold className="mx-auto" />
      </div>
    </Section>
  );
}
