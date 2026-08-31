"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { addComment, type CommentFormState } from "@/app/actions/comments";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary" disabled={pending}>
      {pending ? "Mengirim..." : "Kirim Komentar"}
    </button>
  );
}

export default function CommentForm({ postId, postSlug }: { postId: string; postSlug: string }) {
  const initialState: CommentFormState = { error: null };
  const boundAction = addComment.bind(null, postId, postSlug);
  const [state, formAction] = useFormState(boundAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  const fieldErrors = state.fieldErrors || {};

  return (
    <form ref={formRef} action={formAction} className="border border-border rounded-md bg-card p-5 mb-8">
      <div className="flex flex-col sm:flex-row gap-3.5 mb-3.5">
        <div className="flex-1 flex flex-col gap-1.5">
          <label htmlFor="cName" className="text-[.78rem] text-text-secondary font-medium">
            Nama
          </label>
          <input
            id="cName"
            name="name"
            type="text"
            placeholder="Nama kamu"
            className={`field-input ${fieldErrors.name ? "border-danger" : ""}`}
          />
          <span className="text-danger text-[.76rem] min-h-[14px]">{fieldErrors.name}</span>
        </div>
        <div className="flex-1 flex flex-col gap-1.5">
          <label htmlFor="cEmail" className="text-[.78rem] text-text-secondary font-medium">
            Email
          </label>
          <input
            id="cEmail"
            name="email"
            type="text"
            placeholder="email@contoh.com"
            className={`field-input ${fieldErrors.email ? "border-danger" : ""}`}
          />
          <span className="text-danger text-[.76rem] min-h-[14px]">{fieldErrors.email}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 mb-3.5">
        <label htmlFor="cContent" className="text-[.78rem] text-text-secondary font-medium">
          Komentar
        </label>
        <textarea
          id="cContent"
          name="content"
          rows={3}
          placeholder="Tulis komentarmu di sini..."
          className={`field-input resize-y ${fieldErrors.content ? "border-danger" : ""}`}
        />
        <span className="text-danger text-[.76rem] min-h-[14px]">{fieldErrors.content}</span>
      </div>
      <SubmitButton />
    </form>
  );
}
