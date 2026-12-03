// 앱 받기 선택 창 아이콘 — 스토어 공식 로고 대신 뜻만 전하는 선 아이콘(재생 = Google Play, 휴대폰 = App Store, 바깥 화살표 = 새 탭)
import type { ComponentType } from "react";

import { type IconProps, LineIcon } from "@/components/ui/LineIcon";
import type { AppStoreId } from "@/content/site";

function PlayIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
    </LineIcon>
  );
}

function PhoneIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M11 18h2" />
    </LineIcon>
  );
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </LineIcon>
  );
}

/** 스토어 id별 아이콘 */
export const STORE_ICONS: Record<AppStoreId, ComponentType<IconProps>> = {
  "google-play": PlayIcon,
  "app-store": PhoneIcon,
};
