import { getAllProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function FeaturedPage() {
  const products = getAllProducts().filter((p) => p.isFeatured);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">인기메뉴</h1>
      <p className="mt-2 text-black/60">메인에 노출되는 베스트 메뉴들</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </main>
  );
}
