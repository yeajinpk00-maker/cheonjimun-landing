# CLAUDE.md — 천지문 랜딩 작업 규칙

@AGENTS.md

이 프로젝트는 비주얼캠프 과제 "천지문 랜딩페이지 + 이벤트 신청 기능"이다.
평가 기준 5번 **"코드 구조와 가독성, 테스트"**가 채점 항목이므로, 동작만 하는 코드가 아니라 **읽히는 코드**를 목표로 한다.

---

## 1. 기준 문서 (우선순위 순)

1. `docs/SPEC.md` 1장 — 과제 원문 요구사항 (변경 불가)
2. `docs/SPEC.md` — 기획·페이지 구성·폼·API 계약·테스트 케이스·완료 기준
3. `docs/STYLE_GUIDE.md` — 색·글자·간격·컴포넌트·모션 규칙
4. 이 파일 — 코드 작성 규칙

문서와 다르게 구현해야 할 이유가 생기면 **구현 전에 멈추고 보고**한다. 문서에 없는 기능·문구·수치는 만들지 않는다.

---

## 2. 작업 방식

1. **계획 먼저**: 작업 전 `목표 / 바꿀 파일 / 이유 / 확인 방법`을 제시하고 승인 후 구현한다.
2. **범위 지키기**: 요청받은 단계 밖의 파일·기능은 수정하지 않는다. 필요하면 보고만 한다.
3. **패키지 추가는 사전 승인**: 승인된 패키지 — `zod`, `vitest`, 폼 테스트용 `jsdom`·`@testing-library/react`·`@testing-library/dom`·`@testing-library/user-event`(+ JSX 변환에 꼭 필요하면 `@vitejs/plugin-react`). 그 외는 묻는다.
4. **검증 후 보고**: 변경 뒤 아래 명령을 실행하고 결과를 그대로 보고한다.
5. **Next.js 16 기준**: API·설정이 불확실하면 기억에 의존하지 말고 `node_modules/next/dist/docs/` 또는 공식 문서로 확인한다.
6. **커밋은 반자동**: 작업 후 lint·typecheck·test·build가 모두 통과하면 완료 보고에 **커밋 메시지 초안**을 붙인다. 사용자가 화면을 확인하고 "커밋해"라고 하면 그때 커밋한다. 검증이 하나라도 실패하면 커밋을 제안하지 않는다.
   - 메시지 형식: `type: 한국어 요약` — `feat`(기능) · `fix`(수정) · `style`(UI 스타일) · `refactor` · `test` · `docs` · `chore`(설정)
   - 한 커밋 = 한 단계의 한 가지 목적. 관련 없는 변경을 섞지 않는다.

### 명령어

| 목적 | 명령 |
|---|---|
| 개발 서버 | `npm run dev` |
| 린트 | `npm run lint` |
| 타입 검사 | `npm run typecheck` (`tsc --noEmit`) |
| 테스트 | `npm test` (`vitest run`) |
| 빌드 | `npm run build` |

`typecheck`, `test` 스크립트가 없으면 해당 단계에서 추가한다.

### 완료 보고 형식

```
## 변경 파일
## 동작 설명 (면접에서 설명할 수 있게, Python/FastAPI 비유 환영)
## 실행한 명령과 결과
## 남은 이슈 / 확인 필요
## 커밋 메시지 초안 (검증 전부 통과 시에만)
```

---

## 3. 폴더 구조

```
app/
  layout.tsx                  # 공통 <html>, 폰트, Header, Footer, 기본 metadata
  page.tsx                    # /      서비스 랜딩 (섹션 조립만)
  event/page.tsx              # /event 챌린지 (섹션 조립만)
  api/applications/route.ts   # POST 핸들러 — HTTP 처리만, 로직은 lib로
  globals.css                 # Tailwind + @theme 디자인 토큰 (유일한 토큰 정의 위치), Pretendard dynamic-subset @import
components/
  layout/                     # Header, Footer
  ui/                         # 재사용 UI: Button, Card, Pill, Container, Section, PhoneFrame ...
  home/                       # / 전용 섹션: HeroSection, ReadingFlowSection ...
  event/                      # /event 전용: EventHeroSection, FootprintTrack, ApplicationForm ...
content/
  home.ts, event.ts, site.ts  # 화면 문구·반복 목록 데이터 (단계, 코스, 유의사항, 메뉴)
lib/
  application/
    constants.ts              # GRADES, COURSES — API 값 + 화면 라벨
    schema.ts                 # zod 스키마 + z.infer 타입 (폼·서버 공유)
    validate-application.ts   # 요청 본문 → 검증 결과 (순수 함수)
  api/
    response.ts               # 성공/실패 응답 생성 헬퍼, 에러 코드 상수
  utils/cn.ts                 # className 결합 헬퍼 (외부 패키지 없이)
hooks/
  use-application-form.ts     # 폼 상태 5종 + 제출 로직
types/
  api.ts                      # ApiSuccess / ApiError 응답 타입
tests/
  api/applications.test.ts    # SPEC 8장 API 테스트
  lib/schema.test.ts          # 스키마 단위 테스트
  lib/submit-application.test.ts  # 응답 해석 테스트
  components/application-form.test.tsx  # 폼 동작 테스트 (jsdom)
public/images/                # 앱 캡처 (WebP)
docs/                         # SPEC.md, STYLE_GUIDE.md
```

**계층 원칙** (FastAPI의 router → service → schema 분리와 같다)

- `app/**/page.tsx`: 섹션 컴포넌트를 순서대로 놓기만 한다. 마크업·로직을 직접 쓰지 않는다.
- `app/api/**/route.ts`: 요청 파싱 → `lib` 호출 → 응답 반환. 검증 규칙을 직접 쓰지 않는다.
- `lib/`: React·Next.js에 의존하지 않는 순수 TypeScript. 테스트하기 쉬운 단위.
- `content/`: 문구는 컴포넌트에서 분리한다. 단, 한 번만 쓰는 짧은 제목은 컴포넌트에 둬도 된다.

---

## 4. 네이밍

| 대상 | 규칙 | 예 |
|---|---|---|
| 컴포넌트 파일·이름 | PascalCase, 파일명 = 컴포넌트명 | `HeroSection.tsx` |
| 그 외 파일 | kebab-case | `validate-application.ts` |
| 훅 | `use` + 동사/명사 | `useApplicationForm` |
| 함수 | 동사로 시작 | `validateApplication`, `createErrorResponse` |
| boolean | `is` / `has` / `can` | `isSubmitting` |
| 상수 | UPPER_SNAKE_CASE | `GRADES`, `ERROR_CODES` |
| 타입 | PascalCase, Props는 `컴포넌트명Props` | `ButtonProps`, `ApplicationInput` |
| 이벤트 핸들러 | `handle` + 대상 + 동작 | `handleFormSubmit` |

식별자는 영어, 주석·사용자 문구는 한국어. 축약어 금지(`btn`, `app` → `button`, `application`).

---

## 5. 컴포넌트 규칙

- **서버 컴포넌트가 기본**. `"use client"`는 상태·이벤트가 필요한 컴포넌트(신청 폼)에만 붙인다.
- 한 파일 한 컴포넌트. 150줄을 넘거나 역할이 둘이면 분리한다.
- props는 `type XxxProps`로 명시한다. `any` 금지.
- `export default`는 `page.tsx` / `layout.tsx`만. 나머지는 named export.
- 반복 마크업은 `content/`의 배열 + `map`. `key`는 index가 아닌 고유 값.
- **시맨틱 마크업**: 페이지당 `h1` 1개, 섹션은 `<section aria-labelledby>`, 제목 단계 건너뛰지 않기. 링크는 `<a>`/`Link`, 동작은 `<button>`.
- **접근성**: 모든 입력에 `<label>`, 오류는 `aria-invalid` + `aria-describedby`, 성공·실패 안내는 `role="status"`/`role="alert"`, 장식 아이콘 `aria-hidden`, 이미지 `alt` 필수.
- 이미지는 `next/image`.

---

## 6. 스타일 규칙

- Tailwind 유틸리티 클래스 사용. **`docs/STYLE_GUIDE.md`의 토큰만** 쓴다.
- **금지**: 임의 hex(`#xxxxxx`), 임의 값(`text-[17px]`, `mt-[13px]`), 인라인 `style`, 토큰 외 색.
- **px 값은 모두 짝수 정수** (STYLE_GUIDE 0장). 홀수·소수 px가 생기는 값(예: `p-[5px]`, `leading-[1.3]`처럼 소수 px를 만드는 배율)은 쓰지 않는다.
- 글자 크기 7단계(`display`~`caption`)는 반응형 값까지 `globals.css` 한 곳에 정의하고, 컴포넌트는 이름만 쓴다.
- 모바일 우선: 기본 클래스 = 모바일, `md:`(768) · `lg:`(1024)로 확장.
- hover는 마우스 환경에서만, focus는 `focus-visible` 공통 스타일, `prefers-reduced-motion` 대응 (STYLE_GUIDE 7장).
- 조건부 클래스가 길어지면 `cn()`으로 정리하고, 변형(variant)은 객체 맵으로 표현한다.

---

## 7. API 규칙 (`POST /api/applications`)

- 요청·응답·상태 코드·에러 코드는 **SPEC 7장 그대로**. 바꾸려면 먼저 보고.
- 처리 순서: Content-Type 확인(415) → 본문 크기(413 `PAYLOAD_TOO_LARGE`) → JSON 파싱(400 `INVALID_JSON`) → 객체 여부(400 `INVALID_BODY`) → zod 검증(400 `VALIDATION_ERROR` + 필드별 메시지) → 200.
- 예상 못 한 오류는 `try/catch`로 잡아 500 `INTERNAL_ERROR`, 내부 정보(스택 등) 노출 금지.
- 응답은 항상 `lib/api/response.ts` 헬퍼로 만들어 형식을 통일한다.
- **이메일은 응답·로그 어디에도 남기지 않는다.** 데이터는 저장하지 않는다.
- 검증 메시지는 사용자에게 그대로 보여줄 수 있는 한국어 문장.

---

## 8. 테스트 규칙

- Vitest. `route.ts`의 `POST`를 직접 import해 `new Request(...)`로 호출하고 상태 코드와 JSON을 검사한다(서버 실행 없음).
- SPEC 8장의 9개 케이스를 모두 포함. 테스트 이름은 한국어 문장: `"이메일 형식이 틀리면 400과 fields.email을 반환한다"`.
- 테스트마다 한 가지 동작만 검증. 공통 요청 생성은 헬퍼 함수로.
- 스키마 경계값(닉네임 1/2/12/13자, 공백만)은 `tests/lib/schema.test.ts`에서.
- `npm test`는 감시 모드 없이 한 번 실행 후 종료해야 한다(CI용).

---

## 9. 주석·코드 품질

- 주석은 **왜**를 쓴다(무엇은 코드가 말하게). 파일 상단에 한 줄 역할 설명.
- `lib/`의 export 함수에는 JSDoc 한 줄 이상.
- 매직 넘버 금지 → 이름 있는 상수(`NICKNAME_MAX_LENGTH = 12`).
- `console.log` 남기지 않기, 사용하지 않는 코드·import 삭제, `// TODO` 남기지 않기.
- `npm run lint`, `npm run typecheck` 경고 0을 유지한다.
