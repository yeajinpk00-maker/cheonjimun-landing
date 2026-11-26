// `/event` 첫 화면 — pill·H1·부제·요약·7일 발자국·신청 버튼을 모든 폭에서 1열 가운데 정렬로 보여준다
import { Fragment } from "react";

import { FootprintTrack } from "@/components/event/FootprintTrack";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { EVENT_HERO } from "@/content/event";

const EVENT_HERO_TITLE_ID = "event-hero-title";

export function EventHeroSection() {
  return (
    <Section titleId={EVENT_HERO_TITLE_ID} spacing="hero" className="bg-primary-soft">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-3">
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
        {/* 미완료 원(primary-soft)이 연보라 배경에 묻히지 않도록 흰 카드에 올린다. 360px에서도 원 사이 8px 이상 */}
        <Card variant="elevated" hasPadding={false} className="w-full px-2 py-3 md:w-auto md:p-5">
          <FootprintTrack />
        </Card>
        <ButtonLink href={EVENT_HERO.cta.href} className="w-full md:w-auto">
          {EVENT_HERO.cta.label}
        </ButtonLink>
      </div>
    </Section>
  );
}
