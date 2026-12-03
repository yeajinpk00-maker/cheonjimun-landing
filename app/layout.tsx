import type { Metadata } from "next";

import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HOME_PATH, SITE_METADATA, SITE_OPEN_GRAPH, SITE_URL } from "@/content/site";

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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
