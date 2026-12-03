// `/` 서비스 랜딩 문구·목록·이미지 정보 — 랜딩 시안 문구 그대로 (SPEC 5-1, 외부 근거 출처는 SPEC 3장, 이미지 alt는 STYLE_GUIDE 8장)
import {
  APPLY,
  APPLY_SECTION_ID,
  EVENT_HERO,
  FOOTPRINT_DAY_COUNT,
  REWARD_MILESTONES,
  type RewardIconName,
} from "@/content/event";
import { EVENT_PATH, type NavigationItem } from "@/content/site";

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** 리포트 예시 지문의 한 줄. mark가 있으면 그 줄 전체가 표시 구간이다 */
// 리포트 예시 지문 한 줄. isFixation: 시선이 머문 구간(줄 전체 형광)
export type ReportLine = {
  id: string;
  text: string;
  isFixation?: boolean;
};

/** 강조(primary)할 부분이 있는 한 줄. 줄 사이는 <br />로 잇는다 */
export type HighlightedLine = {
  id: string;
  before?: string;
  highlight?: string;
  after?: string;
};

/** 아이콘(장식) + 글자 항목. 아이콘 이름은 components/home/home-icons.tsx의 HOME_ICONS 키 */
export type HomeIconName =
  | "document"
  | "pencil"
  | "puzzle"
  | "chart"
  | "search"
  | "rewind"
  | "note"
  | "seed"
  | "book"
  | "flame"
  | "trophy"
  | "folder"
  | "school"
  | "medal";

export type IconTextItem = {
  id: string;
  icon: HomeIconName;
  title: string;
  description: string;
};

// 수치 출처 — ⓘ 말풍선(SourceInfo)에 "출처: 매체 — 기사 제목 (날짜)"로 보인다. 기사 주소가 있으면 제목이 새 탭 링크
export type SourceReference = {
  outlet: string;
  title?: string;
  date?: string;
  href?: string;
};

// 첫 화면 1장 수치 — 1024 미만 작은 카드에는 설명 대신 짧은 보조 글(mobileDescription)을 쓴다
export type SlideStat = IconTextItem & {
  mobileDescription: string;
};

// 화면 2·3으로 가는 첫 화면 버튼과 각 화면 id가 같은 값을 쓰도록 상수로 둔다
export const FEATURES_SECTION_ID = "features";
export const EYE_TRACKING_SECTION_ID = "eye-tracking";

// 캐릭터 일러스트(직접 만든 시안). 쓰는 곳마다 장식이라 alt는 비운다 (STYLE_GUIDE 8장)
const CHARACTER_IMAGE = {
  src: "/images/character-reading.webp",
  alt: "",
  width: 788,
  height: 712,
} satisfies ImageAsset;

export const LOGO_CHARACTER_IMAGE = CHARACTER_IMAGE;

// `/` 첫 화면 1장만 캐릭터와 반짝이를 나눈 두 장을 같은 자리에 겹쳐, 캐릭터만 흔든다. 겹치면 CHARACTER_IMAGE와 같은 모습
const SWAYING_CHARACTER_IMAGES = {
  body: { src: "/images/character-body.webp", alt: "", width: 788, height: 712 } satisfies ImageAsset,
  sparkles: { src: "/images/character-sparkles.webp", alt: "", width: 788, height: 712 } satisfies ImageAsset,
};

/* 화면 1 — 첫 화면 캐러셀 */

export const HOME_CAROUSEL = {
  label: "천지문 소개와 진행 중인 이벤트",
  previousLabel: "이전 장 보기",
  nextLabel: "다음 장 보기",
  // 1장에서 2장(챌린지)으로 바로 넘기는 칩. 화살표(→)는 장식이라 컴포넌트에서 aria-hidden으로 붙인다
  shortcutLabel: "진행 중: 7일 발자국 챌린지",
  // 1024 미만 장 위 점 표시(tablist) 이름(화면 낭독기)
  tabListLabel: "첫 화면 장 고르기",
  // 1024 미만 처음 한 번 보이는 손가락 스와이프 안내. 화살표(←)는 문구 일부라 화면에 그대로 보인다
  swipeGuideLabel: "← 밀어서 진행 중 이벤트 보기",
  // 같은 안내를 화면 낭독기에는 캐러셀 안 숨김 문장으로 한 번만 전한다
  swipeGuideScreenReaderText: "옆으로 넘기면 진행 중 이벤트를 볼 수 있어요",
};

export const SERVICE_SLIDE = {
  // 1024 미만 장 위 점(tab) 이름
  tabLabel: "서비스 소개",
  id: "service",
  name: "서비스 소개",
  tag: "수능 국어 비문학 · 시선추적 학습",
  titleLines: [
    { id: "line-1", before: "새 지문만 나오면," },
    { id: "line-2", before: "왜 ", highlight: "같은 실수", after: "를 할까요?" },
  ] satisfies HighlightedLine[],
  descriptionLines: ["기출 지문을 읽고, 어디서 멈췄는지", "어떤 문장을 다시 읽었는지 확인해 보세요."],
  bubbleLines: ["어느 문장을", "다시 읽었을까요?"],
  character: SWAYING_CHARACTER_IMAGES,
  // 휴대폰 안 — 캡처 대신 직접 그린 시선 분석 리포트 예시. 화면 낭독기에는 label 한 문장으로 전달한다 (STYLE_GUIDE 6장)
  report: {
    label:
      "시선 분석 리포트 예시 화면: '국내에서 생산된 모든 재화와'에 시선이 오래 머물렀고, '일정 기간 동안'을 다시 읽음",
    exampleTag: "예시 화면",
    title: "시선 분석 리포트",
    // 줄바꿈 위치를 고정해(줄마다 nowrap) 화면 폭과 상관없이 같은 모양이다.
    // 시선이 머문 구간을 한 줄에 온전히 두고(가장 긴 줄), 나머지는 그보다 조금 짧게 고르게 나눴다
    lines: [
      { id: "line-1", text: "GDP는 한 나라의" },
      { id: "line-2", text: "경제 규모를 나타내는" },
      { id: "line-3", text: "지표로, 일정 기간 동안" },
      { id: "line-4", text: "국내에서 생산된 모든 재화와", isFixation: true },
      { id: "line-5", text: "서비스의 가치를 합한" },
      { id: "line-6", text: "것이다. 이를 통해 경제의" },
      { id: "line-7", text: "성장 정도를 알 수 있다." },
    ] satisfies ReportLine[],
    rereadLabel: "다시 읽은 구간",
    fixationLabel: "시선이 머문 구간",
  },
  // 화살표(→, ↓)는 장식이라 컴포넌트에서 aria-hidden으로 붙인다
  // 누르면 앱 받기 선택 창(스토어 고르기)이 열린다
  primaryCta: { label: "앱에서 오늘의 지문 읽기" },
  secondaryCta: { href: `#${EYE_TRACKING_SECTION_ID}`, label: "리포트 예시 보기" } satisfies NavigationItem,
  moreLink: { href: `#${FEATURES_SECTION_ID}`, label: "학습 방법 살펴보기" } satisfies NavigationItem,
  stats: [
    {
      id: "passages",
      icon: "document",
      title: "600여 편",
      description: "고3 비문학 기출 지문",
      mobileDescription: "기출 지문",
    },
    { id: "questions", icon: "pencil", title: "2,300여 개", description: "기출 문항", mobileDescription: "기출 문항" },
    {
      id: "fields",
      icon: "puzzle",
      title: "6개 영역",
      description: "인문·사회·과학·기술·예술·융합",
      mobileDescription: "인문~융합",
    },
  ] satisfies SlideStat[],
  // 수치 띠·카드 오른쪽 아래 작은 글 + ⓘ. 출처는 말풍선 안에 둔다 (SPEC 3장)
  source: {
    label: "2026.10 출시 기준",
    buttonLabel: "수치 출처 보기",
    reference: {
      outlet: "전자신문",
      title: "비주얼캠프, 시선추적 기반 수능 국어 비문학 학습 앱 '천지문' 정식 출시",
      date: "2026.10.20",
      href: "https://www.etnews.com/20261020000333",
    } satisfies SourceReference,
  },
};

// 보상 계단의 보상 날 아래 [보상 아이콘 + "획득!"]. 보상 날·아이콘은 REWARD_MILESTONES에서 가져와, 아래 띠와 같은 아이콘이다.
// 보상 내용은 아래 띠에 있어 계단에서는 아이콘으로만 보여주고, 화면 낭독기 이름(stairs.label)에는 자세히 적는다
const REWARD_STAIR_CAPTION = "획득!";

export type RewardStairStep = {
  day: number;
  dayLabel: string;
  // 보상 날에만 있다
  reward?: { icon: RewardIconName; caption: string };
};

const REWARD_STAIR_STEPS: RewardStairStep[] = Array.from({ length: FOOTPRINT_DAY_COUNT }, (_, index) => {
  const day = index + 1;
  const milestone = REWARD_MILESTONES.find((item) => item.day === day);
  return {
    day,
    dayLabel: `${day}일`,
    reward: milestone && { icon: milestone.icon, caption: REWARD_STAIR_CAPTION },
  };
});

export const CHALLENGE_SLIDE = {
  id: "challenge",
  // 1024 미만 장 위 점(tab) 이름
  tabLabel: "진행 중 이벤트",
  name: EVENT_HERO.title,
  tag: "진행 중인 이벤트 · 하루 한 지문",
  title: EVENT_HERO.title,
  description: EVENT_HERO.description,
  primaryCta: { href: `${EVENT_PATH}#${APPLY_SECTION_ID}`, label: "지금 신청하기" } satisfies NavigationItem,
  secondaryCta: { href: EVENT_PATH, label: "챌린지 자세히 보기" } satisfies NavigationItem,
  // /event 신청 설명은 줄 배열(1024 미만 줄바꿈)이라 여기서는 한 문장으로 잇는다
  demoNotice: APPLY.description.join(" "),
  // 1~7일 보상 계단 — 화면 낭독기에는 label 한 문장으로 전달한다 (STYLE_GUIDE 6장)
  stairs: {
    label: "7일 발자국: 3일차 씨앗 10개, 5일차 불꽃 복원권 2장, 7일 완주 보상",
    steps: REWARD_STAIR_STEPS,
  },
  // 보상은 /event와 같은 데이터를 쓴다 (SPEC 4장, 예시)
  rewards: REWARD_MILESTONES,
  // 1024 미만 작은 카드의 짧은 보상 글(줄 단위). 데스크톱 띠·화면 낭독기 문장은 rewards·stairs.label 그대로
  mobileRewardLines: {
    "day-3": ["씨앗 10개"],
    "day-5": ["복원권 2장"],
    "day-7": ["씨앗 15개 +", "한정 테두리"],
  } as Record<string, readonly string[]>,
  rewardNotice: "보상은 이벤트 예시예요.",
};

/* 화면 2 — 천지문은 이렇게 도와드려요 */

// 카드마다 그리는 미니 화면이 다르므로 id를 정해 둔다 (FeaturesSection의 미니 화면 맵 키)
export type FeatureId = "practice" | "explanation" | "record";

export type FeatureCardContent = {
  id: FeatureId;
  number: string;
  title: string;
  descriptionLines: readonly string[];
};

export const FEATURES = {
  tag: "천지문은 이렇게 도와드려요",
  titleLines: [
    { id: "line-1", before: "기출과 해설, ", highlight: "내 읽기 기록", after: "까지 한 번에" },
  ] satisfies HighlightedLine[],
  cards: [
    {
      id: "practice",
      number: "01",
      title: "기출 읽고 문제 풀기",
      descriptionLines: ["학평·평가원 기출 지문을", "원하는 제재로 골라요."],
    },
    {
      id: "explanation",
      number: "02",
      title: "선택지별 해설 확인",
      descriptionLines: ["내가 고른 답이 왜 맞고", "틀렸는지 확인해요."],
    },
    {
      id: "record",
      number: "03",
      title: "내 읽기 기록",
      descriptionLines: ["읽은 시간과 오래 머문 문단을", "문단별로 살펴봐요."],
    },
  ] satisfies FeatureCardContent[],
  // 미니 화면의 수치는 모두 예시 값이다 (SPEC 3장 표현 규칙)
  caption: "학습 화면 예시",
  // 768 미만 가로 넘김 목록 — 목록 이름(화면 낭독기), 점 이름
  listLabel: "천지문 기능 카드 3장, 옆으로 넘겨 볼 수 있어요",
  getCardDotLabel: (cardNumber: number) => `${cardNumber}번째 카드`,
};

// 768 미만 가로 넘김 목록(기능 카드·시선추적 단계) 아래 안내
export const SWIPE_HINT = "옆으로 넘겨 보세요";

export const PRACTICE_MINI = {
  fields: ["인문", "사회", "과학"],
  selectedField: "인문",
  buttonLabel: "다 읽었어요",
};

export type ChoiceExplanation = {
  id: string;
  isCorrect: boolean;
  title: string;
  description: string;
};

export const EXPLANATION_MINI = {
  title: "선택지 해설",
  choices: [
    { id: "choice-1", isCorrect: true, title: "① 정답 선택지", description: "지문 내용과 일치합니다." },
    { id: "choice-2", isCorrect: false, title: "② 오답 선택지", description: "지문에서 그렇게 말하지 않습니다." },
    { id: "choice-3", isCorrect: false, title: "③ 오답 선택지", description: "2문단의 조건을 놓쳤어요." },
  ] satisfies ChoiceExplanation[],
};

// 막대 길이는 컴포넌트의 폭 클래스 맵에서 고른다
export type ParagraphShare = 40 | 60;

export const READING_RECORD_MINI = {
  stats: [
    { id: "reading-time", label: "읽기 시간", value: "10분" },
    { id: "rereading", label: "되돌아 읽기", value: "45%" },
  ],
  paragraphs: [
    { id: "paragraph-1", label: "1문단 · 6분", share: 60 },
    { id: "paragraph-2", label: "2문단 · 4분", share: 40 },
  ] satisfies { id: string; label: string; share: ParagraphShare }[],
  gazeTitle: "나의 시선 지표들은 어떨까요?",
  gazeMetrics: ["시선 고정 8회", "시선 이동 4회", "평균 시선 고정 시간 250ms", "읽기 속도 분당 500단어"],
};

/* 화면 3 — 시선추적은 이렇게 동작해요 */

export type EyeTrackingStep = {
  id: string;
  number: string;
  title: string;
  // 세 캡처 모두 카드 줄 높이가 맞도록 파일 자체를 5:4(720×576)로 잘라 두었다
  image: ImageAsset;
  caption?: string;
};

export const EYE_TRACKING = {
  tag: "시선추적은 이렇게 동작해요",
  titleLines: [
    { id: "line-1", before: "별도 장비 없이, ", highlight: "휴대폰 전면 카메라", after: "로" },
  ] satisfies HighlightedLine[],
  // 1024 미만은 줄마다 나눠 보여 준다(데스크톱은 한 문장)
  description: ["지문을 읽는 동안 시선이 머문 위치와 시간,", "다시 읽은 구간을 문단 단위로 기록해요."],
  steps: [
    {
      id: "eye-contact",
      number: "1",
      title: "눈 맞추기",
      image: {
        src: "/images/eye-contact-ready.webp",
        alt: "아이컨택 준비 화면: 휴대폰을 눈높이에 두고 시선을 맞추는 안내",
        width: 720,
        height: 576,
      },
    },
    {
      id: "reading",
      number: "2",
      title: "지문 읽고 풀기",
      image: {
        src: "/images/reading-passage-top.webp",
        alt: "시선 추적 중 표시와 함께 지문 첫 문단이 보이는 화면",
        width: 720,
        height: 576,
      },
    },
    {
      id: "report",
      number: "3",
      title: "리포트 확인",
      image: {
        src: "/images/result-paragraphs.webp",
        alt: "학습 결과: 읽기 시간과 문단별로 오래 머문 비율 (예시)",
        width: 720,
        height: 576,
      },
      // 캡처 속 수치를 바꾼 예시 값이라 반드시 함께 표기한다 (STYLE_GUIDE 8장)
      caption: "결과 화면은 예시예요.",
    },
  ] satisfies EyeTrackingStep[],
  // 768 미만 가로 넘김 목록 — 목록 이름(화면 낭독기), 점 이름
  stepListLabel: "시선추적 3단계, 옆으로 넘겨 볼 수 있어요",
  getStepDotLabel: (stepNumber: number) => `${stepNumber}단계`,
  reportTitle: "리포트에서 확인할 수 있어요",
  reportItems: [
    {
      id: "dwell-time",
      icon: "chart",
      title: "문단별 시선 체류 시간",
      description: "어느 문단에 시선이 오래 머물렀는지 막대그래프로 봐요.",
    },
    {
      id: "key-sentences",
      icon: "search",
      title: "핵심 문장 3가지 비교",
      description: "내가 고른 문장 · 정답 근거 문장 · 가장 오래 본 문장을 나란히 봐요.",
    },
    {
      id: "rereading",
      icon: "rewind",
      title: "다시 읽은 구간",
      description: "돌아가 읽은 곳이 어디였는지 문단 단위로 남아요.",
    },
  ] satisfies IconTextItem[],
};

/* 화면 4 — 왜 천지문으로 학습할까요? */

export type ApplyStep = {
  id: string;
  icon: HomeIconName;
  lines: readonly string[];
};

export const APPLY_LEARNING = {
  tag: "왜 천지문으로 학습할까요?",
  titleLines: [
    { id: "line-1", before: "해설에서 배운 것을," },
    { id: "line-2", highlight: "내 읽기", after: "에 적용할 수 있도록" },
  ] satisfies HighlightedLine[],
  // 1024 미만은 줄마다 나눠 보여 준다(데스크톱은 한 문장)
  description: ["내가 놓친 부분을 확인하고,", "다음 지문에서 점검할 기준을 찾아요."],
  character: CHARACTER_IMAGE,
  flowTitle: "핵심 문장을 다르게 골랐다면?",
  flowSteps: [
    { id: "compare", icon: "note", lines: ["정답 문장·", "해설 비교"] },
    { id: "check-record", icon: "search", lines: ["내 읽기", "기록 확인"] },
    { id: "apply-next", icon: "seed", lines: ["다음 지문에", "적용"] },
  ] satisfies ApplyStep[],
  notice: "시선 기록은 정오답·해설과 함께 살펴보는 학습 자료예요.",
  habitTitleLines: [
    { id: "line-1", before: "오늘의 한 지문을 내일도 이어가도록, ", highlight: "읽는 습관도 차곡차곡" },
  ] satisfies HighlightedLine[],
  habits: [
    {
      id: "daily-passage",
      icon: "book",
      title: "오늘의 지문",
      description: "매일 새로운 기출 지문으로 꾸준히 읽어요.",
    },
    {
      id: "streak-flame",
      icon: "flame",
      title: "연속 학습 불꽃",
      description: "매일 학습을 이어가는 습관을 만들어요.",
    },
    {
      id: "seed-challenge",
      icon: "trophy",
      title: "씨앗과 챌린지",
      description: "작은 미션을 완료하며 학습을 이어가요.",
    },
  ] satisfies IconTextItem[],
};

/* 화면 5 — 천지문을 만든 기술 */

// 설명이 줄 배열이면 1024 미만에서만 그 지점에서 줄을 나눈다(데스크톱은 한 문장)
export type TechnologyAchievement = Omit<IconTextItem, "description"> & {
  description: string | readonly string[];
};

export const TECHNOLOGY = {
  tag: "천지문을 만든 기술",
  titleLines: [{ id: "line-1", before: "시선추적 전문기업 ", highlight: "비주얼캠프" }] satisfies HighlightedLine[],
  achievements: [
    { id: "assessment-data", icon: "folder", title: "30만 명+", description: "누적 문해력 평가 데이터" },
    {
      id: "institutions",
      icon: "school",
      title: "1,500여 곳",
      description: ["문해력 솔루션 공급 교육기관", "(초·중·고 500여 곳 포함)"],
    },
    { id: "award", icon: "medal", title: "최우수상", description: "MWC 2021 글로모어워즈 모바일 시선추적 상용화" },
  ] satisfies TechnologyAchievement[],
  // 비주얼캠프 실적이 천지문 실적처럼 보이지 않게 같은 화면에 붙인다 (SPEC 3장)
  // 1024 미만은 "실적이며," 뒤에서 줄을 나눈다(데스크톱은 이어서 한 문장). 출처는 끝의 ⓘ 말풍선 안
  notice: {
    firstLine: "비주얼캠프 문해력 솔루션 전체 실적이며,",
    rest: "천지문 이용자·성적 개선 인원과는 다릅니다.",
    sourceButtonLabel: "실적 출처 보기",
    // 기사 주소가 확인되지 않아 매체명만 둔다
    source: { outlet: "동행일보, ITWorld" } satisfies SourceReference,
  },
};

export const FINAL_CTA = {
  title: "오늘 한 지문, 내 읽기부터 확인해 볼까요?",
  description: "앱 다운로드 · 7일 발자국 챌린지 신청",
  character: CHARACTER_IMAGE,
  // 누르면 앱 받기 선택 창(스토어 고르기)이 열린다
  appCta: { label: "앱 받기" },
  challengeCta: { href: `${EVENT_PATH}#${APPLY_SECTION_ID}`, label: "챌린지 신청" } satisfies NavigationItem,
};
