// 코스 선택 — fieldset + legend로 묶은 카드형 라디오. 선택 표시는 CSS(:has(:checked))만으로 한다 (STYLE_GUIDE 6장)
// aria-invalid는 라디오 하나가 아니라 묶음(radiogroup)이 지원하는 속성이라 fieldset에 둔다
import { FieldErrorMessage } from "@/components/ui/FieldErrorMessage";
import { getDescribedBy } from "@/components/ui/form-field-ids";
import { APPLICATION_FORM } from "@/content/event";
import { COURSES } from "@/lib/application/constants";
import { cn } from "@/lib/utils/cn";

type CourseValue = (typeof COURSES)[number]["value"];

type CourseOptionsProps = {
  groupId: string;
  value: "" | CourseValue;
  error?: string;
  onChange: (value: CourseValue) => void;
};

/** 코스 라디오 하나의 id. 오류 시 첫 번째 라디오로 포커스를 옮길 때도 쓴다 */
export function getCourseOptionId(groupId: string, value: CourseValue): string {
  return `${groupId}-${value}`;
}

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
      <div className="grid gap-3 md:grid-cols-2">
        {COURSES.map((course) => (
          // 테두리를 inset ring으로 그려 1px → 2px로 바뀌어도 카드 크기가 흔들리지 않는다
          <label
            key={course.value}
            className={cn(
              "group flex cursor-pointer items-start gap-3 rounded-md p-4 inset-ring transition duration-150 ease-out",
              "has-checked:bg-primary-soft has-checked:inset-ring-2 has-checked:inset-ring-primary",
              hasError ? "inset-ring-danger" : "inset-ring-ink-sub",
            )}
          >
            <input
              type="radio"
              id={getCourseOptionId(groupId, course.value)}
              name={groupId}
              value={course.value}
              checked={value === course.value}
              onChange={() => onChange(course.value)}
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            <span className="flex flex-col gap-1">
              <span className="text-body font-bold text-ink">{course.label}</span>
              {/* 연보라 배경 위 작은 ink-sub 글씨는 대비가 부족해(4.25:1) 선택되면 ink로 바꾼다 */}
              <span className="text-caption text-ink-sub group-has-checked:text-ink">{course.description}</span>
            </span>
          </label>
        ))}
      </div>
      <FieldErrorMessage fieldId={groupId} message={error} />
    </fieldset>
  );
}
