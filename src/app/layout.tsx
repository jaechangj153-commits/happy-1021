import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooterLinks } from "@/components/SiteFooterLinks";
import { TaiwanSeminaryWeekPlan } from "@/components/TaiwanSeminaryWeekPlan";
import "./globals.css";

export const metadata: Metadata = {
  title: "해피배움",
  description: "성경을 알고, 개혁주의 신학으로 정리하고, 예배의 언어로 노래합니다.",
};

const navigationItems = [
  { href: "/", labelKo: "홈", labelZh: "首頁" },
  { href: "/bible", labelKo: "성경 강의", labelZh: "聖經講解" },
  { href: "/seminary", labelKo: "신학교육", labelZh: "神學教育" },
  { href: "/theology", labelKo: "개혁주의 신학", labelZh: "改革宗神學" },
  { href: "/homiletics", labelKo: "설교학", labelZh: "講道學" },
  { href: "/comparative", labelKo: "비교종교학", labelZh: "比較宗教學" },
  { href: "/worship", labelKo: "찬양", labelZh: "讚美／敬拜" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <div className="min-h-screen">
          <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
              <Link href="/" className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 text-sm font-bold text-slate-950">
                  해
                </span>
                <span className="flex flex-col">
                  <span className="text-lg font-semibold tracking-tight text-white">
                    해피배움
                  </span>
                  <span className="text-xs text-slate-400">
                    改革宗聖經 · 訓練 · 敬拜
                  </span>
                </span>
              </Link>
              <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="transition hover:text-white"
                  >
                    <span className="inline-flex flex-col leading-tight">
                      <span>{item.labelKo}</span>
                      <span className="text-[11px] text-slate-500">{item.labelZh}</span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
                >
                  <span className="inline-flex flex-col leading-tight">
                    <span>수강 문의</span>
                    <span className="text-[11px] text-slate-600">報名諮詢</span>
                  </span>
                </Link>
              </nav>
            </div>
          </header>

          {children}

          <TaiwanSeminaryWeekPlan />

          <footer className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-slate-400">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p>© 2026 해피배움. All rights reserved.</p>
                <div className="flex flex-wrap gap-4">
                  {navigationItems.slice(1).map((item) => (
                    <Link key={item.href} href={item.href} className="hover:text-white">
                      <span className="inline-flex flex-col leading-tight">
                        <span>{item.labelKo}</span>
                        <span className="text-[11px] text-slate-600">{item.labelZh}</span>
                      </span>
                    </Link>
                  ))}
                  <Link href="/contact" className="hover:text-white">
                    <span className="inline-flex flex-col leading-tight">
                      <span>수강 문의</span>
                      <span className="text-[11px] text-slate-600">報名諮詢</span>
                    </span>
                  </Link>
                </div>
              </div>
              <SiteFooterLinks />
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
