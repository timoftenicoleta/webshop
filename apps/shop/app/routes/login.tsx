
import { Form, redirect } from "react-router";

import { loginUser } from "../services/auth.server";
import {
  createUserSession,
  getUser,
  logout as logoutUser,
} from "../services/session.server";
import LoginCard from "../components/LoginCard";

export async function loader({ request }: { request: Request }) {
  const user = await getUser(request);

  if (user) {
    return redirect("/");
  }

  return null;
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();

  if (formData.get("intent") === "logout") {
    return logoutUser(request);
  }

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return {
      error: "Please enter your username and password.",
    };
  }

  try {
    const user = await loginUser(username, password);

    return createUserSession(
      {
        id: user.id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        image: user.image,
      },
      "/",
    );
  } catch {
    return {
      error: "Invalid username or password.",
    };
  }
}

export default function Login({ actionData }: { actionData?: { error: string } }) {
  return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <LoginCard error={actionData?.error} />

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Shop. All rights reserved.
        </p>
      </div>
    </main>
  );
}
