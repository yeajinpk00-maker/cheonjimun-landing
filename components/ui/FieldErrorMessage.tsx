// 필드 오류 문구 — danger 글자, 입력칸의 aria-describedby가 이 id를 가리킨다 (STYLE_GUIDE 6장)
import { getErrorId } from "@/components/ui/form-field-ids";

type FieldErrorMessageProps = {
  fieldId: string;
  message?: string;
};

export function FieldErrorMessage({ fieldId, message }: FieldErrorMessageProps) {
  if (!message) {
    return null;
  }
  return (
    <p id={getErrorId(fieldId)} className="text-caption text-danger">
      {message}
    </p>
  );
}
