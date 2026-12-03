// 사이트 공통 문구·링크 — 헤더 앱 메뉴(상위·하위)·보조 링크·CTA, 푸터 링크·고지, 앱 링크, 기본 metadata
import type { ImageAsset } from "@/content/home";
import { GRADES } from "@/lib/application/constants";

export type NavigationItem = {
  href: string;
  label: string;
};

export const SITE_NAME = "천지문";

// 키보드 사용자가 헤더 메뉴를 건너뛰고 본문으로 가는 첫 링크. targetId는 layout의 <main> id
export const SKIP_LINK = {
  label: "본문 바로가기",
  targetId: "main-content",
} as const;

// 배포 주소 — 공유 미리보기(og:image·og:url)는 절대 URL이어야 해서 metadataBase로 쓴다
export const SITE_URL = "https://cheonjimun-landing-sand.vercel.app";

export const SITE_METADATA = {
  defaultTitle: "천지문 | 시선추적 기반 국어 비문학 학습 앱",
  titleTemplate: "%s | 천지문",
  description: "시선추적 기반 국어 비문학 학습 앱 천지문. 눈을 맞추면, 읽는 흐름이 보여요.",
  locale: "ko_KR",
} as const;

// 공유 미리보기 공통 값 — 하위 페이지가 openGraph를 정의하면 통째로 덮어써서(Next metadata 얕은 병합) 페이지마다 펼쳐 쓴다
export const SITE_OPEN_GRAPH = {
  siteName: SITE_NAME,
  locale: SITE_METADATA.locale,
  type: "website",
} as const;

// 공유 이미지 — `/`는 파일 규칙(app/opengraph-image.png + .alt.txt)으로 붙고, openGraph를 덮어쓰는 하위 페이지는 이 값을 직접 넣는다.
// alt는 app/opengraph-image.alt.txt와 같은 문구
export const SITE_SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "천지문 — 새 지문만 나오면, 왜 같은 실수를 할까요?",
} as const;

export const HOME_PATH = "/";

export const EVENT_PATH = "/event";

/** 없는 주소(404) 안내 — 탭 제목·제목·설명과 돌아갈 곳 두 개 */
export const NOT_FOUND = {
  metadataTitle: "페이지를 찾을 수 없어요",
  title: "찾는 페이지가 없어요",
  description: "주소가 바뀌었거나 없는 페이지예요.",
  primaryLink: { href: HOME_PATH, label: "홈으로" },
  secondaryLink: { href: EVENT_PATH, label: "7일 발자국 챌린지 보기" },
} as const;

// 헤더 앱 메뉴는 "홈" 말고는 실제 페이지가 없어, 두 페이지 사이 이동은 푸터 링크와 본문 CTA가 맡는다
export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { href: HOME_PATH, label: "서비스 소개" },
  { href: EVENT_PATH, label: "7일 발자국 챌린지" },
];

export type AppSubMenuItem = {
  id: string;
  label: string;
  /** 누르면 같은 열 아래로 학교급 → 학년 2단계 선택을 펼친다 (탐색 분야) */
  hasGradeSteps?: boolean;
};

export type SchoolLevel = {
  id: string;
  label: string;
  grades: readonly string[];
};

// 학년 라벨은 신청 폼과 같은 GRADES에서 가져와 글자를 맞춘다. API 값(M1 등)은 메뉴에 쓰지 않는다
function getGradeLabels(valuePrefix: string): string[] {
  return GRADES.filter((grade) => grade.value.startsWith(valuePrefix)).map((grade) => grade.label);
}

/** 탐색 분야 아래 학교급 → 학년 묶음 (메뉴 전용 구조, SPEC 5장) */
export const SCHOOL_LEVELS: readonly SchoolLevel[] = [
  { id: "middle", label: "중학교", grades: getGradeLabels("M") },
  { id: "high", label: "고등학교", grades: getGradeLabels("H") },
];

export type AppMenuItem = {
  id: string;
  label: string;
  /** 실제로 이동하는 메뉴만 가진다. 없으면 누를 때 "준비 중" 안내를 띄운다 */
  href?: string;
  /** 데스크톱 펼침 메뉴에서 이 메뉴 열에 세로로 놓이는 하위 메뉴 */
  subItems: readonly AppSubMenuItem[];
};

/** 헤더의 앱 메뉴(상위·하위) — "홈"만 `/`로 이동하고 나머지는 준비 중 안내를 띄운다 (SPEC 5장) */
export const APP_MENU = {
  label: "앱 메뉴",
  items: [
    { id: "home", label: "홈", href: HOME_PATH, subItems: [] },
    {
      id: "journey",
      label: "나의 여정",
      subItems: [
        { id: "journey-forest", label: "나의 숲" },
        { id: "journey-growth", label: "나의 성장" },
        { id: "journey-study-direction", label: "학습 방향" },
        { id: "journey-quest", label: "퀘스트" },
        { id: "journey-challenge", label: "챌린지" },
      ],
    },
    {
      id: "explore",
      label: "탐색",
      subItems: [
        { id: "explore-humanities", label: "인문", hasGradeSteps: true },
        { id: "explore-society", label: "사회", hasGradeSteps: true },
        { id: "explore-science", label: "과학", hasGradeSteps: true },
        { id: "explore-technology", label: "기술", hasGradeSteps: true },
        { id: "explore-art", label: "예술", hasGradeSteps: true },
        { id: "explore-convergence", label: "융합", hasGradeSteps: true },
      ],
    },
    { id: "group", label: "그룹", subItems: [{ id: "group-mine", label: "나의 그룹" }] },
    { id: "ranking", label: "랭킹", subItems: [{ id: "ranking-mine", label: "나의 랭킹" }] },
    {
      id: "shop",
      label: "상점",
      subItems: [
        { id: "shop-decoration", label: "꾸미기" },
        { id: "shop-study-help", label: "학습 도움" },
      ],
    },
    {
      id: "profile",
      label: "내 정보",
      subItems: [
        { id: "profile-profile", label: "프로필" },
        { id: "profile-study-info", label: "학습 정보" },
        { id: "profile-membership", label: "멤버십" },
        { id: "profile-friends", label: "친구 관리" },
        { id: "profile-settings", label: "설정" },
      ],
    },
  ] satisfies readonly AppMenuItem[],
  // `/`에서만 이 메뉴를 현재 페이지로 표시한다
  currentItemId: "home",
} as const;

/** 헤더 CTA 왼쪽의 작은 보조 링크 — 기능이 없어 누르면 메뉴와 같은 준비 중 안내를 띄운다 (SPEC 5장) */
export const HEADER_UTILITY_LINKS = {
  label: "계정·문의",
  items: [
    { id: "login", label: "로그인" },
    { id: "sign-up", label: "회원가입" },
    { id: "contact", label: "문의하기" },
  ],
} as const;

// 실제 페이지가 없는 메뉴·보조 링크를 누르면 잠깐 보여주는 안내
export const UNAVAILABLE_MENU_NOTICE = "준비 중인 메뉴예요";

// 헤더 로고 링크 — 사라지는 플로팅 버튼의 포커스를 문서 처음으로 옮길 때 쓴다
export const SITE_LOGO_ID = "site-logo";

/** 오른쪽 아래 플로팅 버튼 — 챗봇은 기능이 없어 준비 중 안내를 띄우고, 맨 위로는 `/`에서만 (SPEC 5장) */
export const FLOATING_ACTIONS = {
  chatbot: {
    label: "천지문 챗봇",
    // 1024 미만 원 위 작은 라벨(장식, 버튼 이름은 label)
    mobileLabel: "챗봇",
    closeLabel: "챗봇 닫기",
    // 원형으로 자른 캐릭터 얼굴. 버튼 이름이 뜻을 전달하므로 장식
    image: { src: "/images/chatbot-face.webp", alt: "", width: 256, height: 256 } satisfies ImageAsset,
  },
  scrollTopLabel: "맨 위로",
};

export const DEMO_NOTICE = "과제용 데모이며 신청 정보는 저장되지 않습니다.";

// 앱 스토어 — 앱 받기 선택 창(AppDownloadMenu)과 푸터 링크가 함께 쓴다. Google Play는 SPEC 1장 과제지 제공 링크
export const APP_STORES = [
  {
    id: "google-play",
    label: "Google Play",
    platform: "Android",
    href: "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun&gl=kr",
  },
  {
    id: "app-store",
    label: "App Store",
    platform: "iPhone · iPad",
    href: "https://apps.apple.com/kr/app/%EC%B2%9C%EC%A7%80%EB%AC%B8/id6813396026",
  },
] as const;

export type AppStoreId = (typeof APP_STORES)[number]["id"];

// 앱 받기 선택 창 문구 — 제목·설명은 768 미만 바텀시트에만 보인다(팝오버는 항목만)
export const APP_DOWNLOAD_MENU = {
  title: "천지문 앱 받기",
  description: "사용하는 기기의 스토어를 선택해 주세요.",
  closeLabel: "닫기",
} as const;

// 새 탭으로 열리는 링크 뒤에 붙이는 숨김 안내
export const NEW_TAB_NOTICE = "(새 탭에서 열림)";

/** 헤더 CTA — `/event`에서는 같은 페이지 신청 폼으로, 그 밖에서는 앱 받기 선택 창(스토어 고르기)을 연다 (SPEC 5장) */
export const HEADER_CTA = {
  app: { label: "앱으로 시작하기" },
  apply: { label: "챌린지 참여하기" },
} as const;
