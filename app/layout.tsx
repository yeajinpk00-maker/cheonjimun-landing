import type { Metadata } from "next";

import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { HOME_PATH, SITE_METADATA, SITE_OPEN_GRAPH, SITE_URL, SKIP_LINK } from "@/content/site";

import "./globals.css";

// 공유 이미지(app/opengraph-image.png)·아이콘(app/icon.png, app/apple-icon.png)은 파일 규칙으로 Next가 <head>에 넣는다
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_METADATA.defaultTitle,
    template: SITE_METADATA.titleTemplate,
  },
  description: SITE_METADATA.description,
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.description,
    url: HOME_PATH,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <Header />
        {/* 바로가기로 포커스를 받는 도착점이라 tabIndex -1(Tab 순서에는 없음). 본문 전체에 포커스 테두리가 생기지 않게 main만 outline을 끈다 */}
        <main id={SKIP_LINK.targetId} tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
