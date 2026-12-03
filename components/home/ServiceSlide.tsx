// 첫 화면 1장 — 서비스 소개. 태그·H1(페이지 유일)·설명·버튼 | 캐릭터 그림, 아래 수치 띠 + 출처 (SPEC 5-1)
// 모바일은 글 → 그림 순서, 데스크톱은 그림 | 글 2열.
// 768 미만은 첫 화면이 한 화면(헤더 아래)에 들어오게 글자 한 단계 작게, 버튼 한 줄, "학습 방법 살펴보기" 숨김, 간격·띠를 줄인다
import { HighlightedLines } from "@/components/home/HighlightedLines";
import { HOME_ICONS } from "@/components/home/home-icons";
import { ReadingCharacterArt } from "@/components/home/ReadingCharacterArt";
import { SlideBand } from "@/components/home/SlideBand";
import { SlideBandItem } from "@/components/home/SlideBandItem";
import { TextLines } from "@/components/home/TextLines";
import { AppDownloadMenu } from "@/components/ui/AppDownloadMenu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pill } from "@/components/ui/Pill";
import { SourceInfo } from "@/components/ui/SourceInfo";
import { SERVICE_SLIDE } from "@/content/home";

type ServiceSlideProps = {
  titleId: string;
};

export function ServiceSlide({ titleId }: ServiceSlideProps) {
  const { tag, titleLines, descriptionLines, primaryCta, secondaryCta, moreLink, stats, source } = SERVICE_SLIDE;

  return (
    <div className="flex h-full flex-col gap-6 max-md:gap-2 max-lg:items-center md:max-lg:gap-4 lg:gap-8 screen-short:gap-6 screen-shorter:gap-4">
      {/* 1024 미만은 안쪽 묶음 상자를 풀어(contents) 글·버튼·그림·카드를 장의 세로 줄에 바로 놓고,
          묶음마다 위 자동 여백(mt-auto)을 줘 남는 높이를 고르게 나눈다.
          768~1023은 맨 위·카드 아래에도 나눠 위 = 아래. 768 미만은 버튼 줄을 맨 아래로 옮기고(order-last — DOM·Tab 순서는 그대로)
          맨 위 자동 여백을 빼, 제목은 장 위에서 시작하고 버튼 줄은 화면 높이와 상관없이 장 바닥에 붙는다(두 장 같은 높이) */}
      <div className="grid flex-1 items-center gap-8 max-lg:contents lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center max-lg:contents lg:order-last lg:items-start lg:text-left screen-shorter:gap-3">
          {/* 1024 미만은 위 탭 알약과 모양이 겹치지 않게 알약 배경 없이 제목 위 작은 primary 글자(caption 굵게)로 둔다 */}
          <Pill
            variant="white"
            className="max-lg:bg-transparent max-lg:p-0 max-lg:text-caption max-lg:font-bold md:max-lg:mt-auto"
          >
            {tag}
          </Pill>
          {/* 가장 낮은 화면에서는 좁은 글 칸에서 세 줄로 넘치지 않게 한 단계 작은 글자로 둔다 */}
          <h1 id={titleId} className="text-display text-ink max-md:text-title-1 screen-shorter:text-title-1">
            <HighlightedLines lines={titleLines} />
          </h1>
          {/* 연보라 배경 위라 보조 문구도 ink로 쓴다 (STYLE_GUIDE 2장) */}
          <p className="text-body-lg text-ink max-md:text-body">
            <TextLines lines={descriptionLines} />
          </p>
          {/* 768 미만은 두 버튼을 한 줄에 나란히(높이 44, 글자 label) 장 맨 아래에 둔다 */}
          <div className="flex w-full flex-col gap-3 pt-2 max-md:order-last max-md:flex-row max-md:gap-2 max-md:pt-1 max-lg:mt-auto md:w-auto md:flex-row">
            {/* 누르면 앱 받기 선택 창(스토어 고르기)이 열린다 */}
            <AppDownloadMenu
              label={primaryCta.label}
              className="max-md:min-w-0 max-md:flex-auto"
              buttonClassName="max-md:h-11 max-md:px-2 max-md:text-label"
            />
            <ButtonLink
              href={secondaryCta.href}
              variant="outline"
              shape="pill"
              className="max-md:h-11 max-md:min-w-0 max-md:flex-auto max-md:px-2 max-md:text-label"
            >
              {secondaryCta.label}
            </ButtonLink>
          </div>
          <a href={moreLink.href} className="text-body font-bold text-primary hover:underline max-md:hidden">
            {moreLink.label} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <ReadingCharacterArt />
      </div>
      <SlideBand
        source={<SourceInfo label={source.label} buttonLabel={source.buttonLabel} source={source.reference} />}
      >
        {stats.map((stat) => {
          const Icon = HOME_ICONS[stat.icon];
          return (
            <SlideBandItem key={stat.id} icon={<Icon className="size-8 max-lg:size-6" />}>
              <p className="text-title-2 text-ink max-md:text-label">{stat.title}</p>
              <p className="text-caption text-ink-sub max-lg:hidden">{stat.description}</p>
              {/* 1024 미만 작은 카드는 짧은 보조 글 */}
              <p className="text-caption text-ink-sub lg:hidden">{stat.mobileDescription}</p>
            </SlideBandItem>
          );
        })}
      </SlideBand>
    </div>
  );
}
