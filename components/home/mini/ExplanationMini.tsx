// 카드 02 미니 화면 — 선택지별 해설 예시. 정답 행은 success-soft + success, 오답 행은 흰 바탕 + 1px danger 링 + danger
// (회색 위 danger 글자는 4.5:1에 못 미쳐 흰 바탕을 쓴다). 정오답은 아이콘이 아니라 "정답/오답 선택지" 글자가 전달한다
import { CorrectIcon, WrongIcon } from "@/components/home/home-icons";
import { EXPLANATION_MINI } from "@/content/home";
import { cn } from "@/lib/utils/cn";

export function ExplanationMini() {
  return (
    <div className="flex flex-col gap-2">
      <p className="rounded-md bg-primary-soft px-3 py-2 text-label text-primary">{EXPLANATION_MINI.title}</p>
      <ul className="flex flex-col gap-2">
        {EXPLANATION_MINI.choices.map((choice) => {
          const Icon = choice.isCorrect ? CorrectIcon : WrongIcon;
          return (
            <li
              key={choice.id}
              className={cn(
                "flex items-start gap-2 rounded-md p-3",
                choice.isCorrect ? "bg-success-soft text-success" : "bg-white text-danger inset-ring inset-ring-danger",
              )}
            >
              <Icon className="size-5 shrink-0" />
              <div className="flex flex-col">
                <p className="text-label">{choice.title}</p>
                <p className="text-caption text-ink">{choice.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
