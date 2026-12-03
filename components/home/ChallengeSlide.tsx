// 첫 화면 2장 — 7일 발자국 챌린지. 태그·제목·설명·버튼·데모 안내 | 1~7일 보상 계단 + 응원 마스코트, 아래 보상 띠 (SPEC 5-1)
// 보상은 /event와 같은 데이터(예시)
import { REWARD_ICONS } from "@/components/event/reward-icons";
import { RewardStairs } from "@/components/home/RewardStairs";
import { SlideBand } from "@/components/home/SlideBand";
import { SlideBandItem } from "@/components/home/SlideBandItem";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pill } from "@/components/ui/Pill";
import { CHALLENGE_SLIDE } from "@/content/home";

type ChallengeSlideProps = {
  titleId: string;
};

export function ChallengeSlide({ titleId }: ChallengeSlideProps) {
  const { tag, title, description, primaryCta, secondaryCta, demoNotice } = CHALLENGE_SLIDE;

  return (
    <div className="flex h-full flex-col gap-6 max-md:gap-2 max-lg:items-center md:max-lg:gap-4 lg:gap-8 screen-short:gap-6 screen-shorter:gap-4">
      {/* 모바일은 글 → 계단 → 카드를 차례로 놓는다. 데스크톱은 글 | 계단 2열이 남은 높이를 채운다.
          768 미만은 1장과 같은 기준으로 글자·버튼·간격을 줄인다 */}
      {/* 1024 미만은 안쪽 묶음 상자를 풀어(contents) 글·버튼·그림·카드를 장의 세로 줄에 바로 놓고,
          묶음마다 위 자동 여백(mt-auto)을 줘 남는 높이를 고르게 나눈다.
          768~1023은 맨 위·카드 아래에도 나눠 위 = 아래. 768 미만은 버튼 줄을 맨 아래로 옮기고(order-last — DOM·Tab 순서는 그대로)
          맨 위 자동 여백을 빼, 제목은 장 위에서 시작하고 버튼 줄은 화면 높이와 상관없이 장 바닥에 붙는다(두 장 같은 높이) */}
      <div className="grid items-center gap-8 max-lg:contents lg:flex-1 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center max-lg:contents lg:items-start lg:text-left screen-shorter:gap-3">
          {/* 1장과 같은 위치·모양의 태그 — 768~1023의 맨 위 자동 여백도 1장처럼 태그 위에 둔다 */}
          <Pill variant="white" className="md:max-lg:mt-auto">
            {tag}
          </Pill>
          <h2 id={titleId} className="text-display text-ink max-md:text-title-1">
            {title}
          </h2>
          <p className="text-body-lg text-ink max-md:text-body">{description}</p>
          <div className="flex w-full flex-col gap-3 pt-2 max-md:order-last max-md:flex-row max-md:gap-2 max-md:pt-1 max-lg:mt-auto md:w-auto md:flex-row">
            <ButtonLink
              href={primaryCta.href}
              shape="pill"
              className="max-md:h-11 max-md:min-w-0 max-md:flex-auto max-md:px-2 max-md:text-label"
            >
              {primaryCta.label}
              <span aria-hidden="true" className="max-md:hidden">
                →
              </span>
            </ButtonLink>
            <ButtonLink
              href={secondaryCta.href}
              variant="outline"
              shape="pill"
              className="max-md:h-11 max-md:min-w-0 max-md:flex-auto max-md:px-2 max-md:text-label"
            >
              {secondaryCta.label}
            </ButtonLink>
          </div>
          {/* 768 미만은 버튼이 맨 아래로 내려가 숨긴다(데모 안내는 /event 신청 폼에 그대로 있다) */}
          <p className="text-body text-ink max-md:hidden">{demoNotice}</p>
        </div>
        <RewardStairs />
      </div>
      <SlideBand note={CHALLENGE_SLIDE.rewardNotice}>
        {CHALLENGE_SLIDE.rewards.map((milestone) => {
          const Icon = REWARD_ICONS[milestone.icon];
          return (
            <SlideBandItem key={milestone.id} icon={<Icon className="size-8 max-lg:size-6" />}>
              <p className="text-label text-primary max-lg:text-caption max-lg:font-bold">{milestone.title}</p>
              {/* 보상이 여럿이면 보상마다 줄을 나눈다 — 줄바꿈된 글 상자는 줄어들지 않아, 칸 묶음 폭을 실제 글 폭에 맞추려고 */}
              <p className="text-body font-bold text-ink max-lg:hidden">
                {milestone.rewards.map((reward, index) => (
                  <span key={reward} className="block">
                    {reward}
                    {index < milestone.rewards.length - 1 && " +"}
                  </span>
                ))}
              </p>
              {/* 1024 미만 작은 카드는 짧은 보상 글을 줄 단위로(7일 완주만 2줄) */}
              <p className="text-body font-bold text-ink max-md:text-label lg:hidden">
                {CHALLENGE_SLIDE.mobileRewardLines[milestone.id].map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </SlideBandItem>
          );
        })}
      </SlideBand>
    </div>
  );
}
