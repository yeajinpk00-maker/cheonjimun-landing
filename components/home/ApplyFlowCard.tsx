// 화면 4 적용 흐름 카드 — 위 가장자리에 걸친 질문 pill(h3) + 3단계(정답 문장·해설 비교 → 내 읽기 기록 확인 → 다음 지문에 적용)
import { FlowArrow } from "@/components/home/FlowArrow";
import { HOME_ICONS } from "@/components/home/home-icons";
import { TextLines } from "@/components/home/TextLines";
import { APPLY_LEARNING } from "@/content/home";

// 정해진 줄들을 한 줄로 잇는다 — "·"로 끝난 줄은 띄어 쓰지 않는다("정답 문장·해설 비교")
function joinLines(lines: readonly string[]) {
  return lines.reduce((joined, line) => (joined.endsWith("·") ? joined + line : `${joined} ${line}`));
}

export function ApplyFlowCard() {
  return (
    <div className="relative w-full rounded-xl bg-white px-5 pt-10 pb-5 shadow-card md:w-auto lg:px-8">
      <h3 className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-label whitespace-nowrap text-primary inset-ring-2 inset-ring-primary-soft">
        {APPLY_LEARNING.flowTitle}
      </h3>
      <ol className="flex flex-col items-center gap-2 md:flex-row">
        {APPLY_LEARNING.flowSteps.map((step, index) => {
          const Icon = HOME_ICONS[step.icon];
          return (
            <li key={step.id} className="flex w-full flex-col items-center gap-2 md:w-auto md:flex-row">
              {index > 0 && <FlowArrow />}
              {/* 모바일은 카드 폭이 넉넉해 한 줄로 쓰고 [아이콘 + 글] 묶음을 가운데 둔다. 768 이상 가로 배치는 칸이 좁아 정해진 줄바꿈을 쓴다 */}
              <p className="flex w-full items-center justify-center gap-3 rounded-lg bg-surface px-4 py-4 text-body font-bold text-ink md:justify-start md:px-5">
                <Icon className="size-7 shrink-0 text-primary" />
                <span className="whitespace-nowrap md:hidden">{joinLines(step.lines)}</span>
                <span className="hidden md:inline">
                  <TextLines lines={step.lines} />
                </span>
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
