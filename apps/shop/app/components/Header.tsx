import { Form, Link } from "react-router";

export function Header({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <header>
      <Link to="/">Webshop</Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        {isAuthenticated ? (
          <Form method="post" action="/login">
            <input type="hidden" name="intent" value="logout" />
            <button type="submit">Log out</button>
          </Form>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}