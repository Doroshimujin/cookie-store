import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui";

export default function HomePage() {
  const products = getAllProducts();
  const featured = products.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <main className="mx-auto max-w-6xl px-4">
      <section className="py-10 md:py-16">
        <div className="rounded-3xl border border-black/10 bg-gradient-to-b from-black/[0.04] to-transparent p-8 md:p-12">
          <p className="text-sm text-black/60">Cookie + Mallow</p>
          <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-tight">
            인기 메뉴부터 빠르게 주문하세요
          </h1>
          <p className="mt-4 max-w-2xl text-black/60">
            사진·메뉴 8종 기준으로 구성된 쇼핑몰 스타터입니다. 옵션 선택(맛/세트/포장)과 장바구니를 지원합니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/featured"><Button>인기메뉴 보기</Button></Link>
            <Link href="/menu"><Button variant="outline">전체메뉴 보기</Button></Link>
          </div>
        </div>
      </section>

      <section className="mt-4">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold">인기메뉴</h2>
          <Link href="/featured" className="text-sm text-black/60 hover:text-black">전체 보기 →</Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-black/10 bg-white p-6 md:p-8">
        <h3 className="text-lg font-semibold">폴더에 넣으면 반영</h3>
        <ul className="mt-3 list-disc pl-5 text-sm text-black/70 space-y-1">
          <li><code className="rounded bg-black/5 px-1">public/products/상품슬러그/1.jpg</code> 처럼 이미지 추가</li>
          <li><code className="rounded bg-black/5 px-1">data/products/상품슬러그.json</code> 파일 추가</li>
          <li>로컬 개발에서는 즉시 반영, 배포는 자동 빌드로 반영</li>
        </ul>
      </section>
    </main>
  );
}
