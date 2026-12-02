// 보상 단계 카드 — 앱 "학습 챌린지" 목록처럼 위 [아이콘 타일 + 제목], 가운데 보상 칩(왼쪽 정렬, 세로 쌓기), 아래 구분선 + 보상 설명.
// 다른 /event 카드의 가운데 정렬 규칙 대신 위 정렬 3단 구조를 쓴다 (STYLE_GUIDE 6장 보상 목록 예외).
// 1024 미만(한 열)은 세 카드가 한 화면에 들어오게 윗줄을 [아이콘 + 제목] 왼쪽 / 보상 칩 오른쪽 한 줄로 합치고 여백을 줄인다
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
    <Card className="flex h-full flex-col gap-4 max-lg:gap-3 max-lg:p-4">
      <div className="flex flex-col gap-4 max-lg:flex-row max-lg:items-center max-lg:justify-between max-lg:gap-3">
        <div className="flex items-center gap-4 max-lg:gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
            <Icon className="size-6" />
          </span>
          <h3 className="text-title-2 whitespace-nowrap text-ink">{milestone.title}</h3>
        </div>
        {/* 데스크톱 3열에서 칩이 1개인 카드도 칩 2줄 높이(28 + 8 + 28)를 잡아 아래 단 시작 위치를 맞춘다.
            1024 미만은 오른쪽에 붙여 위아래로 쌓는다 */}
        <ul className="flex flex-col items-start gap-2 max-lg:items-end max-lg:gap-1 max-lg:text-right lg:min-h-16">
          {milestone.rewards.map((reward) => (
            <li key={reward}>
              <Pill size="responsive">{reward}</Pill>
            </li>
          ))}
        </ul>
      </div>
      <p className="border-t border-ink-sub/30 pt-4 text-caption text-ink-sub max-lg:pt-3">{milestone.description}</p>
    </Card>
  );
}
