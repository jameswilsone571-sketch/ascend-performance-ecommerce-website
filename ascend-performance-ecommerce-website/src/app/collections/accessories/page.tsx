import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Accessories",
  description:
    "ASCEND PERFORMANCE accessories. The finishing pieces for your training kit. Designed to ascend.",
};

export default async function AccessoriesPage() {
  const products = await getProducts();
  const accessories = products.filter((p) => p.category === "Accessories");
  const rest = products.filter((p) => p.category !== "Accessories");

  return (
    <>
      <section className="border-b border-line py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <p className="label text-muted">Accessories</p>
          <h1 className="display mt-5 text-[clamp(2.3rem,6.6vw,5.6rem)]">
            The finishing pieces.
          </h1>
          <p className="mt-7 max-w-[52ch] text-lg text-mist">
            Small details that complete the kit. The accessories line starts with the
            ASCEND Performance Cap — with more to follow alongside the growing men&apos;s
            collection.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {accessories.map((product, i) => (
              <Reveal key={product.slug} delay={i * 90}>
                <ProductCard product={product} priority />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="display text-[clamp(1.8rem,4vw,3rem)]">
              Complete the kit.
            </h2>
            <Link href="/collections/mens" className="btn self-start">
              Shop men&apos;s collection
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
