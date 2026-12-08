import Link from "next/link";
import { Activity, Compass, Flame, TrendingUp } from "lucide-react";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/Reveal";
import { ApMark } from "@/components/Logo";

const WHY = [
  {
    icon: Activity,
    title: "Built for Performance",
    copy: "Performance-inspired essentials for your training and everyday routine.",
  },
  {
    icon: Compass,
    title: "Designed with Purpose",
    copy: "Clean designs, considered details and a distinctive athletic identity.",
  },
  {
    icon: Flame,
    title: "The Mindset",
    copy: "Progress is earned through consistency, discipline and determination.",
  },
  {
    icon: TrendingUp,
    title: "Always Ascending",
    copy: "Keep pushing forward. Every day is another opportunity to improve.",
  },
];

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      {/* 1 — HERO */}
      <section className="relative grain min-h-[88vh] w-full overflow-hidden border-b border-line">
        <img
          src="/images/hero.jpg"
          alt="Athlete training in ASCEND PERFORMANCE kit in a dark gym"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        />
        <div className="scrim-left absolute inset-0" />
        <div className="scrim-bottom absolute inset-x-0 bottom-0 h-2/3" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-[1600px] flex-col justify-end px-5 pb-16 pt-28 lg:px-10 lg:pb-24">
          <p className="label text-mist">Designed to Ascend.</p>
          <h1 className="display mt-6 text-[clamp(3.1rem,10.5vw,10.5rem)]">
            Built for
            <br />
            more.
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[46ch] text-base leading-relaxed text-mist lg:col-span-5">
              Push beyond your limits. Stay disciplined. Keep moving forward.
              Performance wear designed to support every step of your journey.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-end">
              <Link href="/collections/mens" className="btn btn-solid">
                Shop men&apos;s collection
              </Link>
              <Link href="/pages/our-story" className="btn">
                Explore the brand
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute right-5 top-8 hidden lg:block">
          <ApMark className="h-9 w-auto text-white/85" />
        </div>
      </section>

      {/* Etched marquee band */}
      <div className="overflow-hidden border-b border-line bg-ink py-4">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, group) => (
            <div key={group} className="flex shrink-0 items-center">
              {Array.from({ length: 6 }).map((__, i) => (
                <span key={i} className="label flex items-center gap-6 px-6 text-muted">
                  Designed to Ascend.
                  <ApMark className="h-3 w-auto text-panel2" />
                  Built for More.
                  <ApMark className="h-3 w-auto text-panel2" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2 — BRAND INTRODUCTION */}
      <section className="relative overflow-hidden border-b border-line bg-ink py-24 lg:py-32">
        <ApMark className="pointer-events-none absolute -right-16 top-1/2 h-[420px] w-auto -translate-y-1/2 text-white/[0.035]" />
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <Reveal className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label text-muted">The brand</p>
              <h2 className="display mt-6 text-[clamp(2.2rem,5.4vw,4.6rem)]">
                More than just sportswear.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="max-w-[54ch] text-lg leading-relaxed text-mist">
                ASCEND PERFORMANCE represents the mindset of constant progression.
                Built around discipline, ambition and the drive to become better every
                day, our collection is designed for those who refuse to stand still.
              </p>
              <p className="display-light mt-10 border-l border-white/25 pl-6 text-[clamp(1.15rem,2.4vw,1.85rem)]">
                Your journey. Your discipline. Your ascent.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 — SHOP THE COLLECTION */}
      <section className="border-b border-line py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label text-muted">Shop the collection</p>
              <h2 className="display mt-5 text-[clamp(2.1rem,5.2vw,4.2rem)]">
                The performance collection
              </h2>
            </div>
            <p className="max-w-[38ch] text-mist">
              Discover the essentials designed for your training and everyday movement.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 items-start gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal
                key={product.slug}
                delay={(i % 3) * 90}
                className={i === 0 ? "lg:col-span-2" : ""}
              >
                <ProductCard product={product} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — FEATURED COLLECTION */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-[1600px] gap-0 lg:grid-cols-12">
          <div className="relative min-h-[420px] lg:col-span-7 lg:min-h-[720px]">
            <img
              src="/images/featured.jpg"
              alt="Athlete lifting in a dark gym wearing ASCEND PERFORMANCE"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-panel/40" />
          </div>
          <div className="flex flex-col justify-center px-5 py-16 lg:col-span-5 lg:px-14">
            <Reveal>
              <p className="label text-muted">Featured — Men&apos;s collection</p>
              <h2 className="display mt-6 text-[clamp(2.1rem,4.6vw,3.8rem)]">
                Made for your next level.
              </h2>
              <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-mist">
                Every session is another opportunity to improve. Discover performance
                essentials designed to move with you.
              </p>

              <ul className="mt-10 border-t border-line">
                {[
                  ["01", "T-Shirts", "Black · Charcoal"],
                  ["02", "Hoodies", "Black"],
                  ["03", "Shorts", "Black"],
                  ["04", "Accessories", "Cap"],
                ].map(([num, name, note]) => (
                  <li
                    key={name}
                    className="flex items-center justify-between border-b border-line py-4"
                  >
                    <span className="label text-muted">{num}</span>
                    <span className="flex-1 px-6 text-sm uppercase tracking-[0.12em]">
                      {name}
                    </span>
                    <span className="label text-muted">{note}</span>
                  </li>
                ))}
              </ul>

              <Link href="/collections/mens" className="btn btn-solid mt-10 self-start">
                Shop all men&apos;s
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5 — WHY ASCEND */}
      <section className="border-b border-line py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <Reveal>
            <p className="label text-muted">Why ASCEND?</p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.1rem,5.2vw,4.2rem)]">
              Everything we make starts with the mindset.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="group h-full bg-ink p-8 transition-colors duration-500 hover:bg-panel lg:p-10">
                  <div className="flex items-center justify-between">
                    <item.icon size={26} strokeWidth={1.2} className="text-white" />
                    <span className="label text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="display-light mt-10 text-xl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — STATEMENT BANNER */}
      <section className="relative overflow-hidden border-b border-line bg-ink py-24 lg:py-32">
        <ApMark className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-auto -translate-x-1/2 -translate-y-1/2 text-white/[0.05]" />
        <div className="relative mx-auto max-w-[1600px] text-center">
          <h2 className="display leading-[0.86] text-[clamp(2.15rem,8.4vw,8.6rem)]">
            <span className="block">Never settle.</span>
            <span className="block">Always ascend.</span>
          </h2>
          <p className="mt-10 text-lg tracking-[0.28em] text-mist uppercase">
            Your potential has no finish line.
          </p>
        </div>
      </section>

      {/* 7 — WOMEN'S TEASER */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-5 py-16 lg:col-span-5 lg:px-14 lg:py-24">
            <Reveal>
              <p className="label text-muted">Women&apos;s collection</p>
              <h2 className="display mt-6 text-[clamp(2.1rem,4.6vw,3.8rem)]">
                The next chapter is coming.
              </h2>
              <p className="mt-7 max-w-[42ch] text-lg leading-relaxed text-mist">
                Performance made for everyone. Our women&apos;s collection is on the
                horizon.
              </p>
              <Link href="/collections/womens" className="btn mt-10 self-start">
                Discover what&apos;s next
              </Link>
            </Reveal>
          </div>
          <div className="relative min-h-[380px] lg:col-span-7 lg:min-h-[640px]">
            <img
              src="/images/womens.jpg"
              alt="Athlete in a dark studio corridor previewing the women's collection"
              className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* 8 — NEWSLETTER */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="label text-muted">Newsletter</p>
              <h2 className="display mt-5 text-[clamp(2.1rem,5.2vw,4.2rem)]">
                Be part of the ascent.
              </h2>
              <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-mist">
                Stay connected with ASCEND PERFORMANCE. Be the first to hear about new
                collections, product launches and brand updates.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <NewsletterForm />
              <p className="mt-4 text-xs text-muted">
                Submissions are stored securely. No marketing is sent from this preview.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
