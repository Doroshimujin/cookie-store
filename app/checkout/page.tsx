"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui";

type Customer = {
  name: string;
  phone: string;
  address1: string;
  address2: string;
  memo?: string;
};

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal)();
  const clear = useCart((s) => s.clear);

  const [customer, setCustomer] = useState<Customer>({
    name: "",
    phone: "",
    address1: "",
    address2: "",
    memo: "",
  });

  const [payMethod, setPayMethod] = useState<"toss" | "bank">("toss");

  const total = useMemo(() => subtotal, [subtotal]);

  const canPay = items.length > 0 && customer.name && customer.phone && customer.address1;

  async function handlePay() {
    if (!canPay) {
      alert("주문자/배송 정보를 입력하세요.");
      return;
    }

    // 주문 스냅샷(데모: localStorage)
    const order = {
      id: "ORD-" + Date.now(),
      createdAt: new Date().toISOString(),
      customer,
      items,
      amount: total,
      payMethod,
    };
    localStorage.setItem("last_order", JSON.stringify(order));

    if (payMethod === "bank") {
      alert("무통장 입금 안내(데모): 계좌/입금자명 안내 페이지로 연결하도록 구현하세요.");
      clear();
      window.location.href = "/order/success";
      return;
    }

    // ✅ 토스페이먼츠 연동 위치
    // 1) 서버에서 결제 준비(주문명/금액/주문ID)
    // 2) 토스 결제창 호출
    //
    // 이 스타터는 '실결제'를 강제하지 않기 위해 버튼만 제공합니다.
    // 실제 연동 시: /api/toss/ready 와 /api/toss/confirm 를 사용하도록 바꾸세요.

    alert("토스 결제 연동은 키 발급 후 활성화하세요(현재는 데모). 주문은 성공 페이지로 이동합니다.");
    clear();
    window.location.href = "/order/success";
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">주문/결제</h1>

      {items.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-black/10 p-6 text-black/60">
          장바구니가 비었습니다.
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr,360px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-black/10 bg-white p-5">
              <h2 className="font-semibold">배송 정보</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="text-sm">
                  이름
                  <input className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" value={customer.name}
                    onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))} />
                </label>
                <label className="text-sm">
                  연락처
                  <input className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" value={customer.phone}
                    onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))} placeholder="010-0000-0000" />
                </label>
                <label className="text-sm sm:col-span-2">
                  주소(기본)
                  <input className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" value={customer.address1}
                    onChange={(e) => setCustomer((c) => ({ ...c, address1: e.target.value }))} />
                </label>
                <label className="text-sm sm:col-span-2">
                  주소(상세)
                  <input className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" value={customer.address2}
                    onChange={(e) => setCustomer((c) => ({ ...c, address2: e.target.value }))} />
                </label>
                <label className="text-sm sm:col-span-2">
                  배송 메모(선택)
                  <input className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" value={customer.memo}
                    onChange={(e) => setCustomer((c) => ({ ...c, memo: e.target.value }))} />
                </label>
              </div>
            </section>

            <section className="rounded-3xl border border-black/10 bg-white p-5">
              <h2 className="font-semibold">결제 수단</h2>
              <div className="mt-3 grid gap-2">
                <button className={`rounded-2xl border px-3 py-3 text-left ${payMethod==="toss" ? "border-black bg-black text-white" : "border-black/10 hover:bg-black/5"}`}
                  onClick={() => setPayMethod("toss")} type="button">
                  토스페이먼츠(카드/간편결제) — (연동 준비)
                </button>
                <button className={`rounded-2xl border px-3 py-3 text-left ${payMethod==="bank" ? "border-black bg-black text-white" : "border-black/10 hover:bg-black/5"}`}
                  onClick={() => setPayMethod("bank")} type="button">
                  무통장 입금(데모)
                </button>
              </div>
              <p className="mt-2 text-xs text-black/60">
                정식 운영은 PG 승인 후 토스 결제창을 붙이면 됩니다.
              </p>
            </section>
          </div>

          <aside className="rounded-3xl border border-black/10 bg-white p-5 h-fit">
            <div className="text-sm text-black/60">결제 금액</div>
            <div className="mt-2 text-2xl font-semibold">{total.toLocaleString()}원</div>
            <Button className="mt-5 w-full" onClick={handlePay} disabled={!canPay}>
              결제하기
            </Button>
            {!canPay ? <p className="mt-2 text-xs text-red-600">필수 정보(이름/연락처/주소)를 입력하세요.</p> : null}
          </aside>
        </div>
      )}
    </main>
  );
}
