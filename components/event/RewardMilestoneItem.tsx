// 보상 단계 카드 — 윗줄 [아이콘 타일 + 제목], 아랫줄 보상 칩. 앱 "학습 챌린지" 목록의 아이콘·제목·칩 구성을 따르되,
// 참여 방법·코스 카드와 같은 규칙으로 내용 덩어리를 카드 가로·세로 가운데에 둔다 (STYLE_GUIDE 6장 카드 가운데 정렬)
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
    <Card className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
          <Icon className="size-6" />
        </span>
        <h3 className="text-title-2 text-ink">{milestone.title}</h3>
      </div>
      <ul className="flex flex-wrap justify-center gap-2">
        {milestone.rewards.map((reward) => (
          <li key={reward}>
            <Pill>{reward}</Pill>
          </li>
        ))}
      </ul>
    </Card>
  );
}
