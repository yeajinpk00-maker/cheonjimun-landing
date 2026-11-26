// `/event` 코스 — 신청 폼·API와 같은 COURSES 상수로 두 코스를 보여준다. 768부터 2열
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TitledCard } from "@/components/ui/TitledCard";
import { COURSE_SECTION } from "@/content/event";
import { COURSES } from "@/lib/application/constants";

const COURSE_TITLE_ID = "course-title";

export function CourseSection() {
  return (
    <Section titleId={COURSE_TITLE_ID}>
      <SectionHeading label={COURSE_SECTION.label} title={COURSE_SECTION.title} titleId={COURSE_TITLE_ID} />
      <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 lg:gap-5">
        {COURSES.map((course) => (
          <li key={course.value}>
            <TitledCard title={course.label} description={course.description} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
