// 없는 주소(404) 안내 — 망원경 캐릭터(장식) + 제목·설명 + 홈·챌린지로 돌아가는 버튼 두 개. 헤더·푸터는 layout이 그린다
// 모든 페이지와 함께 전송되는 not-found에 쓰이므로 클라이언트 코드 없이 서버 컴포넌트로 둔다
import { TelescopeMascot } from "@/components/event/TelescopeMascot";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { NOT_FOUND } from "@/content/site";

// 캔버스 비율(718:864)에 맞춘 짝수 칸 160×192, 768 이상 200×240
const MASCOT_IMAGE_SIZES = "(min-width: 768px) 200px, 160px";

export function NotFoundSection() {
  const { title, description, primaryLink, secondaryLink } = NOT_FOUND;

  return (
    // 내용이 짧아 푸터 위에 흰 여백이 남지 않게 헤더 아래 한 화면을 채우고 내용은 세로 가운데에 둔다.
    // min-h-screen-below-header는 768 이상 헤더(72)만 빼므로, 헤더가 두 줄(100)인 768 미만에는 쓰지 않는다
    <section
      aria-labelledby="not-found-title"
      className="bg-primary-soft py-16 md:flex md:min-h-screen-below-header md:items-center md:py-24"
    >
      <Container className="flex flex-col items-center gap-4 text-center">
        <div aria-hidden="true">
          <TelescopeMascot className="relative h-48 w-40 md:h-60 md:w-50" sizes={MASCOT_IMAGE_SIZES} />
        </div>
        <h1 id="not-found-title" className="text-display text-ink">
          {title}
        </h1>
        <p className="text-body-lg text-ink">{description}</p>
        <div className="flex w-full flex-col gap-3 pt-2 md:w-auto md:flex-row">
          <ButtonLink href={primaryLink.href} shape="pill">
            {primaryLink.label}
          </ButtonLink>
          <ButtonLink href={secondaryLink.href} variant="outline" shape="pill">
            {secondaryLink.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
