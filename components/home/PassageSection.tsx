// `/` 지문 — 대상 학년 안내 + 앱 필터 표시용 카드(분야·학년·출처). 모바일은 글 → 카드 1열, 데스크톱은 2열
import { PassageFilterCard } from "@/components/home/PassageFilterCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PASSAGE } from "@/content/home";

const PASSAGE_TITLE_ID = "passage-title";

export function PassageSection() {
  return (
    <Section titleId={PASSAGE_TITLE_ID}>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
        <SectionHeading
          label={PASSAGE.label}
          title={PASSAGE.title}
          titleId={PASSAGE_TITLE_ID}
          description={PASSAGE.description}
        />
        <PassageFilterCard />
      </div>
    </Section>
  );
}
