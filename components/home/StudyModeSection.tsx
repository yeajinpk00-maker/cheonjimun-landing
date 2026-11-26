// `/` 학습 방식 — 두 방식의 설명이 담긴 선택 화면 캡처 1장으로 보여준다 (설명은 alt로 전달, SPEC 5-1)
import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STUDY_MODE } from "@/content/home";

const STUDY_MODE_TITLE_ID = "study-mode-title";

// 캡처 틀 최대 폭 480px(max-w-120)에 맞춘 크기
const STUDY_MODE_IMAGE_SIZES = "(min-width: 768px) 480px, 100vw";

export function StudyModeSection() {
  return (
    <Section titleId={STUDY_MODE_TITLE_ID}>
      <SectionHeading label={STUDY_MODE.label} title={STUDY_MODE.title} titleId={STUDY_MODE_TITLE_ID} />
      {/* 캡처가 흰 바탕이라 흰 페이지 위에서 경계가 사라지지 않도록 회색 틀에 올린다 */}
      <div className="mx-auto mt-8 max-w-120 rounded-xl bg-surface p-5 md:mt-10 lg:p-7">
        <Image
          src={STUDY_MODE.image.src}
          alt={STUDY_MODE.image.alt}
          width={STUDY_MODE.image.width}
          height={STUDY_MODE.image.height}
          sizes={STUDY_MODE_IMAGE_SIZES}
          className="h-auto w-full rounded-lg"
        />
      </div>
    </Section>
  );
}
