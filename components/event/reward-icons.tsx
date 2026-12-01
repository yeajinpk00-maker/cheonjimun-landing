// 보상 목록·학습 기록 트랙(선물·완료 체크)용 선 아이콘. 뜻은 옆의 제목·보상 칩 글자와 트랙 이름이 전달한다 (STYLE_GUIDE 6장)
import type { ReactNode } from "react";

import { type IconProps, LineIcon } from "@/components/ui/LineIcon";
import type { RewardIconName } from "@/content/event";

/** 씨앗(새싹) */
export function SeedIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M12 21v-9" />
      <path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6Z" />
      <path d="M12 10c0-3 2.5-5 6-5 0 3-2.5 5-6 5Z" />
    </LineIcon>
  );
}

/** 불꽃(불꽃 복원권) */
export function FlameIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M12 3c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-9Z" />
    </LineIcon>
  );
}

/** 프로필 테두리 */
export function ProfileFrameIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7 18c1.2-2 2.9-3 5-3s3.8 1 5 3" />
    </LineIcon>
  );
}

/** 선물(발자국 트랙의 보상 칸) */
export function GiftIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 10h16v4H4Z" />
      <path d="M5 14v6h14v-6" />
      <path d="M12 10v10" />
      <path d="M12 10c-2 0-4-1-4-3s3-1 4 3c1-4 4-5 4-3s-2 3-4 3Z" />
    </LineIcon>
  );
}

/** 체크(학습 기록 트랙의 완료 칸) */
export function CheckIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="m5 12 5 5 9-10" />
    </LineIcon>
  );
}

/** 보상 단계 문구(content)의 아이콘 이름 → 아이콘 */
export const REWARD_ICONS = {
  seed: SeedIcon,
  flame: FlameIcon,
  frame: ProfileFrameIcon,
} as const satisfies Record<RewardIconName, (props: IconProps) => ReactNode>;
