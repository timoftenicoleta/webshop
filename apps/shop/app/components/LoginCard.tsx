
import { Form } from "react-router";

interface LoginCardProps {
  error?: string;
}


export default function LoginCard({ error }: LoginCardProps) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-text">
          Sign in
        </h1>
        <p className="mt-2 text-sm text-muted">
          Welcome back! Enter your account details below.
        </p>
      </div>

      <Form method="post" className="space-y-5">
        <div>
          <label
            htmlFor="username"
            className="mb-2 block text-sm font-medium text-text"
          >
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Enter your username"
            required
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-text"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-danger-border bg-danger-background px-4 py-3 text-sm text-danger"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/20"
        >
          Sign in
        </button>
      </Form>

      <div className="mt-6 border-t border-border pt-5">
        <p className="text-center text-xs leading-5 text-muted">
          Demo account:{" "}
          <span className="font-medium text-text">emilys</span>
          {" · "}
          <span className="font-medium text-text">emilyspass</span>
        </p>
      </div>
    </div>
  );
}

