
import { createCookieSessionStorage, redirect } from "react-router";
import type { AuthUser } from "./auth.server";

const sessionSecret =
  process.env.SESSION_SECRET ??
  (process.env.NODE_ENV === "development"
    ? "local-development-secret-do-not-use-in-production"
    : undefined);

if (!sessionSecret) {
  throw new Error("SESSION_SECRET environment variable is required.");
}

type SessionData = {
  user: AuthUser;
};

const { getSession, commitSession, destroySession } =
  createCookieSessionStorage<SessionData>({
    cookie: {
      name: "__shop_session",
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      secrets: [sessionSecret],
      secure: process.env.NODE_ENV === "production",
    },
  });

export async function getUser(request: Request) {
  const session = await getSession(request.headers.get("Cookie"));
  return session.get("user") ?? null;
}

export async function createUserSession(
  user: AuthUser,
  redirectTo = "/",
) {
  const session = await getSession();
  session.set("user", user);

  return redirect(redirectTo, {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
}

export async function requireUser(request: Request) {
  const user = await getUser(request);

  if (!user) {
    throw redirect("/login");
  }

  return user;
}

export async function logout(request: Request) {
  const session = await getSession(request.headers.get("Cookie"));

  return redirect("/login", {
    headers: {
      "Set-Cookie": await destroySession(session),
    },
  });
}
