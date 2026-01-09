import "./globals.css";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "쿠키멜로우 | 공식 주문",
  description: "수제 쿠키/쫀득쿠키/두바이초코/딸기모찌",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-black">
        <SiteHeader />
        {children}
        <footer className="mt-16 border-t border-black/10">
          <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-black/60">
            <div className="font-medium text-black">쿠키멜로우</div>
            <div className="mt-2 leading-relaxed">
              사업자 정보/환불/배송/개인정보처리방침 등은 실제 운영 정보로 교체하세요.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
