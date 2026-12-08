import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ApMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ASCEND PERFORMANCE. We're here to help with orders, sizing, shipping and anything else.",
};

const SUPPORT = [
  ["Order support", "Questions about an order, a product or your delivery."],
  ["Sizing and fit", "Help choosing the right size before you buy."],
  ["Shipping and returns", "Everything to do with delivery, exchanges and refunds."],
  ["Press and partnerships", "Collaborations, stockists and media enquiries."],
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <p className="label text-muted">Contact</p>
          <h1 className="display mt-5 text-[clamp(2.4rem,6.6vw,5.6rem)]">
            We&apos;re here to help.
          </h1>
          <p className="mt-7 max-w-[54ch] text-lg text-mist">
            Questions about a product, your order or anything else? Send us a message and
            a member of the team will get back to you as soon as possible.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line p-8">
              <ApMark className="h-8 w-auto text-white" />
              <p className="label mt-6 text-muted">Customer support</p>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                We are a small independent British brand and we answer every message
                ourselves. Please allow a little time for a reply — we will always come
                back to you.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                <li>
                  <p className="label text-white">Email</p>
                  <p className="mt-1 text-muted">
                    hello@ascendperformance.co.uk — placeholder, to be confirmed
                  </p>
                </li>
                <li>
                  <p className="label text-white">Social</p>
                  <p className="mt-1 text-muted">
                    @ascendperformance — placeholder handle, to be confirmed
                  </p>
                </li>
                <li>
                  <p className="label text-white">Based in</p>
                  <p className="mt-1 text-muted">United Kingdom</p>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">
            What can we help with?
          </h2>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
            {SUPPORT.map(([title, copy]) => (
              <div key={title} className="bg-ink p-8">
                <h3 className="display-light text-lg">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{copy}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[62ch] text-sm text-muted">
            Full FAQs, shipping information, returns and exchanges, size guide, privacy
            policy, terms and conditions, refund policy and shipping policy pages are
            published before launch. Contact the team in the meantime for anything you
            need.
          </p>
        </div>
      </section>
    </>
  );
}
