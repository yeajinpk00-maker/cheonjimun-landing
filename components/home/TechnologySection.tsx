// `/` 화면 5 — 천지문을 만든 기술. 어두운(ink) 배경, 비주얼캠프 실적 카드 3개 + 안내·출처 + 마지막 CTA 카드 (SPEC 5-1)
// 실적은 비주얼캠프 전체 실적이라 천지문 실적처럼 보이지 않도록 안내 문구를 같은 화면에 붙인다 (SPEC 3장)
import { FinalCtaCard } from "@/components/home/FinalCtaCard";
import { HOME_ICONS } from "@/components/home/home-icons";
import { HomeScreen, SCREEN_STACK_CLASS_NAME } from "@/components/home/HomeScreen";
import { ScreenHeading } from "@/components/home/ScreenHeading";
import { TECHNOLOGY } from "@/content/home";

const TECHNOLOGY_TITLE_ID = "home-technology-title";

export function TechnologySection() {
  return (
    <HomeScreen titleId={TECHNOLOGY_TITLE_ID} tone="dark">
      <div className={SCREEN_STACK_CLASS_NAME}>
        <ScreenHeading titleId={TECHNOLOGY_TITLE_ID} tag={TECHNOLOGY.tag} titleLines={TECHNOLOGY.titleLines} tone="dark" />
        <div className="flex flex-col gap-3">
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {TECHNOLOGY.achievements.map((achievement) => {
              const Icon = HOME_ICONS[achievement.icon];
              return (
                <li key={achievement.id} className="flex flex-col gap-2 rounded-xl bg-white/10 p-5 lg:p-7">
                  <Icon className="size-8 text-primary-soft" />
                  <p className="text-title-1 text-white">{achievement.title}</p>
                  <p className="text-body text-primary-soft">{achievement.description}</p>
                </li>
              );
            })}
          </ul>
          <p className="text-center text-caption text-primary-soft">{TECHNOLOGY.notice}</p>
        </div>
        <FinalCtaCard />
      </div>
    </HomeScreen>
  );
}
