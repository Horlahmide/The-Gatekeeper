"use client";

import { useActionState } from "react";
import { login } from "@/actions/auth";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action}>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="john@example.com"
          required
        />
        {state?.errors?.email && (
          <p className="error-message">{state.errors.email}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          required
        />
        {state?.errors?.password && (
          <p className="error-message">{state.errors.password}</p>
        )}
      </div>

      {state?.message && (
        <p className="error-message" style={{ textAlign: "center" }}>
          {state.message}
        </p>
      )}

      <button disabled={pending} type="submit">
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
