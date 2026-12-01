// 코스 선택 — fieldset + legend로 묶은 카드형 라디오. 앱 학습 모드 선택 화면처럼 동그라미 없이 카드 전체로 선택을 보여준다
// 선택 = 안쪽 2px primary 링 + primary-soft 배경으로 색과 테두리 두께를 함께 바꾼다 (STYLE_GUIDE 6장)
// 실제 라디오는 시각적으로만 숨기고, aria-invalid는 묶음(radiogroup)이 지원하는 속성이라 fieldset에 둔다
import { FieldErrorMessage } from "@/components/ui/FieldErrorMessage";
import { getDescribedBy, getOptionId } from "@/components/ui/form-field-ids";
import { OPTION_FOCUS_RING_CLASS_NAME, OPTION_GROUP_ERROR_RING_CLASS_NAME } from "@/components/ui/option-class-names";
import { APPLICATION_FORM } from "@/content/event";
import { COURSES, type CourseValue } from "@/lib/application/constants";
import { cn } from "@/lib/utils/cn";

type CourseOptionsProps = {
  groupId: string;
  value: "" | CourseValue;
  error?: string;
  onChange: (value: CourseValue) => void;
};

export function CourseOptions({ groupId, value, error, onChange }: CourseOptionsProps) {
  const hasError = Boolean(error);

  return (
    <fieldset
      role="radiogroup"
      aria-invalid={hasError || undefined}
      aria-describedby={getDescribedBy(groupId, { hasHelp: false, hasError })}
      className="flex flex-col gap-2"
    >
      <legend className="mb-2 text-label text-ink">{APPLICATION_FORM.course.legend}</legend>
      <div className={cn("grid gap-3 md:grid-cols-2", hasError && OPTION_GROUP_ERROR_RING_CLASS_NAME)}>
        {COURSES.map((course) => (
          <label
            key={course.value}
            className={cn(
              "group flex cursor-pointer flex-col gap-1 rounded-lg bg-surface p-4 transition duration-150 ease-out",
              "has-checked:bg-primary-soft has-checked:inset-ring-2 has-checked:inset-ring-primary",
              OPTION_FOCUS_RING_CLASS_NAME,
            )}
          >
            <input
              type="radio"
              id={getOptionId(groupId, course.value)}
              name={groupId}
              value={course.value}
              checked={value === course.value}
              onChange={() => onChange(course.value)}
              className="sr-only"
            />
            <span className="text-body font-bold text-ink">{course.label}</span>
            {/* 연보라 배경 위 작은 ink-sub 글씨는 대비가 부족해(4.25:1) 선택되면 ink로 바꾼다 */}
            <span className="text-caption text-ink-sub group-has-checked:text-ink">{course.description}</span>
          </label>
        ))}
      </div>
      <FieldErrorMessage fieldId={groupId} message={error} />
    </fieldset>
  );
}
