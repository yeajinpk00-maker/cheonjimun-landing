// 읽는 흐름 단계 카드 — 캡처 + 단계 이름 + 제목(h3) + 설명 (+ 예시 캡션)
import Image from "next/image";

import { Card, CARD_PADDING_CLASS_NAME } from "@/components/ui/Card";
import type { ReadingStep } from "@/content/home";
import { cn } from "@/lib/utils/cn";

const READING_STEP_IMAGE_SIZES = "(min-width: 768px) 33vw, 100vw";

type ReadingStepCardProps = {
  step: ReadingStep;
};

export function ReadingStepCard({ step }: ReadingStepCardProps) {
  return (
    <Card hasPadding={false} className="h-full overflow-hidden">
      <Image
        src={step.image.src}
        alt={step.image.alt}
        width={step.image.width}
        height={step.image.height}
        sizes={READING_STEP_IMAGE_SIZES}
        className="h-auto w-full"
      />
      <div className={cn("flex flex-col gap-2", CARD_PADDING_CLASS_NAME)}>
        <p className="text-label text-primary">
          {step.number} · {step.name}
        </p>
        <h3 className="text-title-2 text-ink">{step.title}</h3>
        <p className="text-body text-ink-sub">{step.description}</p>
        {step.caption && <p className="text-caption text-ink-sub">{step.caption}</p>}
      </div>
    </Card>
  );
}
