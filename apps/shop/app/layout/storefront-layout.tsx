import { Outlet, useLoaderData } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { getUser } from "../services/session.server";

export async function loader({ request }: { request: Request }) {
  return { user: await getUser(request) };
}

export default function StorefrontLayout() {
  const { user } = useLoaderData<typeof loader>();

  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={Boolean(user)} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}