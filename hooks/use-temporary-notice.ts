// 잠깐 보였다 사라지는 안내 문구 상태 — 헤더의 "준비 중" 안내에 쓴다 (STYLE_GUIDE 6장)
import { useCallback, useEffect, useRef, useState } from "react";

// 안내를 읽을 시간은 주되 화면을 오래 가리지 않는 길이
const NOTICE_DURATION_MS = 2000;

/** 안내 문구와, 문구를 띄운 뒤 NOTICE_DURATION_MS 뒤에 지우는 함수를 돌려준다 */
export function useTemporaryNotice() {
  const [message, setMessage] = useState("");
  const hideTimerRef = useRef<number | undefined>(undefined);

  const showNotice = useCallback((nextMessage: string) => {
    window.clearTimeout(hideTimerRef.current);
    setMessage(nextMessage);
    hideTimerRef.current = window.setTimeout(() => setMessage(""), NOTICE_DURATION_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(hideTimerRef.current), []);

  return { message, showNotice };
}
