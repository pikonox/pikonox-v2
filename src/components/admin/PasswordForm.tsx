"use client";

import { useActionState } from "react";
import { changePassword, type PasswordState } from "@/app/admin/actions";
import { button, cx, hintClass, inputClass, labelClass } from "./ui";

const initial: PasswordState = {};

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    // The key clears the boxes after a successful change.
    <form action={action} key={state.ok ? "done" : "form"} className="mt-4 space-y-4">
      <div>
        <label htmlFor="current" className={labelClass}>
          Current password
        </label>
        <input id="current" name="current" type="password" autoComplete="current-password" required className={cx(inputClass, "mt-1.5")} />
      </div>
      <div>
        <label htmlFor="next" className={labelClass}>
          New password
        </label>
        <input id="next" name="next" type="password" autoComplete="new-password" required minLength={10} className={cx(inputClass, "mt-1.5")} />
        <p className={hintClass}>At least 10 characters.</p>
      </div>
      <div>
        <label htmlFor="again" className={labelClass}>
          New password again
        </label>
        <input id="again" name="again" type="password" autoComplete="new-password" required minLength={10} className={cx(inputClass, "mt-1.5")} />
      </div>
      {state.error && (
        <p role="alert" className="text-[0.88rem] font-medium text-[#a31919]">
          {state.error}
        </p>
      )}
      {state.ok && (
        <p role="status" className="text-[0.88rem] font-medium text-[#0b5f2b]">
          Password changed. Use the new one next time you sign in.
        </p>
      )}
      <button type="submit" disabled={pending} className={button.primary}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
