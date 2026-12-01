// `/event` 연습·참여 방법·코스 카드의 두 톤 아이콘(면 primary-soft + 선 primary)과 첫 화면 캐릭터 옆 반짝임 (STYLE_GUIDE 6장)
// 모두 장식이라 aria-hidden. 뜻은 옆 제목·설명 글자가 전달한다
import type { ReactNode } from "react";

import type { IconProps } from "@/components/ui/LineIcon";
import type { ParticipationIconName } from "@/content/event";
import type { CourseValue } from "@/lib/application/constants";

type DuotoneIconProps = IconProps & {
  children: ReactNode;
};

// 48 칸에 그리는 두 톤 아이콘 틀 — 선은 글자 색(currentColor), 면은 각 도형에 fill-primary-soft로 칠한다
function DuotoneIcon({ className, children }: DuotoneIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

/** 학사모 (학년과 코스 고르기) */
export function GraduationCapIcon({ className }: IconProps) {
  return (
    <DuotoneIcon className={className}>
      <path d="M14 22v8c0 3 4.5 6 10 6s10-3 10-6v-8" className="fill-primary-soft" />
      <path d="M24 10 42 18 24 26 6 18Z" className="fill-primary-soft" />
      <path d="M42 18v11" />
      <circle cx="42" cy="32" r="2" className="fill-current" />
    </DuotoneIcon>
  );
}

/** 펼친 책 (하루 한 지문 읽기) */
export function OpenBookIcon({ className }: IconProps) {
  return (
    <DuotoneIcon className={className}>
      <path d="M24 14c-5-4-12-4-18-2v24c6-2 13-2 18 2Z" className="fill-primary-soft" />
      <path d="M24 14c5-4 12-4 18-2v24c-6-2-13-2-18 2Z" className="fill-primary-soft" />
      <path d="M11 19c3-1 6-1 8 0M11 25c3-1 6-1 8 0M29 19c2-1 5-1 8 0M29 25c2-1 5-1 8 0" />
    </DuotoneIcon>
  );
}

/** 발자국 두 개 (발자국 7칸 채우기) */
export function FootprintsIcon({ className }: IconProps) {
  return (
    <DuotoneIcon className={className}>
      <ellipse cx="15" cy="31" rx="5" ry="8" className="fill-primary-soft" />
      <ellipse cx="33" cy="21" rx="5" ry="8" className="fill-primary-soft" />
      <g className="fill-current" stroke="none">
        <circle cx="11" cy="19" r="2" />
        <circle cx="15" cy="18" r="2" />
        <circle cx="19" cy="19" r="2" />
        <circle cx="29" cy="9" r="2" />
        <circle cx="33" cy="8" r="2" />
        <circle cx="37" cy="9" r="2" />
      </g>
    </DuotoneIcon>
  );
}

/** 둥근 얼굴의 작은 로봇 (소크라테스 AI 코스) */
export function RobotIcon({ className }: IconProps) {
  return (
    <DuotoneIcon className={className}>
      <path d="M24 14V9" />
      <circle cx="24" cy="7" r="2" className="fill-current" />
      <rect x="10" y="14" width="28" height="24" rx="12" className="fill-primary-soft" />
      <path d="M7 23v6M41 23v6" />
      <g className="fill-current" stroke="none">
        <circle cx="19" cy="25" r="2.5" />
        <circle cx="29" cy="25" r="2.5" />
      </g>
      <path d="M20 31c2 2 6 2 8 0" />
    </DuotoneIcon>
  );
}

/** 체크 표시 3줄이 있는 문서 (기출 문제 코스) */
export function ChecklistDocumentIcon({ className }: IconProps) {
  return (
    <DuotoneIcon className={className}>
      <rect x="10" y="6" width="28" height="36" rx="4" className="fill-primary-soft" />
      <path d="m15 16 2 2 4-4M25 16h8M15 24l2 2 4-4M25 24h8M15 32l2 2 4-4M25 32h8" />
    </DuotoneIcon>
  );
}

/** 펼친 책 + 물음표 말풍선 (읽고 이해한 내용 확인) */
export function BookQuestionIcon({ className }: IconProps) {
  return (
    <DuotoneIcon className={className}>
      <path d="M24 26c-4-3-10-3-16-1v16c6-2 12-2 16 1Z" className="fill-primary-soft" />
      <path d="M24 26c4-3 10-3 16-1v16c-6-2-12-2-16 1Z" className="fill-primary-soft" />
      <path d="M30 4h10a6 6 0 0 1 0 12h-6l-4 4v-4a6 6 0 0 1 0-12Z" className="fill-primary-soft" />
      <path d="M33 8.5a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.5 1-1.5 1.9" />
      <circle cx="35" cy="14.5" r="0.5" className="fill-current" />
    </DuotoneIcon>
  );
}

/** 캐릭터 옆 작은 반짝임 선 3개 */
export function SparkleLinesIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12 3v5M4 9l4 3M20 9l-4 3" />
    </svg>
  );
}

/** 참여 단계 문구(content)의 아이콘 이름 → 아이콘 */
export const PARTICIPATION_ICONS = {
  "graduation-cap": GraduationCapIcon,
  "open-book": OpenBookIcon,
  footprints: FootprintsIcon,
} as const satisfies Record<ParticipationIconName, (props: IconProps) => ReactNode>;

/** 코스 값(API 값) → 아이콘. 코스 목록은 신청 폼·API와 같은 COURSES 상수라 아이콘만 여기서 고른다 */
export const COURSE_ICONS = {
  socratic_ai: RobotIcon,
  past_exam: ChecklistDocumentIcon,
} as const satisfies Record<CourseValue, (props: IconProps) => ReactNode>;
