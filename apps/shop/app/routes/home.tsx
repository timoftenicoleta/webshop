import { useFetcher, type LoaderFunctionArgs } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { getProducts } from "../services/products.server";
import { getUser } from "../services/session.server";

const PAGE_SIZE = 4;
const MAX_PAGES = 10;

export async function loader({ request }: LoaderFunctionArgs) {
  const searchParams = new URL(request.url).searchParams;
  const requestedPage = Number(searchParams.get("page"));

  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, MAX_PAGES)
      : 1;

  const [data, user] = await Promise.all([
    getProducts(PAGE_SIZE * page, 0),
    getUser(request),
  ]);

  return {
    products: data.products,
    total: data.total,
    page,
    isAuthenticated: Boolean(user),
  };
}

export default function Home({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof loader>>;
}) {
  const fetcher = useFetcher<typeof loader>();

  const currentData = fetcher.data ?? loaderData;

  const { products, total, page, isAuthenticated } = currentData;

  const isLoadingMore = fetcher.state !== "idle";
  const hasMoreProducts = products.length < total && page < MAX_PAGES;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-text">
        Discover our products
      </h1>

      <p className="mt-2 text-muted">
        Find something you love.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAuthenticated={isAuthenticated}
          />
        ))}
      </div>

      <p className="mt-6 text-sm text-muted">
        Showing {products.length} of {total} products
      </p>

      {hasMoreProducts && (
        <fetcher.Form method="get" className="mt-8 flex justify-center">
          <input type="hidden" name="page" value={page + 1} />

          <button
            type="submit"
            disabled={isLoadingMore}
            aria-busy={isLoadingMore}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/20 disabled:cursor-wait disabled:opacity-70"
          >
            {isLoadingMore && (
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
              />
            )}

            {isLoadingMore ? "Loading products..." : "Show more products"}
          </button>
        </fetcher.Form>
      )}
    </main>
  );
}