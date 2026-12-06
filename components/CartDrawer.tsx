"use client";

import { useState } from "react";
import { useCart } from "../lib/store";
import { formatPrice } from "../lib/products";

export default function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const total = useCart((s) => s.total());
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-900/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <aside
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 p-5">
          <h2 className="text-lg font-bold text-zinc-900">Your cart</h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full border border-zinc-200 px-3 py-1 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <p className="text-sm text-zinc-500">
              Your cart is empty. Add a product from the grid to get started.
            </p>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={line.product.id}
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 p-3"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${line.product.gradient} text-sm font-black text-white`}
                    aria-hidden="true"
                  >
                    {line.product.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-zinc-900">
                      {line.product.name}
                    </p>
                    <p className="text-sm text-zinc-500">
                      {formatPrice(line.product.price)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQty(line.product.id, line.qty - 1)}
                      aria-label={`Decrease quantity of ${line.product.name}`}
                      className="h-7 w-7 rounded-full border border-zinc-300 text-sm font-bold hover:bg-zinc-100"
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-sm font-semibold">
                      {line.qty}
                    </span>
                    <button
                      onClick={() => setQty(line.product.id, line.qty + 1)}
                      aria-label={`Increase quantity of ${line.product.name}`}
                      className="h-7 w-7 rounded-full border border-zinc-300 text-sm font-bold hover:bg-zinc-100"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(line.product.id)}
                    aria-label={`Remove ${line.product.name} from cart`}
                    className="text-sm font-semibold text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-zinc-200 p-5">
            {checkedOut ? (
              <div className="rounded-xl bg-lime-100 p-4 text-sm font-medium text-zinc-800">
                Demo checkout complete — thank you! No payment was taken and
                no order was placed. Your cart has been cleared.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-lg font-bold text-zinc-900">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <button
                  onClick={() => {
                    setCheckedOut(true);
                    clear();
                  }}
                  className="mt-4 w-full rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-lime-500 hover:text-zinc-900"
                >
                  Checkout (demo)
                </button>
                <button
                  onClick={clear}
                  className="mt-2 w-full rounded-full border border-zinc-300 px-5 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
                >
                  Clear cart
                </button>
                <p className="mt-3 text-center text-xs text-zinc-400">
                  Demo checkout only — no payment, no real order.
                </p>
              </>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
