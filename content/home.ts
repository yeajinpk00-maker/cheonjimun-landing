// `/` 서비스 랜딩 문구·목록·이미지 정보 (SPEC 5-1, 이미지 alt는 STYLE_GUIDE 8장)
import type { NavigationItem } from "@/content/site";
import { GRADES } from "@/lib/application/constants";

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ReadingStep = {
  id: string;
  number: string;
  name: string;
  title: string;
  description: string;
  // 세 캡처 모두 카드 줄 높이가 맞도록 파일 자체를 5:4(720×576)로 잘라 두었다
  image: ImageAsset;
  caption?: string;
};

export type TitledItem = {
  id: string;
  title: string;
  description: string;
};

export const HERO = {
  label: "천지문 · 시선추적 기반 국어 비문학 학습 앱",
  // 모든 폭에서 쉼표 뒤에서 줄을 바꾸도록 줄 단위로 둔다 (HeroSection에서 <br />로 잇는다)
  titleLines: ["눈을 맞추면,", "읽는 흐름이 보여요"],
  description: "중1부터 고3까지, 비문학 지문을 읽는 동안 어느 문단에 오래 머물렀는지 확인해요.",
  image: {
    src: "/images/reading-tracking.webp",
    alt: "천지문 앱에서 '시선 추적 중' 상태로 비문학 지문을 읽는 화면",
    width: 720,
    height: 1410,
  } satisfies ImageAsset,
};

export const READING_FLOW_SECTION_ID = "how";

export const HERO_EVENT_CARD = {
  label: "하루 한 지문",
  title: "7일 발자국 챌린지",
  description: "일주일 동안 나만의 읽는 흐름 만들기",
  // 화살표(→)는 장식이라 HeroEventCard에서 aria-hidden으로 붙인다
  primaryCta: { href: "/event", label: "챌린지 참여하기" } satisfies NavigationItem,
  secondaryCta: { href: `#${READING_FLOW_SECTION_ID}`, label: "천지문 알아보기" } satisfies NavigationItem,
};

export const READING_FLOW = {
  label: "읽는 흐름",
  title: "세 단계로 내 읽기를 돌아봐요",
};

export const READING_STEPS: readonly ReadingStep[] = [
  {
    id: "eye-contact",
    number: "01",
    name: "눈 맞추기",
    title: "화면의 점을 바라봐요",
    description: "밝은 곳에서 휴대폰을 눈높이에 두고 시선을 맞춰요.",
    image: {
      src: "/images/eye-contact-ready.webp",
      alt: "아이컨택 준비 화면: 휴대폰을 눈높이에 두고 시선을 맞추는 안내",
      width: 720,
      height: 576,
    },
  },
  {
    id: "reading",
    number: "02",
    name: "지문 읽기",
    title: "'시선 추적 중'으로 읽어요",
    description: "평소처럼 지문을 읽고 문제를 풀면 돼요.",
    image: {
      src: "/images/reading-passage-top.webp",
      alt: "시선 추적 중 표시와 함께 지문 첫 문단이 보이는 화면",
      width: 720,
      height: 576,
    },
  },
  {
    id: "review",
    number: "03",
    name: "다시 보기",
    title: "오래 머문 문단을 살펴봐요",
    description: "어느 문단을 오래 읽었는지 확인하고 다시 읽어요.",
    image: {
      src: "/images/result-paragraphs.webp",
      alt: "학습 결과: 읽기 시간과 문단별로 오래 머문 비율 (예시)",
      width: 720,
      height: 576,
    },
    caption: "결과 화면은 예시예요.",
  },
];

export const STUDY_MODE = {
  label: "학습 방식",
  title: "AI와 함께, 또는 기출로",
  image: {
    src: "/images/study-mode-select.webp",
    // 두 방식의 설명을 텍스트 카드 대신 이 캡처가 전달하므로 alt에 설명까지 담는다 (STYLE_GUIDE 8장)
    alt: "학습 방식 선택 화면: 소크라테스 AI 학습(AI와 지문을 같이 읽고 문제를 풀어요)과 기출 문제 학습(지문을 읽고 바로 문제를 풀어요) 중 하나를 고른다",
    width: 720,
    height: 500,
  } satisfies ImageAsset,
};

export const PASSAGE = {
  label: "지문",
  title: "중1부터 고3까지, 분야별 지문",
  description: "학년과 분야, 글자 수와 문항 수를 보고 나에게 맞는 글을 골라요.",
};

export type PassageFilterGroup = {
  id: string;
  label: string;
  options: readonly string[];
  selectedOption: string;
};

const ALL_OPTION = "전체";

/** 앱 "내게 맞는 글 찾기" 필터 — 누를 수 없는 표시용 예시라 각 그룹은 "전체"만 선택된 상태로 그린다 */
export const PASSAGE_FILTER = {
  title: "내게 맞는 글 찾기",
  // 선택 상태를 색만이 아니라 스크린리더에도 전달하는 숨김 글자
  selectedLabel: "선택됨",
  groups: [
    {
      id: "field",
      label: "분야",
      options: [ALL_OPTION, "인문", "사회", "과학", "기술", "예술", "융합"],
      selectedOption: ALL_OPTION,
    },
    {
      id: "grade",
      label: "학년",
      options: [ALL_OPTION, ...GRADES.map((grade) => grade.label)],
      selectedOption: ALL_OPTION,
    },
    {
      id: "source",
      label: "출처",
      options: [ALL_OPTION, "학평", "평가원", "생성"],
      selectedOption: ALL_OPTION,
    },
  ] satisfies PassageFilterGroup[],
};

export const HABIT = {
  label: "꾸준함",
  title: "읽는 습관은 발자국처럼 쌓여요",
  cta: { href: "/event", label: "7일 발자국 챌린지 보러 가기" } satisfies NavigationItem,
};

export const HABIT_ITEMS: readonly TitledItem[] = [
  { id: "weekly-footprint", title: "이번 주의 발자국", description: "하루 한 편씩, 일주일 7칸을 채워요." },
  { id: "attendance-flame", title: "출석 불꽃", description: "읽은 날마다 불꽃이 이어져요." },
  { id: "my-forest", title: "나의 숲", description: "지문을 끝낼 때마다 나무가 자라요." },
];
