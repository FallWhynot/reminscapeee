"use client";

import { useFormState, useFormStatus } from "react-dom";
import { signIn, type AuthState } from "@/app/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary w-full" disabled={pending}>
      {pending ? "Memeriksa..." : "Masuk"}
    </button>
  );
}

export default function LoginForm() {
  const initialState: AuthState = { error: null };
  const [state, formAction] = useFormState(signIn, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-[.82rem] text-text-secondary font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="username" className="field-input" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-[.82rem] text-text-secondary font-medium">
          Kata Sandi
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="field-input"
        />
      </div>
      {state.error && <p className="text-danger text-[.85rem]">{state.error}</p>}
      <SubmitButton />
    </form>
  );
}
