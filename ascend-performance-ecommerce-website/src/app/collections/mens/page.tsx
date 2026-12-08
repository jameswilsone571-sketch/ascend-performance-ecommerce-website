import type { Metadata } from "next";
import { getProducts } from "@/lib/catalog";
import { ProductExplorer } from "@/components/ProductExplorer";

export const metadata: Metadata = {
  title: "Men's Performance Collection",
  description:
    "Men's performance and gym clothing by ASCEND PERFORMANCE. T-shirts, hoodies, shorts and accessories. Designed to ascend.",
};

export default async function MensCollectionPage() {
  const products = await getProducts();

  return (
    <>
      <section className="relative border-b border-line">
        <div className="relative h-[42vh] min-h-[300px] w-full overflow-hidden">
          <img
            src="/images/featured.jpg"
            alt="Training in ASCEND PERFORMANCE men's collection"
            className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
          />
          <div className="scrim-bottom absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-[1600px] px-5 pb-10 lg:px-10">
              <p className="label text-mist">Men — opening collection</p>
              <h1 className="display mt-4 text-[clamp(2.3rem,6.6vw,5.6rem)]">
                Men&apos;s performance collection
              </h1>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1600px] px-5 py-8 lg:px-10">
          <p className="max-w-[52ch] text-lg text-mist">
            Performance essentials. Everyday confidence. Always moving forward.
          </p>
        </div>
      </section>

      <ProductExplorer products={products} />
    </>
  );
}
