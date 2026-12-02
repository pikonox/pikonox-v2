"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";
import { button, cx, inputClass, labelClass } from "./ui";

const initial: LoginState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form action={action} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          aria-invalid={!!state.error}
          className={cx(inputClass, "mt-1.5 h-11")}
        />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={!!state.error}
          aria-describedby={state.error ? "login-error" : undefined}
          className={cx(inputClass, "mt-1.5 h-11")}
        />
        {state.error && (
          <p id="login-error" role="alert" className="mt-2 text-[0.88rem] font-medium text-[#a31919]">
            {state.error}
          </p>
        )}
      </div>
      <button type="submit" disabled={pending} className={cx(button.primary, "h-11 w-full")}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
