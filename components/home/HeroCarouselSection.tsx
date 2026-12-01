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
    <HomeScreen titleId={SERVICE_TITLE_ID} tone="soft">
      <HomeCarousel
        label={HOME_CAROUSEL.label}
        previousLabel={HOME_CAROUSEL.previousLabel}
        nextLabel={HOME_CAROUSEL.nextLabel}
        shortcut={{ label: HOME_CAROUSEL.shortcutLabel, slideId: CHALLENGE_SLIDE.id }}
        slides={[
          { id: SERVICE_SLIDE.id, name: SERVICE_SLIDE.name, content: <ServiceSlide titleId={SERVICE_TITLE_ID} /> },
          {
            id: CHALLENGE_SLIDE.id,
            name: CHALLENGE_SLIDE.name,
            content: <ChallengeSlide titleId={CHALLENGE_TITLE_ID} />,
          },
        ]}
      />
    </HomeScreen>
  );
}
