// 입력칸 공통 틀 — 라벨(위) + 입력 + 도움말 + 오류 문구. id·aria 연결을 한곳에서 만들어 입력 종류(input/select)만 바꿔 끼운다
import type { ReactNode } from "react";

import { FieldErrorMessage } from "@/components/ui/FieldErrorMessage";
import { getDescribedBy, getHelpId } from "@/components/ui/form-field-ids";
import { cn } from "@/lib/utils/cn";

/** 입력 요소에 그대로 펼쳐 넣는 접근성 속성 */
export type FormControlProps = {
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
};

// 입력 글자는 모바일에서도 16px(body-lg)이어야 iOS가 화면을 확대하지 않는다 (STYLE_GUIDE 3장)
const INPUT_BASE_CLASS_NAME =
  "h-12 w-full rounded-md border bg-white px-4 text-body-lg text-ink transition-colors duration-150 ease-out";

/** 입력칸 클래스. 오류가 있으면 테두리를 danger로 바꾼다 */
export function getInputClassName(hasError: boolean): string {
  return cn(INPUT_BASE_CLASS_NAME, hasError ? "border-danger" : "border-ink-sub");
}

type FormFieldProps = {
  id: string;
  label: string;
  helpText?: string;
  error?: string;
  children: (controlProps: FormControlProps) => ReactNode;
};

export function FormField({ id, label, helpText, error, children }: FormFieldProps) {
  const controlProps: FormControlProps = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": getDescribedBy(id, { hasHelp: Boolean(helpText), hasError: Boolean(error) }),
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label text-ink">
        {label}
      </label>
      {children(controlProps)}
      {helpText && (
        <p id={getHelpId(id)} className="text-caption text-ink-sub">
          {helpText}
        </p>
      )}
      <FieldErrorMessage fieldId={id} message={error} />
    </div>
  );
}
