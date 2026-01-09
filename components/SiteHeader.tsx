"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui";

export function SiteHeader() {
  const items = useCart((s) => s.items);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight">쿠키멜로우</Link>
        <nav className="flex items-center gap-2">
          <Link href="/menu" className="text-sm text-black/70 hover:text-black">전체메뉴</Link>
          <Link href="/featured" className="text-sm text-black/70 hover:text-black">인기메뉴</Link>
          <Link href="/cart">
            <Button variant="outline" className="gap-2">
              장바구니 <span className="rounded-full bg-black/5 px-2 py-0.5 text-xs">{count}</span>
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
