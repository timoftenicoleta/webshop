import { Form, Link, NavLink } from "react-router";
import { useCart } from "../context/cartContext";

export function Header({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
    const { totalItems } = useCart();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-primary/10 text-primary"
        : "text-muted hover:bg-background hover:text-text"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-text transition hover:text-primary"
        >
          Webshop<span className="text-primary">.</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/cart" className={navLinkClass}>
              Cart {totalItems > 0 && (
                <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                  {totalItems}
                </span>
              )}
            </NavLink>
          )}

          {isAuthenticated ? (
            <Form method="post" action="/login">
              <input
                type="hidden"
                name="intent"
                value="logout"
              />
              <button
                type="submit"
                className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text transition hover:bg-background focus:outline-none focus:ring-4 focus:ring-primary/10"
              >
                Log out
              </button>
            </Form>
          ) : (
            <NavLink
              to="/login"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/20"
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}