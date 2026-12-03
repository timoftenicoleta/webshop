import type { CartItemData } from "../context/cartContext";

type CartItemProps = {
  item: CartItemData;
  onRemove: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
}

export default function CartItem({
  item,
  onRemove,
  onUpdateQuantity,
}: CartItemProps) {
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="h-28 w-full rounded-lg bg-background object-contain sm:h-24 sm:w-24"
      />

      <div className="min-w-0 flex-1">
        <h2 className="font-semibold text-text">
          {item.title}
        </h2>

        <p className="mt-1 text-sm text-muted">
          ${item.price.toFixed(2)} each
        </p>

        <button
          type="button"
          onClick={() => onRemove(item.productId)}
          className="mt-3 text-sm font-medium text-danger transition-colors hover:underline"
        >
          Remove
        </button>
      </div>

      <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
        <div className="flex items-center rounded-lg border border-border">
          <button
            type="button"
            onClick={() =>
              onUpdateQuantity(item.productId, item.quantity - 1)
            }
            disabled={item.quantity <= 1}
            aria-label={`Decrease quantity of ${item.title}`}
            className="px-3 py-2 text-text transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>

          <span className="min-w-9 text-center text-sm font-medium text-text">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() =>
              onUpdateQuantity(item.productId, item.quantity + 1)
            }
            aria-label={`Increase quantity of ${item.title}`}
            className="px-3 py-2 text-text transition-colors hover:bg-background"
          >
            +
          </button>
        </div>

        <p className="font-semibold text-text">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </article>
  );
}