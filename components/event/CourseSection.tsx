// `/event` 코스 — 신청 폼·API와 같은 COURSES 상수로 두 코스를 보여준다. 768부터 2열, 연보라 배경 위 아이콘 카드
import { COURSE_ICONS } from "@/components/event/event-icons";
import { IconCard } from "@/components/ui/IconCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COURSE_SECTION } from "@/content/event";
import { COURSES } from "@/lib/application/constants";

const COURSE_TITLE_ID = "course-title";

export function CourseSection() {
  return (
    <Section titleId={COURSE_TITLE_ID} className="bg-primary-soft">
      <SectionHeading label={COURSE_SECTION.label} title={COURSE_SECTION.title} titleId={COURSE_TITLE_ID} />
      <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 lg:gap-5">
        {COURSES.map((course) => {
          const Icon = COURSE_ICONS[course.value];
          return (
            <li key={course.value}>
              <IconCard icon={<Icon className="size-12" />} title={course.label} description={course.description} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
