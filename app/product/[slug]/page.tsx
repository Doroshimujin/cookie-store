import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { AddToCartClient } from "./ui";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-black/5">
            {product.images?.[0] ? <Image src={product.images[0]} alt={product.name} fill className="object-cover" /> : null}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {(product.images || []).slice(0, 5).map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-2xl bg-black/5">
                <Image src={src} alt={product.name} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-semibold leading-tight">{product.name}</h1>
          <p className="mt-2 text-black/60">{product.shortDescription}</p>

          <div className="mt-6 rounded-3xl border border-black/10 bg-white p-5">
            <div className="flex items-baseline justify-between">
              <div className="text-sm text-black/60">기본 가격</div>
              <div className="text-xl font-semibold">{product.basePrice.toLocaleString()}원</div>
            </div>
            <AddToCartClient product={product} />
          </div>

          <div className="mt-6 rounded-3xl border border-black/10 bg-white p-5">
            <h2 className="font-semibold">상품 설명</h2>
            <p className="mt-2 whitespace-pre-wrap text-sm text-black/70 leading-relaxed">{product.description}</p>
          </div>

          {product.shipping ? (
            <div className="mt-6 rounded-3xl border border-black/10 bg-white p-5">
              <h2 className="font-semibold">배송 안내</h2>
              <p className="mt-2 text-sm text-black/70">
                기본 배송비: {product.shipping.baseFee.toLocaleString()}원
                {product.shipping.freeOver ? ` / ${product.shipping.freeOver.toLocaleString()}원 이상 무료배송` : ""}
              </p>
              {product.shipping.note ? <p className="mt-1 text-sm text-black/60">{product.shipping.note}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
