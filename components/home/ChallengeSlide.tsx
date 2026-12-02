// 첫 화면 2장 — 7일 발자국 챌린지. 태그·제목·요약 칩·버튼·데모 안내 | 챌린지 시안 휴대폰 + 보상 배지, 아래 보상 띠 (SPEC 5-1)
// 모바일은 휴대폰 → 글 순서, 데스크톱은 글 | 휴대폰 2열. 보상은 /event와 같은 데이터(예시)
import { GiftIcon, REWARD_ICONS } from "@/components/event/reward-icons";
import { SlideBand } from "@/components/home/SlideBand";
import { SlideBandItem } from "@/components/home/SlideBandItem";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Pill } from "@/components/ui/Pill";
import { CHALLENGE_SLIDE } from "@/content/home";

type ChallengeSlideProps = {
  titleId: string;
};

export function ChallengeSlide({ titleId }: ChallengeSlideProps) {
  const { tag, title, description, summary, primaryCta, secondaryCta, demoNotice, phoneImage, rewardBadge } =
    CHALLENGE_SLIDE;

  return (
    <div className="flex h-full flex-col gap-6 lg:gap-8 screen-short:gap-6 screen-shorter:gap-4">
      {/* 데스크톱은 글 3 : 휴대폰 2로 나눈다 */}
      <div className="grid flex-1 items-center gap-8 lg:grid-cols-5">
        {/* 데스크톱은 휴대폰을 칸 왼쪽에 붙여, 오른쪽으로 걸친 보상 배지가 칸(=잘리는 경계) 안에 들어오게 한다 */}
        <div className="relative mx-auto lg:order-last lg:col-span-2 lg:mx-0 lg:justify-self-start">
          <PhoneFrame {...phoneImage} size="compact" />
          <p className="absolute top-8 -right-12 flex items-center gap-1 rounded-full bg-white px-3 py-2 text-label text-primary shadow-card lg:-right-16 lg:px-4 lg:text-body lg:font-bold">
            <GiftIcon className="size-5" />
            {rewardBadge}
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 text-center lg:col-span-3 lg:items-start lg:text-left screen-shorter:gap-3">
          <Pill variant="white">{tag}</Pill>
          <h2 id={titleId} className="text-display text-ink">
            {title}
          </h2>
          <p className="text-body-lg text-ink">{description}</p>
          {/* 데스크톱은 1줄 대상·기간, 2줄 방법(두 칸 차지). 칩은 칸을 채우지 않고 글자 폭만큼 */}
          <ul className="flex flex-wrap justify-center gap-2 lg:grid lg:grid-cols-summary lg:justify-items-start">
            {summary.map((item) => (
              <li
                key={item.term}
                className="rounded-full bg-white px-4 py-2 text-body whitespace-nowrap text-ink lg:px-3 lg:last:col-span-2"
              >
                <strong className="font-bold">{item.term}</strong> {item.value}
              </li>
            ))}
          </ul>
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
      </div>
      <SlideBand note={CHALLENGE_SLIDE.rewardNotice}>
        {CHALLENGE_SLIDE.rewards.map((milestone) => {
          const Icon = REWARD_ICONS[milestone.icon];
          return (
            <SlideBandItem key={milestone.id} icon={<Icon className="size-8" />}>
              <p className="text-label text-primary">{milestone.title}</p>
              <p className="text-body font-bold text-ink">{milestone.rewards.join(" + ")}</p>
            </SlideBandItem>
          );
        })}
      </SlideBand>
    </div>
  );
}
