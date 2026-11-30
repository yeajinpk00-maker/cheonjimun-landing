// 앱 "내게 맞는 글 찾기" 필터를 보여주는 표시용 카드 — 누를 수 없으므로 button·hover·cursor 없이 칩만 그린다
// 선택된 칩은 색과 함께 숨김 글자("선택됨")로 스크린리더에도 선택 상태를 전달한다 (STYLE_GUIDE 6장)
import { Card } from "@/components/ui/Card";
import { PASSAGE_FILTER } from "@/content/home";
import { cn } from "@/lib/utils/cn";

const FILTER_GROUP_LABEL_ID_PREFIX = "passage-filter";

export function PassageFilterCard() {
  return (
    <Card className="flex flex-col gap-5">
      <h3 className="text-title-2 text-ink">{PASSAGE_FILTER.title}</h3>
      {PASSAGE_FILTER.groups.map((group) => {
        const groupLabelId = `${FILTER_GROUP_LABEL_ID_PREFIX}-${group.id}`;

        return (
          <div key={group.id} className="flex flex-col gap-2">
            <p id={groupLabelId} className="text-label text-ink">
              {group.label}
            </p>
            <ul aria-labelledby={groupLabelId} className="flex flex-wrap gap-2">
              {group.options.map((option) => {
                const isSelected = option === group.selectedOption;

                return (
                  <li
                    key={option}
                    className={cn(
                      "rounded-full px-3 py-1 text-label",
                      isSelected ? "bg-primary text-white" : "bg-white text-ink-sub",
                    )}
                  >
                    {option}
                    {isSelected && <span className="sr-only"> {PASSAGE_FILTER.selectedLabel}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </Card>
  );
}
