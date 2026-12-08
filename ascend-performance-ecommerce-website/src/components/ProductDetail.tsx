"use client";

import { useState } from "react";
import { Minus, Plus, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { BrandOverlay, PriceTag, ProductCard } from "@/components/ProductCard";
import { PRICE_NOTE, type Product } from "@/lib/products";

type View = "full" | "front" | "back";

const VIEWS: { id: View; label: string; origin: string; scale: number }[] = [
  { id: "full", label: "Both views", origin: "50% 50%", scale: 1 },
  { id: "front", label: "Front", origin: "25% 50%", scale: 1.9 },
  { id: "back", label: "Back", origin: "75% 50%", scale: 1.9 },
];

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addLine } = useCart();
  const [view, setView] = useState<View>("full");
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [openPanel, setOpenPanel] = useState<string | null>("description");

  const activeView = VIEWS.find((v) => v.id === view) ?? VIEWS[0];
  const scale = zoom ? 2.3 : activeView.scale;
  const origin = zoom ? `${zoom.x}% ${zoom.y}%` : activeView.origin;

  function onAdd() {
    if (!size) {
      setError("Please select a size before adding to bag.");
      return;
    }
    setError("");
    addLine({
      slug: product.slug,
      name: product.name,
      image: product.image,
      colour: product.colour,
      size,
      qty,
      priceLabel: product.priceLabel,
    });
  }

  return (
    <>
      <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-10 lg:px-10">
        <nav className="label flex flex-wrap items-center gap-2 text-muted">
          <Link href="/" className="wipe hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections/mens" className="wipe hover:text-white">
            Men
          </Link>
          <span>/</span>
          <span className="text-mist">{product.name}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div>
            <div
              className="relative aspect-[3/2] cursor-zoom-in overflow-hidden bg-panel"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setZoom({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                });
              }}
              onMouseLeave={() => setZoom(null)}
            >
              <div
                className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `scale(${scale})`, transformOrigin: origin }}
              >
                <img
                  src={product.image}
                  alt={`${product.name} — ${product.colour}`}
                  className="h-full w-full object-cover"
                />
                <BrandOverlay product={product} />
              </div>
              <p className="label absolute bottom-4 right-4 border border-white/20 bg-ink/70 px-3 py-1.5 text-mist">
                {zoom ? "Zoomed — move to pan" : "Hover to zoom"}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {VIEWS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => {
                    setView(v.id);
                    setZoom(null);
                  }}
                  className={`relative aspect-[3/2] overflow-hidden border transition-colors ${
                    view === v.id ? "border-white" : "border-line hover:border-white/50"
                  }`}
                  aria-label={`View ${v.label}`}
                >
                  <div
                    className="absolute inset-0"
                    style={{ transform: `scale(${v.scale})`, transformOrigin: v.origin }}
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="label absolute bottom-2 left-2 bg-ink/70 px-2 py-1 text-[0.6rem] text-mist">
                    {v.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Buy box */}
          <div className="lg:pt-4">
            <p className="label text-muted">{product.category}</p>
            <h1 className="display mt-4 text-[clamp(2rem,4.2vw,3.2rem)]">{product.name}</h1>
            <p className="mt-4 text-lg text-mist">{product.tagline}</p>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-y border-line py-6">
              <PriceTag label={product.priceLabel} />
              <p className="label text-muted">Availability: to be confirmed</p>
            </div>

            <div className="mt-8">
              <p className="label text-muted">Colour</p>
              <div className="mt-4 flex items-center gap-4">
                <span
                  className="flex h-9 w-9 items-center justify-center border border-white"
                  style={{ backgroundColor: product.colourHex }}
                  aria-hidden="true"
                />
                <span className="text-sm uppercase tracking-[0.12em]">{product.colour}</span>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <p className="label text-muted">Select size</p>
                <Link href="/pages/contact" className="wipe label text-mist hover:text-white">
                  Size guide
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSize(s);
                      setError("");
                    }}
                    className={`label min-w-[64px] border px-4 py-3 transition-colors ${
                      size === s
                        ? "border-white bg-white text-ink"
                        : "border-line text-mist hover:border-white hover:text-white"
                    }`}
                    aria-pressed={size === s}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">
                Indicative sizing only — the final size run is confirmed before launch.
              </p>
            </div>

            <div className="mt-8">
              <p className="label text-muted">Quantity</p>
              <div className="mt-4 inline-flex items-center border border-line">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-mist transition-colors hover:text-white"
                >
                  <Minus size={15} />
                </button>
                <span className="num w-12 text-center">{qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  className="px-4 py-3 text-mist transition-colors hover:text-white"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            <button onClick={onAdd} className="btn btn-solid mt-8 w-full py-5">
              Add to cart
            </button>
            {error && <p className="mt-3 text-sm text-mist">{error}</p>}
            <p className="mt-4 text-xs leading-relaxed text-muted">
              This is a design preview: no payment is taken and no order is placed.
              Pricing ({PRICE_NOTE.toLowerCase()}), stock and delivery terms are added
              before launch.
            </p>
          </div>
        </div>

        {/* Detail panels */}
        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {[
              {
                id: "description",
                title: "Product description",
                body: (
                  <div className="space-y-4">
                    <p className="text-mist">{product.description}</p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {product.details.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-sm text-muted">
                          <span className="mt-2 h-px w-4 shrink-0 bg-muted" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-muted">
                      Details describe what is visible in the product photography. Fabric
                      composition and full specification are confirmed with the client
                      before launch.
                    </p>
                  </div>
                ),
              },
              {
                id: "size",
                title: "Size guide",
                body: (
                  <p className="text-mist">
                    A full size guide with garment measurements will be published before
                    launch. The collection is planned in UK sizing S–XXL (accessories are
                    one size). For fit advice in the meantime, contact the team and we will
                    help you choose.
                  </p>
                ),
              },
              {
                id: "shipping",
                title: "Shipping and returns",
                body: (
                  <p className="text-mist">
                    Shipping rates, delivery times and the returns window are being
                    finalised and will be published on this page before launch. ASCEND
                    PERFORMANCE is a United Kingdom based brand and all prices are shown in
                    GBP (£).
                  </p>
                ),
              },
            ].map((panel) => (
              <div key={panel.id} className="border-b border-line">
                <button
                  onClick={() => setOpenPanel(openPanel === panel.id ? null : panel.id)}
                  className="flex w-full items-center justify-between py-6 text-left"
                  aria-expanded={openPanel === panel.id}
                >
                  <span className="display-light text-lg">{panel.title}</span>
                  <ChevronDown
                    size={20}
                    strokeWidth={1.4}
                    className={`text-muted transition-transform duration-300 ${
                      openPanel === panel.id ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openPanel === panel.id ? "max-h-[560px] pb-8" : "max-h-0"
                  }`}
                >
                  {panel.body}
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-line p-8">
              <p className="label text-muted">The ASCEND standard</p>
              <p className="display-light mt-6 text-xl leading-snug">
                Designed to ascend. Built to be worn.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                <li className="flex items-center justify-between border-b border-line pb-3">
                  <span>Currency</span>
                  <span className="text-mist">GBP (£)</span>
                </li>
                <li className="flex items-center justify-between border-b border-line pb-3">
                  <span>Dispatch</span>
                  <span className="text-mist">To be confirmed</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Returns window</span>
                  <span className="text-mist">To be confirmed</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* You may also like */}
      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <h2 className="display text-[clamp(1.8rem,4vw,3rem)]">You may also like</h2>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
