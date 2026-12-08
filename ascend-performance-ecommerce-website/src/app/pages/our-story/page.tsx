import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ApMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The mindset behind the movement. ASCEND PERFORMANCE is built around discipline, consistency and the drive to keep moving forward.",
};

const PRINCIPLES = [
  ["01", "Discipline", "Showing up, session after session, whether it feels good or not."],
  ["02", "Consistency", "Progress is not a single moment. It is the sum of repeated effort."],
  ["03", "Ambition", "There is always another level to reach — and then another."],
];

export default function OurStoryPage() {
  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden border-b border-line">
        <img
          src="/images/story.jpg"
          alt="A dark performance gym before dawn"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="scrim-left absolute inset-0" />
        <div className="scrim-bottom absolute inset-x-0 bottom-0 h-2/3" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-[1600px] flex-col justify-end px-5 pb-16 pt-24 lg:px-10 lg:pb-24">
          <p className="label text-mist">Our story</p>
          <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.4rem,7vw,6.2rem)]">
            The mindset behind the movement.
          </h1>
        </div>
      </section>

      <section className="border-b border-line py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-3">
            <ApMark className="h-10 w-auto text-panel2" />
            <p className="label mt-6 text-muted">Designed to Ascend.</p>
          </div>
          <Reveal className="lg:col-span-8 lg:col-start-5">
            <div className="space-y-7 text-lg leading-relaxed text-mist">
              <p className="display-light text-[clamp(1.35rem,2.9vw,2.15rem)] leading-[1.35] text-white">
                ASCEND PERFORMANCE was created around a simple belief: there is always
                another level to reach.
              </p>
              <p>
                We believe progress comes from discipline, consistency and the
                determination to keep moving forward.
              </p>
              <p>
                Our aim is to bring together performance-inspired clothing and a mindset
                that encourages people to push beyond their limits.
              </p>
              <p>
                Whether you&apos;re training, working towards a personal goal or simply
                going about your day, ASCEND PERFORMANCE represents the journey of
                becoming better.
              </p>
              <p className="text-white">This is more than a clothing brand.</p>
              <p className="text-white">This is a mindset.</p>
              <p className="display text-[clamp(1.6rem,3.6vw,2.6rem)] text-white">
                Designed to ascend.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <Reveal>
            <p className="label text-muted">What we stand for</p>
            <h2 className="display mt-5 max-w-[18ch] text-[clamp(2rem,4.8vw,3.6rem)]">
              Three principles. One direction.
            </h2>
          </Reveal>
          <div className="mt-14 border-t border-line">
            {PRINCIPLES.map(([num, title, copy], i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:items-baseline">
                  <span className="label text-muted md:col-span-1">{num}</span>
                  <h3 className="display-light text-2xl md:col-span-4">{title}</h3>
                  <p className="max-w-[52ch] text-mist md:col-span-7">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1600px] px-5 text-center lg:px-10">
          <p className="display text-[clamp(1.9rem,5vw,4rem)]">
            Never settle. Always ascend.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/collections/mens" className="btn btn-solid">
              Shop men&apos;s collection
            </Link>
            <Link href="/pages/contact" className="btn">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
