// 화면 4 적용 흐름 카드 — 위 가장자리에 걸친 질문 pill(h3) + 3단계(정답 문장·해설 비교 → 내 읽기 기록 확인 → 다음 지문에 적용)
import { FlowArrow } from "@/components/home/FlowArrow";
import { HOME_ICONS } from "@/components/home/home-icons";
import { TextLines } from "@/components/home/TextLines";
import { APPLY_LEARNING } from "@/content/home";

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
              <p className="flex w-full items-center gap-3 rounded-lg bg-surface px-5 py-4 text-body font-bold text-ink">
                <Icon className="size-7 shrink-0 text-primary" />
                <span>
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
