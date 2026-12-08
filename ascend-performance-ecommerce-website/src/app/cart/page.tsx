"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { ApMark } from "@/components/Logo";

export default function CartPage() {
  const { lines, count, removeLine, setQty } = useCart();

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-16 lg:px-10 lg:py-24">
      <p className="label text-muted">Shopping bag</p>
      <h1 className="display mt-5 text-[clamp(2.3rem,6.6vw,5rem)]">Your bag.</h1>

      {lines.length === 0 ? (
        <div className="mt-16 flex flex-col items-center border border-line px-8 py-24 text-center">
          <ApMark className="h-10 w-auto text-panel2" />
          <p className="display-light mt-8 text-2xl">Your bag is empty.</p>
          <p className="mt-3 max-w-[42ch] text-mist">
            Explore the opening men&apos;s collection and add the pieces that will move
            with you.
          </p>
          <Link href="/collections/mens" className="btn btn-solid mt-8">
            Shop men&apos;s collection
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="hidden border-b border-line pb-4 md:grid md:grid-cols-12 md:gap-6">
              <span className="label text-muted md:col-span-7">Product</span>
              <span className="label text-muted md:col-span-2">Quantity</span>
              <span className="label text-right text-muted md:col-span-3">Price</span>
            </div>

            <ul>
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="grid gap-5 border-b border-line py-7 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="flex gap-5 md:col-span-7">
                    <Link
                      href={`/products/${line.slug}`}
                      className="block h-28 w-28 shrink-0 overflow-hidden bg-panel"
                    >
                      <img
                        src={line.image}
                        alt={line.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div>
                      <p className="text-sm font-medium uppercase tracking-[0.09em]">
                        {line.name}
                      </p>
                      <p className="label mt-2 text-muted">
                        {line.colour} · Size {line.size}
                      </p>
                      <button
                        onClick={() => removeLine(line.key)}
                        className="label mt-4 inline-flex items-center gap-2 text-muted transition-colors hover:text-white"
                      >
                        <X size={13} /> Remove
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <div className="inline-flex items-center border border-line">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => setQty(line.key, line.qty - 1)}
                        className="px-3 py-2.5 text-mist transition-colors hover:text-white"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="num w-9 text-center text-sm">{line.qty}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => setQty(line.key, line.qty + 1)}
                        className="px-3 py-2.5 text-mist transition-colors hover:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-3 md:text-right">
                    <p className="num text-base">{line.priceLabel}</p>
                    <p className="label mt-1 text-muted">Awaiting confirmation</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/collections/mens" className="btn mt-10">
              Continue shopping
            </Link>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-line p-8">
              <h2 className="display-light text-xl">Order summary</h2>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-muted">Items</span>
                  <span className="num text-mist">{count}</span>
                </li>
                <li className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-muted">Subtotal</span>
                  <span className="num text-mist">£ —</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-muted">Delivery</span>
                  <span className="text-mist">To be confirmed</span>
                </li>
              </ul>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                <span className="label text-white">Total</span>
                <span className="num text-lg">£ —</span>
              </div>

              <Link href="/pages/contact" className="btn btn-solid mt-8 w-full">
                Proceed to checkout
              </Link>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Checkout is not connected in this preview — no payment is taken and no
                order is placed. Pricing, delivery and returns terms are confirmed with
                the client before launch. All prices are shown in GBP (£).
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
