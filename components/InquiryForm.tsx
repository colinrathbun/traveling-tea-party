"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import type { InquiryKind } from "@/lib/inquiries";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  autocomplete?: string;
};

type Props = {
  kind: InquiryKind;
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
  extra?: Record<string, string>;
  items?: {
    slug: string;
    name: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  onSuccess?: () => void;
};

export function InquiryForm({
  kind,
  fields,
  submitLabel,
  successTitle,
  successBody,
  extra,
  items,
  onSuccess,
}: Props) {
  const initial = useMemo(() => {
    const seed: Record<string, string> = { ...(extra ?? {}) };
    for (const field of fields) {
      if (seed[field.name] == null) seed[field.name] = "";
    }
    return seed;
  }, [fields, extra]);

  const [values, setValues] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          fields: values,
          items,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Something did not send. Try again.");
        return;
      }
      setDone(true);
      onSuccess?.();
    } catch {
      setError("The note did not go through. Check your connection and try once more.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div
        className="rounded-2xl border border-gold/40 bg-parchment/70 px-6 py-8"
        role="status"
        aria-live="polite"
      >
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
          Received
        </p>
        <h3 className="mt-2 font-display text-3xl text-forest">{successTitle}</h3>
        <p className="mt-3 max-w-prose text-muted">{successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {fields.map((field) => {
        const id = `${kind}-${field.name}`;
        const common = {
          id,
          name: field.name,
          required: field.required,
          autoComplete: field.autocomplete,
          value: values[field.name] ?? "",
          onChange: (
            event: ChangeEvent<
              HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
            >,
          ) =>
            setValues((current) => ({
              ...current,
              [field.name]: event.target.value,
            })),
          className: "field-input",
        };

        return (
          <div key={field.name} className="grid gap-1.5">
            <label htmlFor={id} className="field-label">
              {field.label}
              {field.required ? <span aria-hidden="true"> *</span> : null}
            </label>
            {field.type === "textarea" ? (
              <textarea
                {...common}
                rows={5}
                placeholder={field.placeholder}
              />
            ) : field.type === "select" ? (
              <select {...common}>
                <option value="">Choose one</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={field.type ?? "text"}
                placeholder={field.placeholder}
              />
            )}
          </div>
        );
      })}

      {error ? (
        <p className="text-sm text-rose" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="btn-primary mt-2" disabled={pending}>
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
