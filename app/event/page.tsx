import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "7일 발자국 챌린지",
  description: "하루 한 지문, 일주일 동안 나만의 읽는 흐름 만들기",
};

export default function EventPage() {
  return (
    <Container className="py-16 md:py-20 lg:py-24">
      <h1 className="text-display">7일 발자국 챌린지</h1>
    </Container>
  );
}
