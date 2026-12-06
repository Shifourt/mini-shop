import { formatPrice, type Product } from "../lib/products";

export function ProductVisual({
  product,
  size = "md",
}: {
  product: Product;
  size?: "md" | "lg";
}) {
  const text = size === "lg" ? "text-5xl" : "text-3xl";
  const height = size === "lg" ? "h-64" : "h-44";
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br ${product.gradient} ${height} w-full`}
      aria-label={`${product.name} product visual`}
    >
      <span
        className={`font-black tracking-tight text-white/95 ${text}`}
        aria-hidden="true"
      >
        {product.initials}
      </span>
    </div>
  );
}

export default function ProductCard({
  product,
  onOpen,
  onAdd,
}: {
  product: Product;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md">
      <button
        onClick={() => onOpen(product)}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500"
        aria-label={`View ${product.name}`}
      >
        <ProductVisual product={product} />
      </button>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug text-zinc-900">
            {product.name}
          </h3>
          <span className="shrink-0 text-xs font-medium text-zinc-500">
            {product.rating} ★ ({product.reviews})
          </span>
        </div>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-zinc-400">
          {product.category}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-zinc-600">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-zinc-900">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => onAdd(product)}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-lime-500 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
