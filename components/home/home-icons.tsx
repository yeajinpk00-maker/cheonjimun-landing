// `/` 랜딩 선 아이콘 — 시안의 이모지를 같은 뜻의 인라인 SVG로 바꾼 것. 모두 장식이라 aria-hidden (STYLE_GUIDE 6장)
// 씨앗·불꽃·선물은 /event 보상 아이콘과 같은 그림을 쓴다
import type { ReactNode } from "react";

import { FlameIcon, SeedIcon } from "@/components/event/reward-icons";
import { type IconProps, LineIcon } from "@/components/ui/LineIcon";
import type { HomeIconName } from "@/content/home";

function DocumentIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4" />
    </LineIcon>
  );
}

function PencilIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M16 4l4 4L9 19H5v-4Z" />
      <path d="M13 7l4 4" />
    </LineIcon>
  );
}

function PuzzleIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M10 4a2 2 0 0 1 4 0v2h4v4h-2a2 2 0 0 0 0 4h2v4h-4v-2a2 2 0 0 0-4 0v2H6v-4H4a2 2 0 0 1 0-4h2V6h4Z" />
    </LineIcon>
  );
}

function ChartIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 20h16" />
      <path d="M7 16v-5M12 16V6M17 16v-8" />
    </LineIcon>
  );
}

function SearchIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </LineIcon>
  );
}

/** 다시 읽기(되돌아가는 화살표) */
function RewindIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
    </LineIcon>
  );
}

function NoteIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M12 20h8" />
      <path d="M16 4l3 3-10 10-4 1 1-4Z" />
      <path d="M4 4h7M4 8h4" />
    </LineIcon>
  );
}

function BookIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2Z" />
      <path d="M12 6v14" />
    </LineIcon>
  );
}

function TrophyIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0Z" />
      <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" />
      <path d="M12 13v4M8 20h8" />
    </LineIcon>
  );
}

function FolderIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </LineIcon>
  );
}

function SchoolIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M3 10l9-6 9 6" />
      <path d="M5 9v11h14V9" />
      <path d="M10 20v-5h4v5" />
    </LineIcon>
  );
}

function MedalIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M8 3l4 6 4-6" />
      <circle cx="12" cy="15" r="6" />
      <path d="M12 12.5v5" />
    </LineIcon>
  );
}

/** 내용 데이터(content)의 아이콘 이름 → 아이콘 */
export const HOME_ICONS = {
  document: DocumentIcon,
  pencil: PencilIcon,
  puzzle: PuzzleIcon,
  chart: ChartIcon,
  search: SearchIcon,
  rewind: RewindIcon,
  note: NoteIcon,
  seed: SeedIcon,
  book: BookIcon,
  flame: FlameIcon,
  trophy: TrophyIcon,
  folder: FolderIcon,
  school: SchoolIcon,
  medal: MedalIcon,
} as const satisfies Record<HomeIconName, (props: IconProps) => ReactNode>;

/** 단계 사이 화살표 — 모바일 세로 흐름에서는 컴포넌트가 90도 돌려 쓴다 */
export function ArrowRightIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </LineIcon>
  );
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M15 5l-7 7 7 7" />
    </LineIcon>
  );
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M9 5l7 7-7 7" />
    </LineIcon>
  );
}

/** 정답 표시(원 안의 체크) */
export function CorrectIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l3 3 5-6" />
    </LineIcon>
  );
}

/** 오답 표시(원 안의 X) */
export function WrongIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </LineIcon>
  );
}

export function MonitorIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </LineIcon>
  );
}

/** 검지를 편 손 — 첫 화면 캐러셀 스와이프 안내 */
export function SwipeHandIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M9 13V5a1.5 1.5 0 0 1 3 0v6" />
      <path d="M12 11v-1a1.5 1.5 0 0 1 3 0v1.5" />
      <path d="M15 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a5 5 0 0 1-3.8-1.8L4.6 16a1.5 1.5 0 0 1 2.2-2L9 16" />
    </LineIcon>
  );
}

export function InfoIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </LineIcon>
  );
}
