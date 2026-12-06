"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type Product } from "../lib/products";
import { useCart } from "../lib/store";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import CartDrawer from "../components/CartDrawer";

type SortKey = "featured" | "price-asc" | "price-desc" | "name" | "rating";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const add = useCart((s) => s.add);
  const count = useCart((s) => s.count());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesCategory = category === "All" || p.category === category;
      return matchesQuery && matchesCategory;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [query, category, sort]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-xl font-black tracking-tight text-zinc-900">
              Mini Shop
            </p>
            <p className="text-xs text-zinc-500">
              A small storefront demo — Next.js · TypeScript · Tailwind
            </p>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-lime-500 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500"
            aria-label={`Open cart, ${count} items`}
          >
            Cart ({count})
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <section>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
            Everyday tech, honestly priced.
          </h1>
          <p className="mt-2 max-w-2xl text-zinc-600">
            Fourteen sample products across audio, wearables, home and
            accessories. Search, filter, sort, open a product for details, and
            try the cart — everything runs in your browser, no account and no
            payment.
          </p>
        </section>

        <section
          className="mt-8 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
          aria-label="Search and filter products"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex-1">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search headphones, watch, charger…"
                className="w-full rounded-full border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-lime-500 focus:ring-2 focus:ring-lime-500"
              />
            </label>
            <label>
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="w-full rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-lime-500 sm:w-auto"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  category === c
                    ? "bg-zinc-900 text-white"
                    : "border border-zinc-300 bg-white text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="text-sm text-zinc-500" aria-live="polite">
            Showing {filtered.length} of {PRODUCTS.length} products
            {category !== "All" ? ` in ${category}` : ""}
            {query.trim() ? ` for “${query.trim()}”` : ""}.
          </p>
        </section>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="font-semibold text-zinc-900">No products found</p>
            <p className="mt-1 text-sm text-zinc-500">
              Try a different search or clear the category filter.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-4 rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white hover:bg-lime-500 hover:text-zinc-900"
            >
              Clear search and filters
            </button>
          </div>
        ) : (
          <section
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label="Products"
          >
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpen={setSelected}
                onAdd={add}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-zinc-500 sm:px-6">
          Mini Shop — a demo storefront. Sample products only, no real sales
          and no payments. Built with Next.js, TypeScript, Tailwind CSS and
          Zustand.
        </div>
      </footer>

      <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={add} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
