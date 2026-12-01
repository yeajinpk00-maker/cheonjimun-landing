// 학년 선택 — fieldset + legend로 묶은 칩 6개(중1~고3) 단일 선택. 값은 GRADES 상수 (SPEC 6장, STYLE_GUIDE 6장)
// 실제 라디오를 시각적으로만 숨겨 두어 화살표 키 이동·스크린리더의 "라디오 단추, 6개 중 2번째" 안내가 그대로 동작한다
// aria-invalid는 라디오 하나가 아니라 묶음(radiogroup)이 지원하는 속성이라 fieldset에 둔다
import { FieldErrorMessage } from "@/components/ui/FieldErrorMessage";
import { getDescribedBy, getOptionId } from "@/components/ui/form-field-ids";
import { OPTION_FOCUS_RING_CLASS_NAME, OPTION_GROUP_ERROR_RING_CLASS_NAME } from "@/components/ui/option-class-names";
import { APPLICATION_FORM } from "@/content/event";
import { GRADES, type GradeValue } from "@/lib/application/constants";
import { cn } from "@/lib/utils/cn";

type GradeFieldProps = {
  groupId: string;
  value: "" | GradeValue;
  error?: string;
  onChange: (value: GradeValue) => void;
};

export function GradeField({ groupId, value, error, onChange }: GradeFieldProps) {
  const hasError = Boolean(error);

  return (
    <fieldset
      role="radiogroup"
      aria-invalid={hasError || undefined}
      aria-describedby={getDescribedBy(groupId, { hasHelp: false, hasError })}
      className="flex flex-col gap-2"
    >
      <legend className="mb-2 text-label text-ink">{APPLICATION_FORM.grade.legend}</legend>
      {/* 360에서 6개가 한 줄에 들어가지 않아 3열 2줄, 768부터 한 줄 */}
      <div className={cn("grid grid-cols-3 gap-2 md:grid-cols-6", hasError && OPTION_GROUP_ERROR_RING_CLASS_NAME)}>
        {GRADES.map((grade) => (
          <label
            key={grade.value}
            className={cn(
              "flex h-12 cursor-pointer items-center justify-center rounded-full bg-primary-soft text-body font-bold text-primary transition duration-150 ease-out",
              "has-checked:bg-primary has-checked:text-white",
              OPTION_FOCUS_RING_CLASS_NAME,
            )}
          >
            <input
              type="radio"
              id={getOptionId(groupId, grade.value)}
              name="grade"
              value={grade.value}
              checked={value === grade.value}
              onChange={() => onChange(grade.value)}
              className="sr-only"
            />
            {grade.label}
          </label>
        ))}
      </div>
      <FieldErrorMessage fieldId={groupId} message={error} />
    </fieldset>
  );
}
