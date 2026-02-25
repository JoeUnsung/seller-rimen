import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "세컨드포트폴리오 | 리맨",
  description:
    "직장인을 포트폴리오 경영자로 전환시키는 개인 브랜딩 고급 코칭",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
