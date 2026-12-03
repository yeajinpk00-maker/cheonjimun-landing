// `/` 화면 1 — 첫 화면 캐러셀(1장 서비스 소개, 2장 7일 발자국 챌린지) (SPEC 5-1)
// 장 내용은 서버 컴포넌트로 그려 클라이언트 캐러셀에 넘기므로, 넘기기 동작만 브라우저 코드가 된다
import { ChallengeSlide } from "@/components/home/ChallengeSlide";
import { HomeCarousel } from "@/components/home/HomeCarousel";
import { HomeScreen } from "@/components/home/HomeScreen";
import { ServiceSlide } from "@/components/home/ServiceSlide";
import { CHALLENGE_SLIDE, HOME_CAROUSEL, SERVICE_SLIDE } from "@/content/home";

// 화면 이름은 페이지의 유일한 h1(1장 제목)
const SERVICE_TITLE_ID = "home-service-title";
const CHALLENGE_TITLE_ID = "home-challenge-title";

export function HeroCarouselSection() {
  return (
    // 768 미만은 첫 화면이 한 화면(헤더 아래)에 들어오게 위아래 여백을 줄인다
    <HomeScreen titleId={SERVICE_TITLE_ID} tone="soft" padding="compactOnMobile">
      <HomeCarousel
        label={HOME_CAROUSEL.label}
        tabListLabel={HOME_CAROUSEL.tabListLabel}
        previousLabel={HOME_CAROUSEL.previousLabel}
        nextLabel={HOME_CAROUSEL.nextLabel}
        swipeGuideLabel={HOME_CAROUSEL.swipeGuideLabel}
        swipeGuideScreenReaderText={HOME_CAROUSEL.swipeGuideScreenReaderText}
        shortcut={{ label: HOME_CAROUSEL.shortcutLabel, slideId: CHALLENGE_SLIDE.id }}
        slides={[
          {
            id: SERVICE_SLIDE.id,
            name: SERVICE_SLIDE.name,
            tabLabel: SERVICE_SLIDE.tabLabel,
            content: <ServiceSlide titleId={SERVICE_TITLE_ID} />,
          },
          {
            id: CHALLENGE_SLIDE.id,
            name: CHALLENGE_SLIDE.name,
            tabLabel: CHALLENGE_SLIDE.tabLabel,
            content: <ChallengeSlide titleId={CHALLENGE_TITLE_ID} />,
          },
        ]}
      />
    </HomeScreen>
  );
}
