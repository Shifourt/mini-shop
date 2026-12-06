import { formatPrice, type Product } from "../lib/products";
import { ProductVisual } from "./ProductCard";

export default function ProductModal({
  product,
  onClose,
  onAdd,
}: {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product) => void;
}) {
  if (!product) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-900/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <ProductVisual product={product} size="lg" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                {product.category}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-zinc-900">
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                {product.rating} ★ · {product.reviews} reviews
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close product details"
              className="rounded-full border border-zinc-200 px-3 py-1 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
            >
              Close
            </button>
          </div>
          <p className="mt-4 text-zinc-600">{product.description}</p>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-2xl font-bold text-zinc-900">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-lime-500 hover:text-zinc-900"
            >
              Add to cart
            </button>
          </div>
          <p className="mt-4 text-xs text-zinc-400">
            Demo product — no real sale, no payment is taken.
          </p>
        </div>
      </div>
    </div>
  );
}
