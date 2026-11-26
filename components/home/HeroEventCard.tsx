// 첫 화면 이벤트 카드 — 챌린지 소개 3줄 + 주/보조 버튼
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { HERO_EVENT_CARD } from "@/content/home";

export function HeroEventCard() {
  const { label, title, description, primaryCta, secondaryCta } = HERO_EVENT_CARD;

  return (
    <Card variant="elevated" className="flex flex-col gap-4">
      <div className="flex flex-col items-start gap-2">
        <Pill>{label}</Pill>
        {/* Hero의 h1 바로 아래 단계라 h2 (크기는 title-1) */}
        <h2 className="text-title-1 text-ink">{title}</h2>
        <p className="text-body text-ink-sub">{description}</p>
      </div>
      {/* 모바일은 두 버튼이 한 줄에 들어가지 않아 세로로 쌓는다 */}
      <div className="flex flex-col gap-2 md:flex-row">
        <ButtonLink href={primaryCta.href} className="w-full md:w-auto">
          {primaryCta.label} <span aria-hidden="true">→</span>
        </ButtonLink>
        <ButtonLink href={secondaryCta.href} variant="secondary" className="w-full md:w-auto">
          {secondaryCta.label}
        </ButtonLink>
      </div>
    </Card>
  );
}
