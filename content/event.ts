// `/event` 7일 발자국 챌린지 문구·목록 (SPEC 4장·5-2·6장). 코스·학년 선택지는 lib/application/constants.ts
import type { ImageAsset } from "@/content/home";
import { DEMO_NOTICE, type NavigationItem } from "@/content/site";
import { NICKNAME_MAX_LENGTH, NICKNAME_MIN_LENGTH } from "@/lib/application/constants";

// `/event` 탭 제목·설명과 공유 미리보기 문구
export const EVENT_METADATA = {
  title: "7일 발자국 챌린지",
  description: "하루 한 지문, 일주일 동안 나만의 읽는 흐름 만들기",
} as const;

// 아이콘 모양은 컴포넌트(event-icons)가 그리고, 문구 쪽은 어떤 아이콘인지 이름만 고른다
export type ParticipationIconName = "graduation-cap" | "open-book" | "footprints";

export type ParticipationStep = {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: ParticipationIconName;
};

export type SummaryItem = {
  term: string;
  value: string;
};

// 아이콘 모양은 컴포넌트(reward-icons)가 그리고, 문구 쪽은 어떤 아이콘인지 이름만 고른다
export type RewardIconName = "seed" | "flame" | "frame";

export type RewardMilestone = {
  id: string;
  // 발자국 트랙에서 선물을 표시할 칸
  day: number;
  title: string;
  rewards: readonly string[];
  // 보상을 어디에 쓰는지 한 문장. `/event` 보상 카드에만 보이고 `/` 보상 띠에는 쓰지 않는다
  description: string;
  icon: RewardIconName;
};

// 첫 화면 "지금 신청하기" 링크와 신청 섹션 id가 같은 값을 쓰도록 상수로 둔다
export const APPLY_SECTION_ID = "apply";

// 첫 화면(휴대폰 옆)과 신청 완료 화면의 캐릭터 — 장식이라 alt는 비운다(뜻은 옆 글자가 전달) (STYLE_GUIDE 8장)
export const EVENT_CHARACTER_IMAGE = {
  src: "/images/character-reading.webp",
  alt: "",
  width: 788,
  height: 712,
} satisfies ImageAsset;

// 신청 화면 마스코트 — 같은 캔버스(718×864)의 두 레이어. 겹치면 책 더미 위에서 망원경을 든 캐릭터 한 장 (STYLE_GUIDE 8장)
// 책 더미는 고정하고 캐릭터(몸)만 흔든다. 둘 다 장식
export const APPLY_MASCOT_IMAGES = {
  body: { src: "/images/mascot-telescope-body.webp", alt: "", width: 718, height: 864 } satisfies ImageAsset,
  books: { src: "/images/mascot-telescope-books.webp", alt: "", width: 718, height: 864 } satisfies ImageAsset,
};

export const EVENT_HERO = {
  label: "하루 한 지문",
  title: "7일 발자국 챌린지",
  description: "일주일 동안 나만의 읽는 흐름 만들기",
  summary: [
    { term: "대상", value: "중1~고3" },
    { term: "기간", value: "신청 후 7일" },
  ] satisfies SummaryItem[],
  cta: { href: `#${APPLY_SECTION_ID}`, label: "지금 신청하기" } satisfies NavigationItem,
  // 직접 만든 챌린지 시안 (STYLE_GUIDE 8장)
  image: {
    src: "/images/event-challenge-home.webp",
    alt: "천지문 앱 홈에 나의 7일 발자국이 1일차부터 7일차까지 표시된 챌린지 예시 화면",
    width: 720,
    height: 1242,
  } satisfies ImageAsset,
  character: EVENT_CHARACTER_IMAGE,
};

export const FOOTPRINT_DAY_COUNT = 7;

export type PracticeCard = {
  title: string;
  description: string;
};

/** 첫 화면 아래 "일주일 동안 무엇을 연습할까요?" — 챌린지가 연습하는 두 가지 (SPEC 5-2) */
export const PRACTICE = {
  tag: "천지문 7일 발자국 챌린지",
  title: "일주일 동안 무엇을 연습할까요?",
  // 1024 미만은 줄마다 나눠 보여 준다(데스크톱은 한 문장)
  description: ["하루 한 지문을 읽고, 이해한 내용을 확인하고,", "읽은 날을 기록해요."],
  comprehension: {
    title: "읽고 이해한 내용을 확인해요",
    description: "지문을 읽고 문제를 풀며, 헷갈린 부분을 다시 살펴봐요.",
  } satisfies PracticeCard,
  record: {
    title: "읽은 날을 눈으로 확인해요",
    description: "발자국을 보며 오늘까지 읽은 날과 남은 날을 확인해요.",
  } satisfies PracticeCard,
};

export const PARTICIPATION = {
  label: "참여 방법",
  title: "하루 한 지문으로 7칸을 채워요",
};

export const PARTICIPATION_STEPS: readonly ParticipationStep[] = [
  {
    id: "sign-up",
    label: "STEP 1",
    title: "신청하기",
    description: "학년과 코스를 골라 신청해요.",
    icon: "graduation-cap",
  },
  {
    id: "daily-reading",
    label: "STEP 2",
    title: "하루 한 지문",
    description: "눈을 맞추고 매일 지문 한 편을 읽어요.",
    icon: "open-book",
  },
  {
    id: "complete",
    label: "STEP 3",
    title: "7일 발자국 완성",
    description: "일주일 7칸을 모두 채우면 완주예요.",
    icon: "footprints",
  },
];

export const COURSE_SECTION = {
  label: "코스",
  title: "나에게 맞는 방식으로 읽어요",
};

export const REWARD = {
  label: "보상",
  title: "오늘 한 칸, 일주일이면 일곱 칸",
  // 트랙의 진행 상태와 보상은 확정된 내용이 아니라 예시이므로 화면에 반드시 "예시"를 함께 표시한다 (SPEC 4장)
  exampleLabel: "학습 기록 예시",
};

/** 보상 단계 (SPEC 4장, 예시). 앱 "학습 챌린지" 목록처럼 아이콘 + 제목 + 보상 칩, 아래 보상 설명으로 보여준다 */
export const REWARD_MILESTONES: readonly RewardMilestone[] = [
  {
    id: "day-3",
    day: 3,
    title: "3일째",
    rewards: ["씨앗 10개"],
    description: "모은 씨앗은 상점에서 꾸미기·학습 도움 아이템으로 바꿀 수 있어요.",
    icon: "seed",
  },
  {
    id: "day-5",
    day: 5,
    title: "5일째",
    rewards: ["불꽃 복원권 2장"],
    description: "하루를 놓쳐도 불꽃 복원권으로 연속 학습 기록을 이어갈 수 있어요.",
    icon: "flame",
  },
  {
    id: "day-7",
    day: 7,
    title: "7일 완주",
    rewards: ["씨앗 15개", "챌린지 한정 프로필 테두리"],
    description: "완주한 친구만 받는 테두리로 내 프로필을 꾸며 보세요.",
    icon: "frame",
  },
];

const REWARD_DAYS = REWARD_MILESTONES.map((milestone) => milestone.day);

/** 학습 기록 트랙 예시 상태 — 3칸 완료, 오늘 4일차 (진행 데이터가 없는 소개용 예시, SPEC 5-2) */
export const FOOTPRINT_EXAMPLE = {
  completedDayCount: 3,
  todayDay: 4,
  todayLabel: "오늘",
};

// 원 7개는 장식이라 하나의 이름으로만 읽히게 하고, 진행 상태와 선물 표시가 있는 칸도 이름에 함께 적는다
// 연습 섹션의 작은 트랙은 "오늘"·선물 없이 완료 칸만 보여주므로 이름도 완료 칸만 적는다
export const FOOTPRINT_SMALL_TRACK_LABEL = `학습 기록 예시: ${FOOTPRINT_DAY_COUNT}칸 중 ${FOOTPRINT_EXAMPLE.completedDayCount}칸 완료`;

export const FOOTPRINT_TRACK_LABEL = `학습 기록 예시: ${FOOTPRINT_DAY_COUNT}칸 중 ${FOOTPRINT_EXAMPLE.completedDayCount}칸 완료, ${FOOTPRINT_EXAMPLE.todayLabel}은 ${FOOTPRINT_EXAMPLE.todayDay}일차. ${REWARD_DAYS.join("·")}일차에 보상`;

export const APPLY = {
  label: "신청",
  title: "챌린지 신청",
  // 1024 미만은 줄마다 나눠 보여 준다(데스크톱은 한 문장)
  description: ["공개 데모예요.", "테스트용 이메일로 신청해 주세요."],
};

// 유의사항과 신청 폼의 동의 체크박스 아래에 같은 문구를 보여준다
export const UNDER_14_NOTICE = "만 14세 미만은 보호자의 동의를 받은 뒤 신청해 주세요.";

/** 신청 폼 화면 문구 (SPEC 6장 "폼 화면 문구"). 오류 문구는 lib/application/schema.ts, 성공 본문은 API 메시지 */
export const APPLICATION_FORM = {
  nickname: { label: "닉네임", help: `${NICKNAME_MIN_LENGTH}~${NICKNAME_MAX_LENGTH}자로 입력해 주세요.` },
  email: { label: "이메일", help: "테스트용 이메일을 입력해 주세요." },
  grade: { legend: "학년" },
  course: { legend: "코스" },
  privacyConsent: { label: "[필수] 챌린지 안내를 위한 개인정보(닉네임, 이메일, 학년) 수집·이용에 동의해요." },
  submit: { label: "신청하기", submittingLabel: "신청 중…" },
  success: { title: "신청이 확인되었어요", resetLabel: "다시 신청하기" },
};

export const NOTICE = {
  title: "유의사항",
  // 놓친 날 안내는 보상이 아니라 챌린지 규칙이라 유의사항에 둔다 (SPEC 4장)
  missedDay: { title: "하루를 놓쳤나요?", description: "불꽃 복원권으로 놓친 하루를 이어갈 수 있어요." },
  items: [DEMO_NOTICE, "보상 내용은 예시입니다.", UNDER_14_NOTICE],
};
