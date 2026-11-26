// `/` 지문 — 대상 학년과 분야. 분야는 pill 목록 뒤에 "등 다양한 분야"를 붙인다
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PASSAGE } from "@/content/home";

const PASSAGE_TITLE_ID = "passage-title";

export function PassageSection() {
  return (
    <Section titleId={PASSAGE_TITLE_ID}>
      <SectionHeading
        label={PASSAGE.label}
        title={PASSAGE.title}
        titleId={PASSAGE_TITLE_ID}
        description={PASSAGE.description}
      />
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <ul className="flex flex-wrap gap-2">
          {PASSAGE.fields.map((field) => (
            <li key={field}>
              <Pill>{field}</Pill>
            </li>
          ))}
        </ul>
        <p className="text-body text-ink-sub">{PASSAGE.fieldsSuffix}</p>
      </div>
    </Section>
  );
}
