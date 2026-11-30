// 학년 선택 — 첫 선택지(빈 값)는 "학년을 선택해 주세요", 나머지는 GRADES 상수 (SPEC 6장)
import { FormField, getInputClassName } from "@/components/ui/FormField";
import { APPLICATION_FORM } from "@/content/event";
import { GRADES } from "@/lib/application/constants";

type GradeValue = (typeof GRADES)[number]["value"];

type GradeFieldProps = {
  id: string;
  value: "" | GradeValue;
  error?: string;
  onChange: (value: "" | GradeValue) => void;
};

// select의 값은 아래 option에서만 오므로 빈 값 또는 GRADES 값 중 하나다
function toGradeValue(value: string): "" | GradeValue {
  return GRADES.find((grade) => grade.value === value)?.value ?? "";
}

export function GradeField({ id, value, error, onChange }: GradeFieldProps) {
  return (
    <FormField id={id} label={APPLICATION_FORM.grade.label} error={error}>
      {(controlProps) => (
        <select
          {...controlProps}
          name="grade"
          value={value}
          onChange={(event) => onChange(toGradeValue(event.target.value))}
          className={getInputClassName(Boolean(error))}
        >
          <option value="">{APPLICATION_FORM.grade.placeholder}</option>
          {GRADES.map((grade) => (
            <option key={grade.value} value={grade.value}>
              {grade.label}
            </option>
          ))}
        </select>
      )}
    </FormField>
  );
}
