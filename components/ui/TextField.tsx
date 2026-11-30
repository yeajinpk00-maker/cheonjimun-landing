// 한 줄 입력칸 — FormField 틀에 <input>을 끼운 형태. 닉네임·이메일처럼 글자를 입력하는 칸에 쓴다
import { FormField, getInputClassName } from "@/components/ui/FormField";

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
  autoComplete?: string;
  helpText?: string;
  error?: string;
};

export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  helpText,
  error,
}: TextFieldProps) {
  return (
    <FormField id={id} label={label} helpText={helpText} error={error}>
      {(controlProps) => (
        <input
          {...controlProps}
          type={type}
          name={name}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={getInputClassName(Boolean(error))}
        />
      )}
    </FormField>
  );
}
