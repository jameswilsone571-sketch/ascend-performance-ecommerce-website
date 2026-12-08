"use client";

import Link from "next/link";
import { ApMark, WordmarkSvg } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";
import { PRICE_NOTE, type Product } from "@/lib/products";

export function BrandOverlay({ product }: { product: Product }) {
  return (
    <>
      {product.brand.map((b, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute text-white"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.w}%`,
            transform: `translate(-50%, -50%) rotate(${b.rotate ?? 0}deg)`,
            opacity: 0.94,
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.45))",
          }}
        >
          {b.kind === "wordmark" ? (
            <WordmarkSvg className="h-auto w-full" />
          ) : (
            <ApMark className="h-auto w-full" />
          )}
        </div>
      ))}
    </>
  );
}

export function PriceTag({ label, align = "left" }: { label: string; align?: "left" | "right" }) {
  return (
    <div className={align === "right" ? "text-right" : ""}>
      <p className="num text-base text-white">{label}</p>
      <p className="label mt-1 text-muted">{PRICE_NOTE}</p>
    </div>
  );
}

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addLine } = useCart();

  return (
    <article className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/2] overflow-hidden bg-panel"
      >
        <img
          src={product.image}
          alt={`${product.name} — ${product.colour}`}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
        <BrandOverlay product={product} />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="label absolute left-4 top-4 border border-white/25 bg-ink/60 px-3 py-1.5 text-mist backdrop-blur-sm">
          {product.category}
        </span>
      </Link>

      <div className="mt-5 flex items-start justify-between gap-6 border-t border-line pt-5">
        <div>
          <h3 className="text-[0.95rem] font-medium uppercase leading-snug tracking-[0.09em]">
            <Link href={`/products/${product.slug}`} className="wipe">
              {product.name}
            </Link>
          </h3>
          <p className="label mt-2 flex items-center gap-2 text-muted">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border border-white/25"
              style={{ backgroundColor: product.colourHex }}
            />
            {product.colour}
          </p>
        </div>
        <PriceTag label={product.priceLabel} align="right" />
      </div>

      <div className="mt-5 flex gap-3">
        <Link href={`/products/${product.slug}`} className="btn flex-1">
          Details
        </Link>
        <button
          type="button"
          className="btn btn-solid flex-1"
          onClick={() =>
            addLine({
              slug: product.slug,
              name: product.name,
              image: product.image,
              colour: product.colour,
              size: product.sizes[0] ?? "M",
              qty: 1,
              priceLabel: product.priceLabel,
            })
          }
        >
          Add to bag
        </button>
      </div>
    </article>
  );
}
