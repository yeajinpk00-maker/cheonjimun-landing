// `/` 화면 5 — 천지문을 만든 기술. 어두운(ink) 배경, 비주얼캠프 실적 카드 3개 + 안내·출처 + 마지막 CTA 카드 (SPEC 5-1)
// 실적은 비주얼캠프 전체 실적이라 천지문 실적처럼 보이지 않도록 안내 문구를 같은 화면에 붙인다 (SPEC 3장)
import { FinalCtaCard } from "@/components/home/FinalCtaCard";
import { HOME_ICONS } from "@/components/home/home-icons";
import { HomeScreen, SCREEN_STACK_CLASS_NAME } from "@/components/home/HomeScreen";
import { ScreenHeading } from "@/components/home/ScreenHeading";
import { MobileLines } from "@/components/ui/MobileLines";
import { SourceInfo } from "@/components/ui/SourceInfo";
import { TECHNOLOGY } from "@/content/home";

const TECHNOLOGY_TITLE_ID = "home-technology-title";

export function TechnologySection() {
  return (
    <HomeScreen titleId={TECHNOLOGY_TITLE_ID} tone="dark">
      <div className={SCREEN_STACK_CLASS_NAME}>
        <ScreenHeading
          titleId={TECHNOLOGY_TITLE_ID}
          tag={TECHNOLOGY.tag}
          titleLines={TECHNOLOGY.titleLines}
          tone="dark"
        />
        <div className="flex flex-col gap-3">
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {TECHNOLOGY.achievements.map((achievement) => {
              const Icon = HOME_ICONS[achievement.icon];
              return (
                // 768 미만은 가로형(왼쪽 아이콘 | 오른쪽 숫자 + 설명)으로 카드 높이를 줄이고, 이상은 세로형 3열
                <li
                  key={achievement.id}
                  className="flex items-center gap-4 rounded-xl bg-white/10 px-5 py-4 md:flex-col md:items-stretch md:gap-2 md:p-5 lg:p-7"
                >
                  <Icon className="size-8 shrink-0 text-primary-soft" />
                  <div className="flex flex-col gap-1 md:gap-2">
                    <p className="text-title-1 text-white">{achievement.title}</p>
                    <p className="text-body text-primary-soft">
                      {typeof achievement.description === "string" ? (
                        achievement.description
                      ) : (
                        <MobileLines lines={achievement.description} />
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="text-center text-caption text-primary-soft">
            <span className="max-lg:block">{TECHNOLOGY.notice.firstLine}</span> {TECHNOLOGY.notice.rest}{" "}
            {/* 출처는 안내 끝 ⓘ 말풍선 안(어두운 배경용 색). 줄 위에 맞추고 2 내려 글 줄 높이(18/20)를 늘리지 않으면서 글과 세로 가운데를 맞춘다 */}
            <SourceInfo
              buttonLabel={TECHNOLOGY.notice.sourceButtonLabel}
              source={TECHNOLOGY.notice.source}
              tone="dark"
              className="mt-0.5 align-top"
            />
          </p>
        </div>
        <FinalCtaCard />
      </div>
    </HomeScreen>
  );
}
