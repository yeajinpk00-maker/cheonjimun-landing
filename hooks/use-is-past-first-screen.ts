// 첫 화면을 벗어났는지 — 맨 위로 버튼을 첫 화면에서는 숨길 때 쓴다 (STYLE_GUIDE 6장)
import { useEffect, useState } from "react";

// 화면 높이의 절반을 넘게 내려오면 다음 화면에 들어선 것으로 본다(스크롤 고정이면 화면 2에 멈춘 상태)
const FIRST_SCREEN_LEAVE_RATIO = 0.5;

/** isEnabled일 때 스크롤 위치를 지켜보고, 첫 화면을 벗어났으면 true를 돌려준다 */
export function useIsPastFirstScreen(isEnabled: boolean) {
  const [isPastFirstScreen, setIsPastFirstScreen] = useState(false);

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    function updatePosition() {
      setIsPastFirstScreen(window.scrollY > window.innerHeight * FIRST_SCREEN_LEAVE_RATIO);
    }

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    return () => window.removeEventListener("scroll", updatePosition);
  }, [isEnabled]);

  return isPastFirstScreen;
}
