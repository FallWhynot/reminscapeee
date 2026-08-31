"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createPost, type PostFormState } from "@/app/actions/posts";
import { CATEGORIES } from "@/lib/types";

function PublishButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary w-full" disabled={pending}>
      {pending ? "Menerbitkan..." : "Terbitkan"}
    </button>
  );
}

export default function AdminEditorForm() {
  const initialState: PostFormState = { error: null };
  const [state, formAction] = useFormState(createPost, initialState);
  const [imageUrl, setImageUrl] = useState("");

  return (
    <form action={formAction} className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-7 items-start">
      <div className="border border-border rounded-lg bg-card px-6 md:px-8 pb-8">
        <input
          type="text"
          name="title"
          placeholder="Tambahkan judul"
          className="w-full bg-transparent outline-none font-serif text-[2.1rem] font-semibold pt-6 pb-3.5 placeholder:text-text-tertiary placeholder:font-medium"
        />
        <textarea
          name="content"
          placeholder="Mulai menulis... (pisahkan paragraf dengan baris kosong)"
          className="w-full bg-transparent outline-none resize-y text-[1.08rem] leading-[1.8] min-h-[380px] pt-2.5 placeholder:text-text-tertiary"
        />
      </div>

      <div className="flex flex-col gap-4.5">
        <div className="border border-border rounded-md bg-card p-5">
          <h5 className="text-[.8rem] text-text-secondary font-semibold mb-4">Pengaturan Artikel</h5>
          <div className="mb-4">
            <label htmlFor="postCategory" className="block text-[.78rem] text-text-secondary mb-1.5">
              Kategori
            </label>
            <select id="postCategory" name="category" className="field-input">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="postImage" className="block text-[.78rem] text-text-secondary mb-1.5">
              Tautan gambar (opsional)
            </label>
            <input
              id="postImage"
              name="image_url"
              type="text"
              placeholder="https://..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="field-input"
            />
            <div
              className="mt-2.5 w-full aspect-[16/9] rounded-[3px] border border-dashed border-border bg-cover bg-center flex items-center justify-center text-text-tertiary text-[.78rem] overflow-hidden"
              style={imageUrl ? { backgroundImage: `url('${imageUrl}')` } : undefined}
            >
              {!imageUrl && "Pratinjau gambar"}
            </div>
          </div>
        </div>

        {state.error && <p className="text-danger text-[.85rem]">{state.error}</p>}
        <PublishButton />
      </div>
    </form>
  );
}
