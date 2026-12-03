import type { Metadata } from "next";

import { NotFoundSection } from "@/components/layout/NotFoundSection";
import { NOT_FOUND } from "@/content/site";

export const metadata: Metadata = {
  title: NOT_FOUND.metadataTitle,
};

// 없는 주소 전체를 받는 최상위 404 — layout 안에서 그려져 헤더·푸터가 그대로 나온다
export default function NotFound() {
  return <NotFoundSection />;
}
