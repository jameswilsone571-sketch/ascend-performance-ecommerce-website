import type { Metadata } from "next";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/Reveal";
import { ApMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Women's Collection — Coming Soon",
  description:
    "Something powerful is coming. The ASCEND PERFORMANCE women's performance collection is on the horizon.",
};

export default function WomensCollectionPage() {
  return (
    <>
      <section className="relative min-h-[82vh] overflow-hidden border-b border-line">
        <img
          src="/images/womens.jpg"
          alt="Preview of the ASCEND PERFORMANCE women's performance collection"
          className="absolute inset-0 h-full w-full object-cover object-[38%_center]"
        />
        <div className="scrim-left absolute inset-0" />
        <div className="scrim-bottom absolute inset-x-0 bottom-0 h-2/3" />

        <div className="relative mx-auto flex min-h-[82vh] max-w-[1600px] flex-col justify-end px-5 pb-16 pt-24 lg:px-10 lg:pb-24">
          <p className="label text-mist">Women&apos;s performance collection</p>
          <h1 className="display mt-6 max-w-[14ch] text-[clamp(2.6rem,8vw,7.2rem)]">
            Something powerful is coming.
          </h1>
          <p className="display-light mt-8 text-[clamp(1.05rem,2.2vw,1.6rem)] text-mist">
            Women&apos;s Performance Collection — Coming Soon.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#register" className="btn btn-solid">
              Discover what&apos;s next
            </a>
          </div>
        </div>

        <div className="absolute right-5 top-8 hidden lg:block">
          <ApMark className="h-9 w-auto text-white/85" />
        </div>
      </section>

      <section className="border-b border-line py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6">
            <p className="label text-muted">The next chapter</p>
            <h2 className="display mt-5 text-[clamp(2.1rem,5vw,4rem)]">
              Performance made for everyone.
            </h2>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-mist">
              The women&apos;s collection is in development and will be built to the same
              standard as the men&apos;s line — considered design, a distinctive athletic
              identity and a mindset that never settles.
            </p>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist">
              No women&apos;s products are on sale yet. Register below and you will be the
              first to know when the collection launches.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <div id="register" className="border border-line p-8 lg:p-10">
              <p className="label text-muted">Register your interest</p>
              <p className="display-light mt-5 text-xl leading-snug">
                Be first in line for the women&apos;s collection.
              </p>
              <div className="mt-8">
                <NewsletterForm />
              </div>
              <p className="mt-2 text-xs text-muted">
                We will only email you about ASCEND PERFORMANCE collections and launches.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
            <p className="display-light text-[clamp(1.2rem,2.6vw,1.9rem)]">
              In the meantime — the men&apos;s collection is available now.
            </p>
            <a href="/collections/mens" className="btn">
              Shop men&apos;s
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
