// 개인정보 수집·이용 동의 체크박스 + 만 14세 미만 안내. 안내는 도움말로 체크박스에 연결해 함께 읽히게 한다
import { FieldErrorMessage } from "@/components/ui/FieldErrorMessage";
import { getDescribedBy, getHelpId } from "@/components/ui/form-field-ids";
import { APPLICATION_FORM, UNDER_14_NOTICE } from "@/content/event";

type PrivacyConsentFieldProps = {
  id: string;
  isChecked: boolean;
  error?: string;
  onChange: (isChecked: boolean) => void;
};

export function PrivacyConsentField({ id, isChecked, error, onChange }: PrivacyConsentFieldProps) {
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col gap-2">
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          id={id}
          checked={isChecked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={hasError || undefined}
          aria-describedby={getDescribedBy(id, { hasHelp: true, hasError })}
          className="mt-0.5 size-5 shrink-0 accent-primary"
        />
        <span className="text-body text-ink">{APPLICATION_FORM.privacyConsent.label}</span>
      </label>
      {/* 체크박스(20) + 간격(12)만큼 들여 문구 시작선을 맞춘다 */}
      <p id={getHelpId(id)} className="pl-8 text-caption text-ink-sub">
        {UNDER_14_NOTICE}
      </p>
      <div className="pl-8">
        <FieldErrorMessage fieldId={id} message={error} />
      </div>
    </div>
  );
}
