"use client";

import Link from "next/link";
import { Button } from "@/components/ui";

export default function SuccessPage() {
  const orderRaw = typeof window !== "undefined" ? localStorage.getItem("last_order") : null;
  const order = orderRaw ? JSON.parse(orderRaw) : null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-14">
      <div className="rounded-3xl border border-black/10 bg-white p-8">
        <h1 className="text-2xl font-semibold">주문이 접수되었습니다</h1>
        <p className="mt-2 text-black/60">정식 결제 연동 시에는 결제 성공/실패 콜백으로 분기하세요.</p>

        {order ? (
          <div className="mt-6 rounded-2xl bg-black/5 p-4 text-sm">
            <div className="font-medium">주문번호: {order.id}</div>
            <div className="mt-1 text-black/70">금액: {Number(order.amount).toLocaleString()}원</div>
          </div>
        ) : null}

        <div className="mt-6 flex gap-3">
          <Link href="/menu"><Button>전체메뉴</Button></Link>
          <Link href="/"><Button variant="outline">홈</Button></Link>
        </div>
      </div>
    </main>
  );
}
