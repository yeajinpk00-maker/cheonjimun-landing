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
    <div className="flex h-full flex-col gap-6 lg:gap-8 screen-short:gap-6 screen-shorter:gap-4">
      {/* 모바일은 글 → 계단 → 띠를 위에서부터 붙여 놓는다(1장과 같이 위에서 시작, 남는 높이는 장 아래로).
          데스크톱은 글 | 계단 2열이 남은 높이를 채운다 */}
      <div className="grid items-center gap-8 lg:flex-1 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left screen-shorter:gap-3">
          <Pill variant="white">{tag}</Pill>
          <h2 id={titleId} className="text-display text-ink">
            {title}
          </h2>
          <p className="text-body-lg text-ink">{description}</p>
          <div className="flex w-full flex-col gap-3 pt-2 md:w-auto md:flex-row">
            <ButtonLink href={primaryCta.href} shape="pill">
              {primaryCta.label}
              <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink href={secondaryCta.href} variant="outline" shape="pill">
              {secondaryCta.label}
            </ButtonLink>
          </div>
          <p className="text-body text-ink">{demoNotice}</p>
        </div>
        <RewardStairs />
      </div>
      <SlideBand note={CHALLENGE_SLIDE.rewardNotice}>
        {CHALLENGE_SLIDE.rewards.map((milestone) => {
          const Icon = REWARD_ICONS[milestone.icon];
          return (
            <SlideBandItem key={milestone.id} icon={<Icon className="size-8" />}>
              <p className="text-label text-primary">{milestone.title}</p>
              {/* 보상이 여럿이면 보상마다 줄을 나눈다 — 줄바꿈된 글 상자는 줄어들지 않아, 칸 묶음 폭을 실제 글 폭에 맞추려고 */}
              <p className="text-body font-bold text-ink">
                {milestone.rewards.map((reward, index) => (
                  <span key={reward} className="block">
                    {reward}
                    {index < milestone.rewards.length - 1 && " +"}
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
