// `/event` 참여 방법 — 신청 → 매일 한 편 → 7일 완성. 순서가 있어 <ol>, 태블릿부터 3열
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TitledCard } from "@/components/ui/TitledCard";
import { PARTICIPATION, PARTICIPATION_STEPS } from "@/content/event";

const PARTICIPATION_TITLE_ID = "participation-title";

export function ParticipationSection() {
  return (
    <Section titleId={PARTICIPATION_TITLE_ID}>
      <SectionHeading label={PARTICIPATION.label} title={PARTICIPATION.title} titleId={PARTICIPATION_TITLE_ID} />
      <ol className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 lg:gap-5">
        {PARTICIPATION_STEPS.map((step) => (
          <li key={step.id}>
            <TitledCard label={step.label} title={step.title} description={step.description} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
