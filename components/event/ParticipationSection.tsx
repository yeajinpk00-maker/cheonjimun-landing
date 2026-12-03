// `/event` 참여 방법 — 신청 → 매일 한 편 → 7일 완성. 순서가 있어 <ol>
// 아이콘 카드는 좁으면 글자 칸이 너무 좁아져 1024 미만은 세로로 쌓고, 데스크톱은 3열 + 카드 사이 ">" (STYLE_GUIDE 6장)
import { PARTICIPATION_ICONS } from "@/components/event/event-icons";
import { ChevronRightIcon } from "@/components/home/home-icons";
import { IconCard } from "@/components/ui/IconCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PARTICIPATION, PARTICIPATION_STEPS } from "@/content/event";

const PARTICIPATION_TITLE_ID = "participation-title";

export function ParticipationSection() {
  return (
    <Section spacing="screen" titleId={PARTICIPATION_TITLE_ID}>
      <SectionHeading label={PARTICIPATION.label} title={PARTICIPATION.title} titleId={PARTICIPATION_TITLE_ID} />
      {/* 화살표는 카드 사이 40 간격 가운데에 띄워 세 카드 폭(flex-1 + basis-0)에 영향을 주지 않는다.
          1024 미만은 1fr | auto | 1fr 격자를 카드까지 이어받아(subgrid) 세 카드의 [아이콘 + STEP·제목] 묶음 폭·위치를 맞춘다 */}
      <ol className="mt-8 flex flex-col gap-4 max-lg:grid max-lg:grid-cols-centered-column max-lg:gap-x-0 md:mt-10 lg:flex-row lg:gap-10">
        {PARTICIPATION_STEPS.map((step, index) => {
          const Icon = PARTICIPATION_ICONS[step.icon];
          return (
            <li
              key={step.id}
              className="relative max-lg:col-span-3 max-lg:grid max-lg:grid-cols-subgrid lg:flex-1 lg:basis-0"
            >
              {index > 0 && (
                <ChevronRightIcon className="absolute top-1/2 -left-8 hidden size-6 -translate-y-1/2 text-primary lg:block" />
              )}
              <IconCard
                icon={<Icon className="size-12" />}
                label={step.label}
                title={step.title}
                description={step.description}
                hasSharedHeadColumn
              />
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
