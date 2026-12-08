"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Wordmark, ApMark } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";
import { CATALOG } from "@/lib/products";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Men", href: "/collections/mens" },
  { label: "Women", href: "/collections/womens" },
  { label: "Accessories", href: "/collections/accessories" },
  { label: "Our Story", href: "/pages/our-story" },
  { label: "Contact", href: "/pages/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
  }, [menuOpen, searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG;
    return CATALOG.filter((p) =>
      `${p.name} ${p.category} ${p.colour}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <div className="hidden border-b border-line bg-ink md:block">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-2 lg:px-10">
          <p className="label text-muted">Designed to Ascend. — Men&apos;s Performance Collection</p>
          <p className="label text-muted">United Kingdom · GBP £</p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-line bg-ink/95 backdrop-blur-md"
            : "border-transparent bg-ink"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-6 px-5 lg:h-[80px] lg:px-10">
          <Link href="/" aria-label="ASCEND PERFORMANCE — home" className="shrink-0">
            <span className="hidden text-[19px] text-white sm:inline-block lg:text-[22px]">
              <Wordmark />
            </span>
            <ApMark className="h-6 w-auto text-white sm:hidden" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={pathname === item.href}
                className="wipe label text-mist transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2.5 text-mist transition-colors hover:text-white"
            >
              <Search size={19} strokeWidth={1.4} />
            </button>
            <div className="relative">
              <button
                onClick={() => setAccountOpen((v) => !v)}
                aria-label="Customer account"
                aria-expanded={accountOpen}
                className="p-2.5 text-mist transition-colors hover:text-white"
              >
                <User size={19} strokeWidth={1.4} />
              </button>
              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-[calc(100%+10px)] w-[260px] border border-line bg-panel p-5"
                  >
                    <p className="label text-muted">Customer accounts</p>
                    <p className="mt-2 text-sm text-mist">
                      Accounts and order history go live with the store launch. For order
                      support in the meantime, speak to the team.
                    </p>
                    <Link href="/pages/contact" className="wipe label mt-4 inline-block text-white">
                      Contact support
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={openCart}
              aria-label={`Shopping bag, ${count} items`}
              className="relative p-2.5 text-mist transition-colors hover:text-white"
            >
              <ShoppingBag size={19} strokeWidth={1.4} />
              {count > 0 && (
                <span className="num absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center bg-white px-1 text-[10px] font-semibold text-ink">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="ml-1 p-2.5 text-white lg:hidden"
            >
              <Menu size={21} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink lg:hidden"
          >
            <div className="flex h-[68px] items-center justify-between border-b border-line px-5">
              <ApMark className="h-6 w-auto text-white" />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2.5 text-white"
              >
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-6">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className="display flex items-center justify-between border-b border-line py-5 text-[clamp(1.9rem,9vw,2.6rem)]"
                  >
                    {item.label}
                    <span className="label text-muted">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="border-t border-line px-5 py-6">
              <p className="label text-muted">Designed to Ascend.</p>
              <p className="mt-2 text-sm text-mist">
                British performance sportswear. Men&apos;s collection available now.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            key="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] bg-ink/97 backdrop-blur-sm"
          >
            <div className="mx-auto max-w-[900px] px-5 pt-10 lg:pt-20">
              <div className="flex items-center justify-between">
                <p className="label text-muted">Search ASCEND PERFORMANCE</p>
                <button
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 text-white"
                >
                  <X size={22} strokeWidth={1.4} />
                </button>
              </div>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="display mt-6 w-full border-b border-line bg-transparent pb-4 text-[clamp(1.6rem,6vw,2.8rem)] outline-none placeholder:text-panel2"
              />
              <ul className="mt-8 max-h-[52vh] overflow-y-auto">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-5 border-b border-line py-4 transition-colors hover:bg-panel"
                    >
                      <img src={p.image} alt="" className="h-16 w-16 object-cover" />
                      <span className="flex-1">
                        <span className="block text-sm uppercase tracking-[0.08em]">
                          {p.name}
                        </span>
                        <span className="label mt-1 block text-muted">
                          {p.category} · {p.colour}
                        </span>
                      </span>
                      <span className="num text-sm text-mist">{p.priceLabel}</span>
                    </Link>
                  </li>
                ))}
                {results.length === 0 && (
                  <li className="py-10 text-center text-muted">
                    No products match “{query}”.
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
