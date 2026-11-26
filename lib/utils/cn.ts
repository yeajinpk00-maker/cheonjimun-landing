// className 결합 헬퍼 — 조건부 클래스를 외부 패키지(clsx 등) 없이 정리한다

type ClassValue = string | false | null | undefined;

/** falsy 값을 걸러내고 남은 className을 공백 하나로 이어 붙인다. 같은 속성의 클래스 충돌은 해결하지 않는다. */
export function cn(...classNames: ClassValue[]): string {
  return classNames.filter(Boolean).join(" ");
}
