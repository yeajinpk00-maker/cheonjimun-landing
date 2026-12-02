// 탐색 분야 한 줄 — 분야에 마우스를 잠시 올리거나 누르면 같은 열 바로 아래로 학교급(중학교·고등학교),
// 학교급도 같은 방식으로 그 아래 학년이 한 줄에 하나씩 펼쳐진다 (SPEC 5장, STYLE_GUIDE 6장)
// 칩을 가로로 놓으면 열 폭(76)을 넘어 옆 열을 덮으므로 세로로 쌓는다. 학년을 누르면 다른 메뉴처럼 준비 중 안내를 띄운다
import { SUB_ITEM_CLASS_NAME } from "@/components/layout/app-menu-class-names";
import { SCHOOL_LEVELS, type AppSubMenuItem } from "@/content/site";
import { getStepButtonKey, type MenuFieldSteps } from "@/hooks/use-menu-field-steps";
import { cn } from "@/lib/utils/cn";

// 칩 한 개 28(caption 글자 20 + 위아래 8, 모바일 패널은 터치 영역 최소 44). 펼친 단계는 primary 글자로 선택 경로를 보여준다
const SCHOOL_LEVEL_CHIP_CLASS_NAME =
  "cursor-pointer rounded-full bg-surface px-3 py-1 text-caption whitespace-nowrap transition-colors duration-150 hover:text-primary max-lg:min-h-11 max-lg:px-4";

const GRADE_CHIP_CLASS_NAME =
  "cursor-pointer rounded-full px-3 py-1 text-caption whitespace-nowrap text-ink-sub transition-colors duration-150 hover:bg-surface hover:text-primary focus-visible:bg-surface focus-visible:text-primary max-lg:min-h-11 max-lg:px-4";

// 모바일 패널은 왼쪽 정렬 목록이라 펼친 단계도 왼쪽에서 한 단씩 들여 쓴다
const STEP_LIST_CLASS_NAME = "flex flex-col items-center gap-1 max-lg:items-start max-lg:pl-8";

type AppMenuFieldItemProps = {
  field: AppSubMenuItem;
  steps: MenuFieldSteps;
  onUnavailableSelect: () => void;
};

export function AppMenuFieldItem({ field, steps, onUnavailableSelect }: AppMenuFieldItemProps) {
  const isFieldExpanded = steps.expandedFieldId === field.id;
  const fieldStepKey = getStepButtonKey(field.id);
  const schoolLevelListId = `app-menu-${field.id}-levels`;

  return (
    <>
      <button
        ref={steps.registerStepButton(fieldStepKey)}
        type="button"
        aria-expanded={isFieldExpanded}
        aria-controls={schoolLevelListId}
        className={cn(SUB_ITEM_CLASS_NAME, isFieldExpanded ? "text-primary" : "text-ink-sub")}
        onClick={() => steps.handleFieldToggle(field.id)}
        onPointerMove={(event) => steps.handleFieldPointerMove(field.id, event)}
        onPointerLeave={() => steps.handleStepPointerLeave(fieldStepKey)}
      >
        {field.label}
      </button>
      {/* 접힌 단계는 hidden 속성(Tailwind 기본 스타일이 flex보다 우선해 숨김)이라 화면·Tab 순서·스크린리더에서 모두 빠진다 */}
      <ul
        id={schoolLevelListId}
        aria-label={`${field.label} 학교급`}
        hidden={!isFieldExpanded}
        className={cn(STEP_LIST_CLASS_NAME, "pb-2")}
      >
        {SCHOOL_LEVELS.map((schoolLevel) => {
          const isSchoolLevelExpanded = isFieldExpanded && steps.expandedSchoolLevelId === schoolLevel.id;
          const schoolLevelStepKey = getStepButtonKey(field.id, schoolLevel.id);
          const gradeListId = `app-menu-${field.id}-${schoolLevel.id}-grades`;
          return (
            <li key={schoolLevel.id} className="flex flex-col items-center max-lg:items-start">
              <button
                ref={steps.registerStepButton(schoolLevelStepKey)}
                type="button"
                aria-expanded={isSchoolLevelExpanded}
                aria-controls={gradeListId}
                className={cn(SCHOOL_LEVEL_CHIP_CLASS_NAME, isSchoolLevelExpanded ? "text-primary" : "text-ink-sub")}
                onClick={() => steps.handleSchoolLevelToggle(schoolLevel.id)}
                onPointerMove={(event) => steps.handleSchoolLevelPointerMove(field.id, schoolLevel.id, event)}
                onPointerLeave={() => steps.handleStepPointerLeave(schoolLevelStepKey)}
              >
                {schoolLevel.label}
              </button>
              <ul
                id={gradeListId}
                aria-label={`${field.label} ${schoolLevel.label} 학년`}
                hidden={!isSchoolLevelExpanded}
                className={cn(STEP_LIST_CLASS_NAME, "pt-1")}
              >
                {schoolLevel.grades.map((grade) => (
                  <li key={grade}>
                    <button type="button" className={GRADE_CHIP_CLASS_NAME} onClick={onUnavailableSelect}>
                      {grade}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
}
