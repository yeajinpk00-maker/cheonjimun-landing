// 입력칸과 도움말·오류 문구를 aria-describedby로 잇는 id 규칙 — 모든 입력 부품이 같은 규칙을 쓴다

export function getHelpId(fieldId: string): string {
  return `${fieldId}-help`;
}

export function getErrorId(fieldId: string): string {
  return `${fieldId}-error`;
}

/** 화면에 있는 도움말·오류 문구의 id만 공백으로 이어 aria-describedby 값을 만든다 (둘 다 없으면 undefined) */
export function getDescribedBy(fieldId: string, { hasHelp, hasError }: { hasHelp: boolean; hasError: boolean }) {
  const ids = [hasHelp && getHelpId(fieldId), hasError && getErrorId(fieldId)].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

/** 라디오 묶음에서 선택지 하나의 id. 오류 시 첫 선택지로 포커스를 옮길 때도 쓴다 */
export function getOptionId(groupId: string, value: string): string {
  return `${groupId}-${value}`;
}
