"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.removeItem);
  const setQty = useCart((s) => s.setQty);
  const subtotal = useCart((s) => s.subtotal)();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">장바구니</h1>
      {items.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-black/10 p-6">
          <p className="text-black/60">장바구니가 비었습니다.</p>
          <Link href="/menu" className="mt-4 inline-block">
            <Button>메뉴 보러가기</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr,360px]">
          <div className="space-y-4">
            {items.map((i) => (
              <div key={i.id} className="rounded-3xl border border-black/10 bg-white p-4">
                <div className="flex gap-4">
                  <div className="relative h-24 w-32 overflow-hidden rounded-2xl bg-black/5">
                    {i.image ? <Image src={i.image} alt={i.name} fill className="object-cover" /> : null}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-medium">{i.name}</div>
                        <div className="mt-1 text-xs text-black/60 space-y-0.5">
                          {i.selectedOptions.map((o) => (
                            <div key={o.optionId}>{o.optionName}: {o.valueLabel}</div>
                          ))}
                        </div>
                      </div>
                      <button className="text-sm text-black/50 hover:text-black" onClick={() => remove(i.id)}>삭제</button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button className="h-9 w-9 rounded-xl border border-black/10 hover:bg-black/5" onClick={() => setQty(i.id, i.qty - 1)}>-</button>
                        <div className="min-w-10 text-center text-sm font-medium">{i.qty}</div>
                        <button className="h-9 w-9 rounded-xl border border-black/10 hover:bg-black/5" onClick={() => setQty(i.id, i.qty + 1)}>+</button>
                      </div>
                      <div className="text-sm font-semibold">{(i.unitPrice * i.qty).toLocaleString()}원</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-5 h-fit">
            <div className="flex items-center justify-between text-sm">
              <span className="text-black/60">상품 합계</span>
              <span className="font-semibold">{subtotal.toLocaleString()}원</span>
            </div>
            <div className="mt-4 text-xs text-black/60">
              배송비/무료배송 조건은 상품별 정책에 따라 확장 가능.
            </div>

            <Link href="/checkout" className="mt-5 block">
              <Button className="w-full">주문하기</Button>
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
