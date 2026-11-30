// Vitest 설정 — 기본은 node 환경. 폼 테스트 파일만 상단 주석(@vitest-environment jsdom)으로 jsdom을 쓴다
// TSX는 Vite 내장 변환이 tsconfig의 "jsx": "react-jsx"를 따르므로 React 플러그인이 필요 없다
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // tsconfig.json의 "@/*" 별칭을 Vite 내장 기능으로 따른다 (vite-tsconfig-paths 패키지 없이)
    tsconfigPaths: true,
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
