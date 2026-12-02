// 헤더 펼침 메뉴 > 탐색 분야의 학교급 → 학년 2단계 펼침 상태 — 마우스는 잠시 머물면(호버 의도), 키보드·터치는 눌러서 펼친다 (SPEC 5장, STYLE_GUIDE 6장)
// 펼침·접힘으로 목록이 커서 밑에서 움직여도 연쇄로 펼쳐지지 않도록, 실제로 마우스를 움직였을 때만 머묾을 센다
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

// 지나가기만 하는 항목은 펼치지 않도록, 이만큼 머물러야 펼친다.
// 150은 천천히 훑을 때(약 200px/s, 한 줄 36px에 180ms) 지나는 분야마다 펼쳐져 250으로 둔다
export const HOVER_INTENT_DELAY_MS = 250;

/** 분야·학교급 버튼을 기억하는 키 — Esc로 단계를 닫은 뒤 그 단계를 연 버튼으로 포커스를 돌려줄 때 쓴다 */
export function getStepButtonKey(fieldId: string, schoolLevelId?: string): string {
  return schoolLevelId ? `${fieldId}/${schoolLevelId}` : fieldId;
}

// 펼침·접힘으로 항목이 커서 밑으로 밀려 들어올 때 브라우저가 보내는 이벤트는 이동량이 0이라 걸러낸다
function isMouseMovement(event: PointerEvent): boolean {
  return event.pointerType === "mouse" && (event.movementX !== 0 || event.movementY !== 0);
}

/** 펼친 분야·학교급과, 분야·학교급 버튼에 붙일 클릭·마우스 핸들러를 돌려준다 */
export function useMenuFieldSteps() {
  const [expandedFieldId, setExpandedFieldId] = useState<string | null>(null);
  const [expandedSchoolLevelId, setExpandedSchoolLevelId] = useState<string | null>(null);
  const hoverTimerRef = useRef<number | undefined>(undefined);
  const pendingStepKeyRef = useRef<string | null>(null);
  const stepButtonElementsRef = useRef(new Map<string, HTMLElement>());

  useEffect(() => () => window.clearTimeout(hoverTimerRef.current), []);

  function cancelHoverIntent() {
    window.clearTimeout(hoverTimerRef.current);
    pendingStepKeyRef.current = null;
  }

  // 같은 항목 위에서 움직이는 동안은 타이머를 다시 걸지 않아, 처음 들어온 때부터 지연을 잰다
  function scheduleHoverIntent(stepKey: string, expand: () => void) {
    if (pendingStepKeyRef.current === stepKey) {
      return;
    }
    cancelHoverIntent();
    pendingStepKeyRef.current = stepKey;
    hoverTimerRef.current = window.setTimeout(() => {
      pendingStepKeyRef.current = null;
      expand();
    }, HOVER_INTENT_DELAY_MS);
  }

  /** 분야·학교급 버튼 요소를 기억한다 */
  function registerStepButton(stepKey: string) {
    return (element: HTMLElement | null) => {
      if (element) {
        stepButtonElementsRef.current.set(stepKey, element);
      } else {
        stepButtonElementsRef.current.delete(stepKey);
      }
    };
  }

  /** 분야를 누르면 그 분야의 학교급을 펼친다. 다른 분야는 닫히고, 같은 분야를 다시 누르면 접힌다 */
  function handleFieldToggle(fieldId: string) {
    cancelHoverIntent();
    setExpandedFieldId((current) => (current === fieldId ? null : fieldId));
    setExpandedSchoolLevelId(null);
  }

  /** 학교급을 누르면 그 학년을 펼친다. 다른 학교급은 닫히고, 같은 학교급을 다시 누르면 접힌다 */
  function handleSchoolLevelToggle(schoolLevelId: string) {
    cancelHoverIntent();
    setExpandedSchoolLevelId((current) => (current === schoolLevelId ? null : schoolLevelId));
  }

  /** 분야 위에서 마우스를 움직이면, 머문 뒤 그 분야를 펼친다(이미 펼쳐져 있으면 학년까지 그대로 둔다) */
  function handleFieldPointerMove(fieldId: string, event: PointerEvent) {
    if (!isMouseMovement(event)) {
      return;
    }
    if (expandedFieldId === fieldId) {
      cancelHoverIntent();
      return;
    }
    scheduleHoverIntent(getStepButtonKey(fieldId), () => {
      setExpandedFieldId(fieldId);
      setExpandedSchoolLevelId(null);
    });
  }

  /** 학교급 위에서 마우스를 움직이면, 머문 뒤 그 학교급을 펼친다 */
  function handleSchoolLevelPointerMove(fieldId: string, schoolLevelId: string, event: PointerEvent) {
    if (!isMouseMovement(event)) {
      return;
    }
    if (expandedSchoolLevelId === schoolLevelId) {
      cancelHoverIntent();
      return;
    }
    scheduleHoverIntent(getStepButtonKey(fieldId, schoolLevelId), () => setExpandedSchoolLevelId(schoolLevelId));
  }

  /** 머물기 전에 떠나면 펼치지 않는다. 이미 펼친 묶음은 다른 항목에 머물 때까지 그대로 둔다 */
  function handleStepPointerLeave(stepKey: string) {
    if (pendingStepKeyRef.current === stepKey) {
      cancelHoverIntent();
    }
  }

  /** 패널이 닫힐 때 모든 단계를 접는다 */
  function resetSteps() {
    cancelHoverIntent();
    setExpandedFieldId(null);
    setExpandedSchoolLevelId(null);
  }

  /** 가장 안쪽 단계 하나를 접고 그 단계를 연 버튼으로 포커스를 옮긴다. 접을 단계가 없으면 false */
  function collapseInnermostStep(): boolean {
    if (!expandedFieldId) {
      return false;
    }
    cancelHoverIntent();
    if (expandedSchoolLevelId) {
      setExpandedSchoolLevelId(null);
      stepButtonElementsRef.current.get(getStepButtonKey(expandedFieldId, expandedSchoolLevelId))?.focus();
    } else {
      setExpandedFieldId(null);
      stepButtonElementsRef.current.get(getStepButtonKey(expandedFieldId))?.focus();
    }
    return true;
  }

  return {
    expandedFieldId,
    expandedSchoolLevelId,
    registerStepButton,
    handleFieldToggle,
    handleSchoolLevelToggle,
    handleFieldPointerMove,
    handleSchoolLevelPointerMove,
    handleStepPointerLeave,
    resetSteps,
    collapseInnermostStep,
  };
}

/** 분야 한 줄에 넘겨주는 2단계 상태·핸들러 */
export type MenuFieldSteps = ReturnType<typeof useMenuFieldSteps>;
