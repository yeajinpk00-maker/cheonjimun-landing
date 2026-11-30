// `/` 첫 화면 — 서비스 정체(라벨·H1·설명) + 이벤트 카드 | 휴대폰 틀. 1024 미만은 텍스트 → 카드 1열이고 휴대폰 틀은 숨긴다
import { Fragment } from "react";

import { HeroEventCard } from "@/components/home/HeroEventCard";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Section } from "@/components/ui/Section";
import { HERO } from "@/content/home";

const HERO_TITLE_ID = "hero-title";

export function HeroSection() {
  return (
    <Section titleId={HERO_TITLE_ID} spacing="hero" className="bg-primary-soft">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-label text-primary">{HERO.label}</p>
            {/* 줄 사이에 공백 + <br />을 넣어 글자는 띄어 쓴 한 문장으로 이어지고, 스크린리더도 한 제목으로 읽는다 */}
            <h1 id={HERO_TITLE_ID} className="text-display text-ink">
              {HERO.titleLines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && (
                    <>
                      {" "}
                      <br />
                    </>
                  )}
                  {line}
                </Fragment>
              ))}
            </h1>
            {/* 연보라 배경 위 작은 글씨는 ink-sub 대비가 부족해 ink를 쓴다 (STYLE_GUIDE 2장) */}
            <p className="text-body-lg text-ink">{HERO.description}</p>
          </div>
          <HeroEventCard />
        </div>
        {/* 1열에서는 이벤트 카드 바로 뒤에 와서 이벤트 화면처럼 보이므로 숨긴다(시선추적 화면은 읽는 흐름 ②에 있음).
            preload는 <head>에서 폭과 상관없이 내려받으므로 쓰지 않고, 기본 lazy로 숨겨진 폭에서는 요청하지 않게 한다 */}
        <PhoneFrame {...HERO.image} className="mx-auto hidden lg:block" />
      </div>
    </Section>
  );
}
