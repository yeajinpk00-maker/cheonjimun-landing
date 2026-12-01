// 개인정보 수집·이용 동의 체크박스 + 만 14세 미만 안내. 안내는 도움말로 체크박스에 연결해 함께 읽히게 한다
// 체크박스는 원형 24px로 그리되(STYLE_GUIDE 6장) 실제 checkbox 요소를 그대로 써서 키보드·스크린리더 동작을 유지한다
import { CheckIcon } from "@/components/ui/CheckIcon";
import { FieldErrorMessage } from "@/components/ui/FieldErrorMessage";
import { getDescribedBy, getHelpId } from "@/components/ui/form-field-ids";
import { APPLICATION_FORM, UNDER_14_NOTICE } from "@/content/event";
import { cn } from "@/lib/utils/cn";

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
        <span className="relative flex size-6 shrink-0">
          {/* appearance-none으로 기본 네모를 지우고 안쪽 링으로 원 테두리를 그린다. 포커스는 전역 focus-visible 링 */}
          <input
            type="checkbox"
            id={id}
            checked={isChecked}
            onChange={(event) => onChange(event.target.checked)}
            aria-invalid={hasError || undefined}
            aria-describedby={getDescribedBy(id, { hasHelp: true, hasError })}
            className={cn(
              "peer size-6 cursor-pointer appearance-none rounded-full bg-white inset-ring-2 transition duration-150 ease-out",
              "checked:bg-primary checked:inset-ring-primary",
              hasError ? "inset-ring-danger" : "inset-ring-ink-sub",
            )}
          />
          <CheckIcon className="pointer-events-none absolute inset-1 size-4 text-white opacity-0 peer-checked:opacity-100" />
        </span>
        <span className="text-body text-ink">{APPLICATION_FORM.privacyConsent.label}</span>
      </label>
      {/* 체크박스(24) + 간격(12)만큼 들여 문구 시작선을 맞춘다 */}
      <p id={getHelpId(id)} className="pl-9 text-caption text-ink-sub">
        {UNDER_14_NOTICE}
      </p>
      <div className="pl-9">
        <FieldErrorMessage fieldId={id} message={error} />
      </div>
    </div>
  );
}
