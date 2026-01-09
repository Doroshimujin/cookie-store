import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group rounded-3xl border border-black/10 bg-white p-3 shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/5">
        {p.images?.[0] ? (
          <Image src={p.images[0]} alt={p.name} fill className="object-cover transition group-hover:scale-[1.02]" />
        ) : null}
      </div>
      <div className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium leading-snug">{p.name}</h3>
          <div className="text-sm font-semibold whitespace-nowrap">{p.basePrice.toLocaleString()}원~</div>
        </div>
        <p className="mt-1 text-sm text-black/60 line-clamp-2">{p.shortDescription}</p>
        {p.tags?.length ? (
          <div className="mt-2 flex flex-wrap gap-1">
            {p.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full bg-black/5 px-2 py-0.5 text-xs text-black/60">{t}</span>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
