// 사이트 공통 문구·링크 — 헤더 메뉴, CTA, 푸터 고지, 앱 링크, 기본 metadata

export type NavigationItem = {
  href: string;
  label: string;
};

export const SITE_NAME = "천지문";

export const SITE_METADATA = {
  defaultTitle: "천지문 | 시선추적 기반 국어 비문학 학습 앱",
  titleTemplate: "%s | 천지문",
  description: "시선추적 기반 국어 비문학 학습 앱 천지문. 눈을 맞추면, 읽는 흐름이 보여요.",
} as const;

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { href: "/", label: "서비스 소개" },
  { href: "/event", label: "7일 발자국 챌린지" },
];

export const HEADER_CTA: NavigationItem = {
  href: "/event",
  label: "챌린지 참여하기",
};

export const DEMO_NOTICE = "과제용 데모이며 신청 정보는 저장되지 않습니다.";

// SPEC 1장: 과제지에서 제공한 Google Play 링크
export const APP_STORE_LINK: NavigationItem = {
  href: "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun&gl=kr",
  label: "Google Play",
};
