import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { getMetadataBase, getOgImagePath } from "@/lib/site";
import "./globals.css";

const SITE_TITLE = "성구 | 인디웨이";
const SITE_DESCRIPTION =
  "프로덕트 빌더 · Micro SaaS · AI 활용 제작 — 성구 포트폴리오";

const ogImagePath = getOgImagePath();

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: SITE_TITLE,
    template: "%s | 성구",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "성구",
    "인디웨이",
    "Micro SaaS",
    "프로덕트 빌더",
    "1인 기업",
    "Next.js",
    "포트폴리오",
  ],
  authors: [{ name: "성구", url: "https://seonggoos.com" }],
  creator: "성구",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: "인디웨이",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: `${SITE_TITLE} — 미리보기 이미지`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
