// 첫 화면 2장 — 7일 발자국 챌린지. 태그·제목·설명·버튼·데모 안내 | 1~7일 보상 계단 + 응원 마스코트, 아래 보상 띠 (SPEC 5-1)
// 보상은 /event와 같은 데이터(예시)
import { REWARD_ICONS } from "@/components/event/reward-icons";
import { MobileLines } from "@/components/home/MobileLines";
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
    <div className="flex h-full flex-col gap-6 max-md:gap-3 max-lg:justify-center lg:gap-8 screen-short:gap-6 screen-shorter:gap-4">
      {/* 모바일은 글 → 계단 → 띠를 차례로 놓고, 1장(큰 장)보다 남는 높이는 위아래로 나눠 가운데에 둔다.
          데스크톱은 글 | 계단 2열이 남은 높이를 채운다. 768 미만은 1장과 같은 기준으로 글자·버튼·간격을 줄인다 */}
      <div className="grid items-center gap-8 max-md:gap-3 lg:flex-1 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-center gap-4 text-center max-md:gap-2 lg:items-start lg:text-left screen-shorter:gap-3">
          {/* 1024 미만은 위 탭 "진행 중 이벤트"와 뜻이 겹쳐 숨긴다 */}
          <Pill variant="white" className="max-lg:hidden">
            {tag}
          </Pill>
          <h2 id={titleId} className="text-display text-ink max-md:text-title-1">
            {title}
          </h2>
          <p className="text-body-lg text-ink max-md:text-body">{description}</p>
          <div className="flex w-full flex-col gap-3 pt-2 max-md:flex-row max-md:gap-2 max-md:pt-1 md:w-auto md:flex-row">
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
          <p className="text-body text-ink max-md:text-caption">{demoNotice}</p>
        </div>
        <RewardStairs />
      </div>
      <SlideBand note={CHALLENGE_SLIDE.rewardNotice}>
        {CHALLENGE_SLIDE.rewards.map((milestone) => {
          const Icon = REWARD_ICONS[milestone.icon];
          return (
            <SlideBandItem key={milestone.id} icon={<Icon className="size-8" />}>
              <p className="text-label text-primary">{milestone.title}</p>
              {/* 보상이 여럿이면 보상마다 줄을 나눈다 — 줄바꿈된 글 상자는 줄어들지 않아, 칸 묶음 폭을 실제 글 폭에 맞추려고.
                  1024 미만은 긴 보상 이름을 정해 둔 지점에서 한 번 더 나눈다(rewardMobileLines) */}
              <p className="text-body font-bold text-ink max-md:text-label">
                {milestone.rewards.map((reward, index) => {
                  const mobileLines = CHALLENGE_SLIDE.rewardMobileLines[reward];
                  const joiner = index < milestone.rewards.length - 1 ? " +" : null;
                  return (
                    <span key={reward} className="block">
                      {/* 나눌 지점이 없는 보상은 글을 그대로 둔다(데스크톱 글자 배치가 바뀌지 않게).
                          나누는 보상은 "+"를 마지막 줄 끝에 붙여 혼자 다음 줄로 떨어지지 않게 한다 */}
                      {mobileLines ? (
                        <MobileLines lines={[...mobileLines.slice(0, -1), `${mobileLines.at(-1)}${joiner ?? ""}`]} />
                      ) : (
                        <>
                          {reward}
                          {joiner}
                        </>
                      )}
                    </span>
                  );
                })}
              </p>
            </SlideBandItem>
          );
        })}
      </SlideBand>
    </div>
  );
}
