// 보상 단계 카드 — 앱 "학습 챌린지" 목록처럼 위 [아이콘 타일 + 제목], 가운데 보상 칩(왼쪽 정렬, 세로 쌓기), 아래 구분선 + 보상 설명.
// 다른 /event 카드의 가운데 정렬 규칙 대신 위 정렬 3단 구조를 쓴다 (STYLE_GUIDE 6장 보상 목록 예외)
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
    <Card className="flex h-full flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
          <Icon className="size-6" />
        </span>
        <h3 className="text-title-2 text-ink">{milestone.title}</h3>
      </div>
      {/* 데스크톱 3열에서 칩이 1개인 카드도 칩 2줄 높이(28 + 8 + 28)를 잡아 아래 단 시작 위치를 맞춘다 */}
      <ul className="flex flex-col items-start gap-2 lg:min-h-16">
        {milestone.rewards.map((reward) => (
          <li key={reward}>
            <Pill>{reward}</Pill>
          </li>
        ))}
      </ul>
      <p className="border-t border-ink-sub/30 pt-4 text-caption text-ink-sub">{milestone.description}</p>
    </Card>
  );
}
