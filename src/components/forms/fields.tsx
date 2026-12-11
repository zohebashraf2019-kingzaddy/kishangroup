"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

type Common = { label: string; error?: string; hint?: string; className?: string; required?: boolean };

function Wrap({ id, label, error, hint, required, className = "", children }: Common & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-charcoal/50">{hint}</p>}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-[#a3402e]">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ label, error, hint, className, required, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <input
        id={id}
        className="field"
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        {...rest}
      />
    </Wrap>
  );
}

export function TextArea({ label, error, hint, className, required, ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <textarea id={id} rows={4} className="field resize-y" aria-invalid={!!error} aria-required={required} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
    </Wrap>
  );
}

export function SelectField({ label, error, hint, className, required, options, placeholder = "Select…", ...rest }: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[]; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <select id={id} className="field cursor-pointer pr-6" aria-invalid={!!error} aria-required={required} aria-describedby={error ? `${id}-err` : undefined} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </Wrap>
  );
}

/** Pill-style radio group (Yes/No, Hour/Salary, etc.). */
export function Choice({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  required,
  className = "",
}: {
  legend: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <fieldset className={className} aria-invalid={!!error}>
      <legend className="field-label">
        {legend}
        {required && <span className="text-gold"> *</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={`cursor-pointer border px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold ${
              value === o ? "border-navy bg-navy text-ivory" : "border-charcoal/25 text-charcoal/70 hover:border-navy"
            }`}
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-1.5 text-xs text-[#a3402e]">{error}</p>}
    </fieldset>
  );
}

export function FileField({ label, accept, hint, error, onFile, file }: { label: string; accept: string; hint: string; error?: string; onFile: (f: File | null) => void; file: File | null }) {
  const id = useId();
  return (
    <div>
      <span className="field-label">{label}</span>
      <label
        htmlFor={id}
        className={`mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed px-6 py-8 text-center transition-colors has-[:focus-visible]:border-gold ${
          error ? "border-[#a3402e]" : "border-charcoal/30 hover:border-gold"
        }`}
      >
        <input id={id} type="file" accept={accept} className="sr-only" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
        <span className="font-serif text-xl text-navy">{file ? file.name : "Choose a file"}</span>
        <span className="text-xs text-charcoal/55">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB · click to replace` : hint}</span>
      </label>
      {file && (
        <button type="button" onClick={() => onFile(null)} className="mt-2 text-xs text-charcoal/60 underline">
          Remove file
        </button>
      )}
      {error && <p role="alert" className="mt-1.5 text-xs text-[#a3402e]">{error}</p>}
    </div>
  );
}

/** Invisible honeypot — real visitors never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
