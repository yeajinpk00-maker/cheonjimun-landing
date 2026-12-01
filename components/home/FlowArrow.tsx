// 단계 흐름 사이 화살표(장식) — 모바일 세로 흐름에서는 아래로, 768 이상 가로 흐름에서는 오른쪽으로 향한다
import { ArrowRightIcon } from "@/components/home/home-icons";

export function FlowArrow() {
  return <ArrowRightIcon className="size-6 shrink-0 rotate-90 text-primary md:rotate-0" />;
}
