"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { inquiryCategories, inquirySchema } from "@/lib/application-schema";
import { FileField, Honeypot, SelectField, TextArea, TextField } from "./fields";

type Status = { state: "idle" | "sending" | "done" | "error"; message?: string; demo?: boolean };

export function InquiryForm({ defaultCategory = "", defaultLocation = "", categories = inquiryCategories }: { defaultCategory?: string; defaultLocation?: string; categories?: readonly string[] }) {
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState(defaultCategory);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const check = inquirySchema.safeParse(Object.fromEntries(fd.entries()));
    if (!check.success) {
      setErrors(Object.fromEntries(check.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    if (file && file.size > 4 * 1024 * 1024) {
      setErrors({ attachment: "File is larger than 4 MB." });
      return;
    }
    setErrors({});
    fd.set("startedAt", String(startedAt.current));
    if (file) fd.set("attachment", file);
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/inquiry", { method: "POST", body: fd });
      const json = await res.json();
      if (!json.ok) {
        setErrors(json.fieldErrors ?? {});
        setStatus({ state: "error", message: json.error });
        return;
      }
      setStatus({ state: "done", demo: json.demo });
    } catch {
      setStatus({ state: "error", message: "Network error — please try again." });
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status.state === "done" ? (
        <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="border border-gold/50 p-10 text-center" role="status">
          <p className="eyebrow">Message Received</p>
          <p className="display mt-4 text-4xl text-navy">Thank you.</p>
          <p className="mt-4 text-charcoal/70">A member of The Kishan Group team will be in touch.</p>
          {status.demo && <p className="mt-6 text-xs text-charcoal/50">Demo mode: email delivery isn’t configured yet, so this message was validated but not sent.</p>}
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="relative grid gap-8 sm:grid-cols-2" exit={{ opacity: 0 }}>
          <Honeypot />
          <TextField label="Full Name" name="name" autoComplete="name" required error={errors.name} />
          <TextField label="Company Name" name="company" autoComplete="organization" error={errors.company} />
          <TextField label="Business Email" name="email" type="email" autoComplete="email" required error={errors.email} />
          <TextField label="Phone Number" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
          <SelectField label="Inquiry Category" name="category" options={categories} value={category} onChange={(e) => setCategory(e.target.value)} required error={errors.category} />
          <TextField label="Property or Opportunity Location" name="location" defaultValue={defaultLocation} error={errors.location} />
          <TextArea label="Message" name="message" required rows={5} className="sm:col-span-2" error={errors.message} />
          <div className="sm:col-span-2">
            <FileField label="Optional Document" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" hint="PDF, Word or image · up to 4 MB" file={file} onFile={setFile} error={errors.attachment} />
          </div>
          <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
            <button type="submit" disabled={status.state === "sending"} className="btn btn-dark disabled:opacity-60">
              {status.state === "sending" ? "Sending…" : "Submit Inquiry"} <span aria-hidden>→</span>
            </button>
            {status.state === "error" && (
              <p role="alert" className="text-sm text-[#a3402e]">{status.message}</p>
            )}
          </div>
          <p className="text-xs leading-relaxed text-charcoal/50 sm:col-span-2">
            Submissions are sent securely to The Kishan Group corporate office. See our <a href="/privacy" className="underline">Privacy Policy</a>.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
