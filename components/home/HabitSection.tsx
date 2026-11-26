// `/` 꾸준함 — 앱의 습관 장치 3가지를 보여주고 /event 챌린지로 이어준다
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TitledCard } from "@/components/ui/TitledCard";
import { HABIT, HABIT_ITEMS } from "@/content/home";

const HABIT_TITLE_ID = "habit-title";

export function HabitSection() {
  return (
    <Section titleId={HABIT_TITLE_ID}>
      <SectionHeading label={HABIT.label} title={HABIT.title} titleId={HABIT_TITLE_ID} />
      <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 lg:gap-5">
        {HABIT_ITEMS.map((item) => (
          <li key={item.id}>
            <TitledCard title={item.title} description={item.description} />
          </li>
        ))}
      </ul>
      <ButtonLink href={HABIT.cta.href} className="mt-8 w-full md:mt-10 md:w-auto">
        {HABIT.cta.label}
      </ButtonLink>
    </Section>
  );
}
