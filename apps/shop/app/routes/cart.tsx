import { Link, type LoaderFunctionArgs } from "react-router";
import { useCart } from "../context/cartContext";
import CartItem from "../components/CartItem";
import { requireUser } from "../services/session.server";

export async function loader({ request }: LoaderFunctionArgs) {
  await requireUser(request);
  return null;
}

export default function Cart() {
  const {
    items,
    totalItems,
    removeItem,
    updateQuantity,
  } = useCart();

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-text">
            Your cart is empty
          </h1>

          <p className="mt-2 text-muted">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-text">
          Your cart
        </h1>

        <p className="mt-2 text-muted">
          {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <section className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <CartItem
              key={item.productId}
              item={item}
              onRemove={removeItem}
              onUpdateQuantity={updateQuantity}
            />
          ))}
        </section>

        <aside className="h-fit rounded-xl border border-border bg-surface p-6">
          <h2 className="text-lg font-semibold text-text">
            Order summary
          </h2>

          <div className="mt-6 space-y-3">
            <div className="flex justify-between text-sm text-muted">
              <span>Items ({totalItems})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm text-muted">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between font-semibold text-text">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="mt-6 w-full cursor-not-allowed rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white opacity-60"
          >
            Checkout
          </button>

          <Link
            to="/"
            className="mt-4 block text-center text-sm font-medium text-primary hover:underline"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}