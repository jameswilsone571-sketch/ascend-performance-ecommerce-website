import Link from "next/link";
import { ApMark, Wordmark } from "@/components/Logo";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Men's Collection", href: "/collections/mens" },
      { label: "Women's Collection", href: "/collections/womens" },
      { label: "Accessories", href: "/collections/accessories" },
      { label: "New Arrivals", href: "/collections/mens" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "Contact Us", href: "/pages/contact" },
      { label: "FAQs", href: "/pages/contact" },
      { label: "Shipping Information", href: "/pages/contact" },
      { label: "Returns and Exchanges", href: "/pages/contact" },
      { label: "Size Guide", href: "/pages/contact" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "About Us", href: "/pages/our-story" },
      { label: "Privacy Policy", href: "/pages/our-story" },
      { label: "Terms and Conditions", href: "/pages/our-story" },
      { label: "Refund Policy", href: "/pages/our-story" },
      { label: "Shipping Policy", href: "/pages/our-story" },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="ASCEND PERFORMANCE — home">
              <span className="inline-block text-[26px] text-white">
                <Wordmark />
              </span>
            </Link>
            <p className="label mt-6 text-muted">Designed to Ascend.</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              ASCEND PERFORMANCE is a British performance sportswear brand built around
              discipline, consistency and the drive to keep moving forward. Men&apos;s
              training and everyday essentials — with more on the way.
            </p>
            <div className="mt-7 flex gap-6">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="wipe label text-mist transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              Social links are placeholders until the brand accounts are confirmed.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="label text-white">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="wipe text-sm text-muted transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label text-muted">
            © 2026 ASCEND PERFORMANCE. All rights reserved.
          </p>
          <ApMark className="h-5 w-auto text-panel2" />
          <p className="label text-muted">United Kingdom · GBP £</p>
        </div>
      </div>
    </footer>
  );
}
