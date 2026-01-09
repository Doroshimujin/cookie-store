"use client";

import { useMemo, useState } from "react";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/cart";

export function AddToCartClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const add = useCart((s) => s.addItem);

  const selectedOptions = useMemo(() => {
    const opts = product.options || [];
    return opts.map((o) => {
      const valueId = selected[o.id] ?? o.values[0]?.id;
      const value = o.values.find((v) => v.id === valueId) ?? o.values[0];
      return {
        optionId: o.id,
        optionName: o.name,
        valueId: value.id,
        valueLabel: value.label,
        priceDelta: value.priceDelta,
      };
    });
  }, [product.options, selected]);

  const totalUnit = useMemo(() => product.basePrice + selectedOptions.reduce((s, v) => s + v.priceDelta, 0), [product.basePrice, selectedOptions]);
  const total = totalUnit * qty;

  const requiredMissing = useMemo(() => {
    const opts = product.options || [];
    return opts.some((o) => o.required && !selected[o.id]);
  }, [product.options, selected]);

  return (
    <div className="mt-4 space-y-4">
      {(product.options || []).map((o) => (
        <div key={o.id}>
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">{o.name}{o.required ? <span className="text-red-600"> *</span> : null}</div>
            <div className="text-xs text-black/50">옵션 선택</div>
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2">
            {o.values.map((v) => {
              const active = (selected[o.id] ?? o.values[0].id) === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelected((s) => ({ ...s, [o.id]: v.id }))}
                  className={[
                    "w-full rounded-2xl border px-3 py-2 text-left text-sm transition",
                    active ? "border-black bg-black text-white" : "border-black/10 bg-white hover:bg-black/5",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between">
                    <span>{v.label}</span>
                    <span className={active ? "text-white/80" : "text-black/50"}>
                      {v.priceDelta === 0 ? "" : (v.priceDelta > 0 ? `+${v.priceDelta.toLocaleString()}원` : `${v.priceDelta.toLocaleString()}원`)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button className="h-9 w-9 rounded-xl border border-black/10 hover:bg-black/5" onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
          <div className="min-w-10 text-center text-sm font-medium">{qty}</div>
          <button className="h-9 w-9 rounded-xl border border-black/10 hover:bg-black/5" onClick={() => setQty((q) => q + 1)}>+</button>
        </div>

        <div className="text-right">
          <div className="text-xs text-black/50">합계</div>
          <div className="text-lg font-semibold">{total.toLocaleString()}원</div>
        </div>
      </div>

      <Button
        disabled={requiredMissing}
        onClick={() => {
          add(product, qty, selectedOptions);
          alert("장바구니에 담았습니다.");
        }}
        className="w-full"
      >
        장바구니 담기
      </Button>

      {requiredMissing ? <p className="text-xs text-red-600">필수 옵션을 선택하세요.</p> : null}
    </div>
  );
}
