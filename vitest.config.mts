// Vitest 설정 — API·lib 테스트만 있어 node 환경으로 충분하다 (jsdom·React 플러그인 불필요)
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // tsconfig.json의 "@/*" 별칭을 Vite 내장 기능으로 따른다 (vite-tsconfig-paths 패키지 없이)
    tsconfigPaths: true,
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
