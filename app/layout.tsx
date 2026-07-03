import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_KR } from "next/font/google";
import BackgroundDecor from "@/components/BackgroundDecor";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "내 성격에 딱 맞는 IT 부캐 찾기",
  description:
    "출근길 내 모습으로 알아보는 'IT 부캐' 테스트. 8개의 질문으로 알아보는 나의 IT 직무 페르소나.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="min-h-screen font-sans text-slate-50 antialiased">
        <BackgroundDecor />
        {children}
      </body>
    </html>
  );
}
