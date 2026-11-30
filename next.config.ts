import type { NextConfig } from "next";

// 모든 페이지·API 응답에 붙이는 보안 헤더 (SPEC 7장).
// CSP는 Next.js 인라인 스크립트와 충돌할 위험이 있어 이번 범위에서 넣지 않는다
const SECURITY_HEADERS = [
  // 응답의 Content-Type을 브라우저가 추측해 바꾸지 않게 한다
  { key: "X-Content-Type-Options", value: "nosniff" },
  // 다른 사이트로 이동할 때는 주소 전체가 아닌 출처만 보낸다
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // 다른 사이트가 이 페이지를 iframe에 넣지 못하게 한다 (클릭재킹 방지)
  { key: "X-Frame-Options", value: "DENY" },
  // 쓰지 않는 기기 권한은 처음부터 막는다
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
