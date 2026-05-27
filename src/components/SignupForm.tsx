"use client";

import { useActionState, useState } from "react";
import { signup } from "@/actions/auth";
import PasswordMeter from "./PasswordMeter";

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined);
  const [password, setPassword] = useState("");

  return (
    <form action={action}>
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" placeholder="John Doe" required />
        {state?.errors?.name && <p className="error-message">{state.errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input id="email" name="email" type="email" placeholder="john@example.com" required />
        {state?.errors?.email && <p className="error-message">{state.errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <PasswordMeter password={password} />
        {state?.errors?.password && (
          <div className="error-message">
            <p>Password requirements:</p>
            <ul style={{ margin: '4px 0 0 16px', padding: 0 }}>
              {state.errors.password.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {state?.message && <p className="error-message" style={{ textAlign: 'center' }}>{state.message}</p>}

      <button disabled={pending} type="submit">
        {pending ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}
