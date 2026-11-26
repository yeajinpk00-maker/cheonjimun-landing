// `/event` 7일 발자국 챌린지 문구·목록 (SPEC 4장·5-2). 코스 목록은 lib/application/constants.ts의 COURSES
import { DEMO_NOTICE, type NavigationItem } from "@/content/site";

export type ParticipationStep = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export type SummaryItem = {
  term: string;
  value: string;
};

// 첫 화면 "지금 신청하기" 링크와 신청 섹션 id가 같은 값을 쓰도록 상수로 둔다
export const APPLY_SECTION_ID = "apply";

export const EVENT_HERO = {
  label: "하루 한 지문",
  title: "7일 발자국 챌린지",
  description: "일주일 동안 나만의 읽는 흐름 만들기",
  summary: [
    { term: "대상", value: "중1~고3" },
    { term: "기간", value: "신청 후 7일" },
  ] satisfies SummaryItem[],
  cta: { href: `#${APPLY_SECTION_ID}`, label: "지금 신청하기" } satisfies NavigationItem,
};

export const FOOTPRINT_DAY_COUNT = 7;

// 발자국 원 7개는 장식이라 하나의 이름으로만 읽히게 한다
export const FOOTPRINT_TRACK_LABEL = "7일 발자국 7칸";

export const PARTICIPATION = {
  label: "참여 방법",
  title: "하루 한 지문으로 7칸을 채워요",
};

export const PARTICIPATION_STEPS: readonly ParticipationStep[] = [
  { id: "sign-up", label: "STEP 1", title: "신청하기", description: "학년과 코스를 골라 신청해요." },
  { id: "daily-reading", label: "STEP 2", title: "하루 한 지문", description: "눈을 맞추고 매일 지문 한 편을 읽어요." },
  { id: "complete", label: "STEP 3", title: "7일 발자국 완성", description: "일주일 7칸을 모두 채우면 완주예요." },
];

export const COURSE_SECTION = {
  label: "코스",
  title: "나에게 맞는 방식으로 읽어요",
};

export const REWARD = {
  label: "보상",
  title: "완주하면 받아요",
  // 보상은 확정된 내용이 아니라 예시이므로 화면에 반드시 "예시"를 함께 표시한다 (SPEC 4장)
  reward: { title: "씨앗과 챌린지 한정 프로필 테두리", exampleLabel: "예시" },
  missedDay: { title: "하루를 놓쳤나요?", description: "불꽃 복원권으로 놓친 하루를 이어갈 수 있어요." },
};

export const APPLY = {
  label: "신청",
  title: "챌린지 신청",
  description: "공개 데모예요. 테스트용 이메일로 신청해 주세요.",
};

export const NOTICE = {
  title: "유의사항",
  items: [DEMO_NOTICE, "보상 내용은 예시입니다.", "만 14세 미만은 보호자의 동의를 받은 뒤 신청해 주세요."],
};
