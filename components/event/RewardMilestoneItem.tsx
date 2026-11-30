// 보상 단계 한 줄 — 앱 "학습 챌린지" 목록처럼 아이콘 타일 + 제목 + 보상 칩.
// 칩은 모바일과 3열 데스크톱(카드 폭이 좁음)에서는 제목 아래, 태블릿 1열에서는 오른쪽 끝에 둔다
import { REWARD_ICONS } from "@/components/event/reward-icons";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import type { RewardMilestone } from "@/content/event";

type RewardMilestoneItemProps = {
  milestone: RewardMilestone;
};

export function RewardMilestoneItem({ milestone }: RewardMilestoneItemProps) {
  const Icon = REWARD_ICONS[milestone.icon];

  return (
    <Card className="flex h-full items-center gap-4">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
        <Icon className="size-6" />
      </span>
      <div className="flex flex-1 flex-col items-start gap-2 md:flex-row md:items-center md:justify-between lg:flex-col lg:items-start lg:justify-start">
        <h3 className="text-title-2 text-ink">{milestone.title}</h3>
        <ul className="flex flex-wrap gap-2 md:justify-end lg:justify-start">
          {milestone.rewards.map((reward) => (
            <li key={reward}>
              <Pill>{reward}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
