// 사이트 공통 문구·링크 — 헤더 앱 메뉴·CTA, 푸터 링크·고지, 앱 링크, 기본 metadata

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

export const HOME_PATH = "/";

export const EVENT_PATH = "/event";

// 헤더 앱 메뉴는 표시용이라 두 페이지 사이 이동은 푸터 링크와 본문 CTA가 맡는다
export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { href: HOME_PATH, label: "서비스 소개" },
  { href: EVENT_PATH, label: "7일 발자국 챌린지" },
];

/** 헤더의 앱 메뉴 — 앱 하단 메뉴를 보여주는 표시용이라 누를 수 없다 (SPEC 5장) */
export const APP_MENU = {
  label: "앱 메뉴",
  items: [
    { id: "home", label: "홈" },
    { id: "explore", label: "탐색" },
    { id: "group", label: "그룹" },
    { id: "ranking", label: "랭킹" },
    { id: "shop", label: "상점" },
    { id: "profile", label: "내정보" },
  ],
  // `/`에서만 이 메뉴를 현재 페이지로 표시한다
  currentItemId: "home",
} as const;

export const DEMO_NOTICE = "과제용 데모이며 신청 정보는 저장되지 않습니다.";

// SPEC 1장: 과제지에서 제공한 Google Play 링크
export const APP_STORE_LINK: NavigationItem = {
  href: "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun&gl=kr",
  label: "Google Play",
};

// 새 탭으로 열리는 링크 뒤에 붙이는 숨김 안내
export const NEW_TAB_NOTICE = "(새 탭에서 열림)";

/** 헤더 CTA — `/event`에서는 같은 페이지 신청 폼으로, 그 밖에서는 앱(Google Play)으로 보낸다 (SPEC 5장) */
export const HEADER_CTA = {
  app: { href: APP_STORE_LINK.href, label: "앱으로 시작하기" },
  apply: { label: "챌린지 참여하기" },
} as const;
