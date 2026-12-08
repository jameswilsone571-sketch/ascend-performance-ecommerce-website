"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/products";

const CATEGORIES = ["T-Shirts", "Hoodies", "Shorts", "Accessories"];
const COLOURS = ["Black", "Charcoal / Grey"];
const SIZES = ["S", "M", "L", "XL", "XXL", "One size"];

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "name-asc", label: "Name A–Z" },
  { id: "category", label: "Category" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

export function ProductExplorer({ products }: { products: Product[] }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [colours, setColours] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [sort, setSort] = useState<SortId>("featured");
  const [open, setOpen] = useState(false);

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  const activeCount = categories.length + colours.length + sizes.length;

  const visible = useMemo(() => {
    let out = products.filter((p) => {
      if (categories.length && !categories.includes(p.category)) return false;
      if (colours.length && !colours.includes(p.colour)) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      return true;
    });
    if (sort === "name-asc") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "category")
      out = [...out].sort((a, b) => a.category.localeCompare(b.category));
    return out;
  }, [products, categories, colours, sizes, sort]);

  return (
    <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
      <nav aria-label="Categories" className="flex flex-wrap gap-3 border-y border-line py-5">
        <button
          onClick={() => {
            setCategories([]);
            setColours([]);
            setSizes([]);
          }}
          className={`label border px-4 py-2 transition-colors ${
            activeCount === 0
              ? "border-white bg-white text-ink"
              : "border-line text-mist hover:border-white hover:text-white"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => toggle(categories, setCategories, c)}
            className={`label border px-4 py-2 transition-colors ${
              categories.includes(c)
                ? "border-white bg-white text-ink"
                : "border-line text-mist hover:border-white hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <p className="label text-muted">
          {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setOpen((v) => !v)}
            className="btn px-5 py-3 lg:hidden"
            aria-expanded={open}
          >
            <SlidersHorizontal size={15} strokeWidth={1.5} />
            {activeCount > 0 ? `Filter (${activeCount})` : "Filter"}
          </button>
          <label className="flex items-center gap-3">
            <span className="label text-muted">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortId)}
              className="field w-auto py-2.5 pr-8 text-sm"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id} className="bg-panel">
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-10 pb-24 lg:grid-cols-[240px_1fr] lg:gap-14">
        <aside className={`${open ? "block" : "hidden"} lg:block`}>
          <div className="flex items-center justify-between border-b border-line pb-4">
            <p className="label text-white">Filters</p>
            <div className="flex items-center gap-4">
              {activeCount > 0 && (
                <button
                  onClick={() => {
                    setCategories([]);
                    setColours([]);
                    setSizes([]);
                  }}
                  className="label text-muted transition-colors hover:text-white"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                className="text-muted lg:hidden"
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <FilterGroup title="Product type">
            {CATEGORIES.map((c) => (
              <Check
                key={c}
                label={c}
                checked={categories.includes(c)}
                onChange={() => toggle(categories, setCategories, c)}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Colour">
            {COLOURS.map((c) => (
              <Check
                key={c}
                label={c}
                checked={colours.includes(c)}
                onChange={() => toggle(colours, setColours, c)}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Size">
            <div className="flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => toggle(sizes, setSizes, s)}
                  className={`label border px-3 py-2 transition-colors ${
                    sizes.includes(s)
                      ? "border-white bg-white text-ink"
                      : "border-line text-mist hover:border-white hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Price">
            <p className="text-sm leading-relaxed text-muted">
              Pricing is awaiting confirmation. The price filter becomes available once
              the collection is priced for launch.
            </p>
          </FilterGroup>
        </aside>

        <div>
          {visible.length === 0 ? (
            <div className="border border-line px-8 py-24 text-center">
              <p className="display-light text-2xl">No products match those filters.</p>
              <button
                onClick={() => {
                  setCategories([]);
                  setColours([]);
                  setSizes([]);
                }}
                className="btn mt-8"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((product, i) => (
                <ProductCard key={product.slug} product={product} priority={i < 3} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-6">
      <p className="label text-muted">{title}</p>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-mist transition-colors hover:text-white">
      <span
        className={`flex h-4 w-4 items-center justify-center border transition-colors ${
          checked ? "border-white bg-white" : "border-line"
        }`}
      >
        {checked && <span className="block h-1.5 w-1.5 bg-ink" />}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}
