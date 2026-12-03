
import type { Product } from "../services/products.server";
import { Link } from "react-router";
import { useCart } from "../context/cartContext";
import { useEffect, useRef, useState } from "react";


interface ProductCardProps {
  product: Product;
  isAuthenticated: boolean;
}

export function ProductCard({ product, isAuthenticated }: ProductCardProps) {
  const { addItem } = useCart();
  const [wasAdded, setWasAdded] = useState(false);
  const feedbackTimeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimeout.current !== null) {
        window.clearTimeout(feedbackTimeout.current);
      }
    };
  }, []);

  function handleAddToCart() {
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });
    setWasAdded(true);

    if (feedbackTimeout.current !== null) {
      window.clearTimeout(feedbackTimeout.current);
    }

    feedbackTimeout.current = window.setTimeout(() => {
      setWasAdded(false);
      feedbackTimeout.current = null;
    }, 1000);
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link
        to={`/products/${product.id}`}
        aria-label={`View ${product.title}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      />
      {/* Product image */}
      <div className="aspect-square overflow-hidden bg-background">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-6 transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product information */}
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">
          {product.category}
        </span>

        <h2 className="line-clamp-2 text-base font-semibold text-text">
          {product.title}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        {/* Rating and stock */}
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="font-medium text-text">
            ★ {product.rating.toFixed(1)}
          </span>

          <span className="text-muted">
            {product.stock > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>

        {/* Price and action */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-xl font-bold text-primary">
            €{product.price.toFixed(2)}
          </span>

          {isAuthenticated && (
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              aria-live="polite"
              className="relative z-20 inline-flex min-w-32 justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {wasAdded ? "Added to cart" : "Add to cart"}
            </button>
          )}
          {!isAuthenticated && product.stock > 0 && (
            <p className="relative z-20 text-right text-xs text-muted">
              <Link to="/login" className="font-medium text-primary underline underline-offset-2">
                Log in
              </Link>{" "}
              to buy
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
