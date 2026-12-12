import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "사주온 — 당신의 운명에는 이유가 있습니다",
  description: "타고난 기운과 앞으로의 흐름을 깊이 있게 읽는 프리미엄 사주 분석",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "사주온 | SAJUON",
    description: "당신의 운명에는 이유가 있습니다.",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101014",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
