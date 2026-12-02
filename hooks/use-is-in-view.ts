// 선택자에 맞는 요소가 화면에 조금이라도 보이는지 — 모바일 플로팅 버튼이 신청 폼(입력칸·신청하기)을 가리지 않게 숨길 때 쓴다 (STYLE_GUIDE 6장)
import { useEffect, useState } from "react";

/** selector에 맞는 요소가 화면에 보이면 true. 경로(key)가 바뀌면 요소를 다시 찾는다 */
export function useIsInView(selector: string, key: string) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = document.querySelector(selector);
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting));
    observer.observe(element);
    // 다른 경로로 옮기면 요소가 사라지므로 "보이지 않음"으로 되돌린다
    return () => {
      observer.disconnect();
      setIsInView(false);
    };
  }, [selector, key]);

  return isInView;
}
