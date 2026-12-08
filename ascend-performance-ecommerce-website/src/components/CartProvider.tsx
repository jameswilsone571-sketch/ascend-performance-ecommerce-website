"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import Link from "next/link";
import { ApMark } from "@/components/Logo";

export type CartLine = {
  key: string;
  slug: string;
  name: string;
  image: string;
  colour: string;
  size: string;
  qty: number;
  priceLabel: string;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (line: Omit<CartLine, "key">) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "ascend-performance-bag";

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore corrupt bag */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage full or blocked */
    }
  }, [lines, hydrated]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const addLine = useCallback((line: Omit<CartLine, "key">) => {
    const key = `${line.slug}::${line.size}::${line.colour}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + line.qty } : l));
      }
      return [...prev, { ...line, key }];
    });
    setIsOpen(true);
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l))
    );
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addLine,
      removeLine,
      setQty,
    }),
    [lines, isOpen, addLine, removeLine, setQty]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              key="scrim"
              aria-label="Close bag"
              className="fixed inset-0 z-[60] cursor-default bg-black/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-label="Shopping bag"
              className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-[420px] flex-col border-l border-line bg-ink"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-line px-6 py-5">
                <div>
                  <p className="label text-muted">Your bag</p>
                  <p className="display mt-1 text-xl">
                    {lines.length} {lines.length === 1 ? "item" : "items"}
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="border border-line p-2 text-muted transition-colors hover:border-white hover:text-white"
                  aria-label="Close bag"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                {lines.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
                    <ApMark className="h-8 w-auto text-panel2" />
                    <p className="text-muted">Your bag is empty.</p>
                    <Link
                      href="/collections/mens"
                      onClick={() => setIsOpen(false)}
                      className="btn"
                    >
                      Shop men&apos;s
                    </Link>
                  </div>
                ) : (
                  <ul>
                    {lines.map((line) => (
                      <li
                        key={line.key}
                        className="flex gap-4 border-b border-line px-6 py-5"
                      >
                        <Link
                          href={`/products/${line.slug}`}
                          onClick={() => setIsOpen(false)}
                          className="block h-24 w-24 shrink-0 overflow-hidden bg-panel"
                        >
                          <img
                            src={line.image}
                            alt={line.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-medium uppercase tracking-[0.08em]">
                              {line.name}
                            </p>
                            <button
                              onClick={() => removeLine(line.key)}
                              className="label text-muted transition-colors hover:text-white"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="label mt-1 text-muted">
                            {line.colour} · Size {line.size}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-line">
                              <button
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1.5 text-muted transition-colors hover:text-white"
                                onClick={() => setQty(line.key, line.qty - 1)}
                              >
                                <Minus size={13} />
                              </button>
                              <span className="num w-8 text-center text-sm">{line.qty}</span>
                              <button
                                aria-label="Increase quantity"
                                className="px-2.5 py-1.5 text-muted transition-colors hover:text-white"
                                onClick={() => setQty(line.key, line.qty + 1)}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <p className="num text-sm text-mist">{line.priceLabel}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="border-t border-line px-6 py-6">
                <div className="flex items-center justify-between">
                  <span className="label text-muted">Subtotal</span>
                  <span className="num text-lg">£ —</span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Pricing and delivery terms are awaiting confirmation. No payment is
                  taken in this preview.
                </p>
                <Link
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-solid mt-5 w-full"
                >
                  View bag
                </Link>
                <Link
                  href="/collections/mens"
                  onClick={() => setIsOpen(false)}
                  className="btn mt-3 w-full"
                >
                  Continue shopping
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}
