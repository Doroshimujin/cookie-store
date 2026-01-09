import { getAllProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function MenuPage() {
  const products = getAllProducts();
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">전체메뉴</h1>
      <p className="mt-2 text-black/60">모든 메뉴를 한 번에 확인하세요</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </main>
  );
}
