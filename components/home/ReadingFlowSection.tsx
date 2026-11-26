// `/` 읽는 흐름(#how) — 시선추적 3단계. 순서가 있어 <ol>, 태블릿부터 3열로 가로 흐름을 보여준다
import { ReadingStepCard } from "@/components/home/ReadingStepCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { READING_FLOW, READING_FLOW_SECTION_ID, READING_STEPS } from "@/content/home";

const READING_FLOW_TITLE_ID = "reading-flow-title";

export function ReadingFlowSection() {
  return (
    <Section id={READING_FLOW_SECTION_ID} titleId={READING_FLOW_TITLE_ID}>
      <SectionHeading label={READING_FLOW.label} title={READING_FLOW.title} titleId={READING_FLOW_TITLE_ID} />
      <ol className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 lg:gap-5">
        {READING_STEPS.map((step) => (
          <li key={step.id}>
            <ReadingStepCard step={step} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
