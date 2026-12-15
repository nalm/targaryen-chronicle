import type { Metadata } from 'next';
import Script from 'next/script';
import { Cinzel, Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
});

const notoSerifKr = Noto_Serif_KR({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif-kr',
});

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-kr',
});

export const metadata: Metadata = {
  title: "타르가르옌 가문과 용의 계보",
  description: "『하우스 오브 드래곤』과 『왕좌의 게임』의 타르가르옌 가계도, 용과 기수의 계보를 탐색합니다. 시대별 인물 관계와 흑색파·녹색파를 비교합니다. 스포일러를 포함합니다.",
  alternates: {
    canonical: "https://targaryen.nalm.info/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "nalm",
    url: "https://targaryen.nalm.info/",
    title: "타르가르옌 가문과 용의 계보",
    description: "『하우스 오브 드래곤』과 『왕좌의 게임』의 타르가르옌 가계도, 용과 기수의 계보를 탐색합니다. 시대별 인물 관계와 흑색파·녹색파를 비교합니다. 스포일러를 포함합니다.",
    images: [{"url": "https://www.nalm.info/assets/work-og/targaryen.png", "alt": "타르가르옌 가문과 용의 계보"}],
  },
  twitter: {
    card: "summary_large_image",
    title: "타르가르옌 가문과 용의 계보",
    description: "『하우스 오브 드래곤』과 『왕좌의 게임』의 타르가르옌 가계도, 용과 기수의 계보를 탐색합니다. 시대별 인물 관계와 흑색파·녹색파를 비교합니다. 스포일러를 포함합니다.",
    images: ["https://www.nalm.info/assets/work-og/targaryen.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`dark ${cinzel.variable} ${notoSerifKr.variable} ${notoSansKr.variable}`}
    >
      <body className="bg-[#09080c] text-[#ece6da] antialiased selection:bg-[#b91c1c]/40 selection:text-[#f5dfa0]">
        {children}
      <Script src="/public-project-analytics.js" strategy="lazyOnload" /></body>
    </html>
  );
}
