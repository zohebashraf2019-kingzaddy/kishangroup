"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { applicationSchema } from "@/lib/application-schema";
import { Choice, FileField, Honeypot, SelectField, TextArea, TextField } from "./fields";

const ease = [0.22, 1, 0.36, 1] as const;

const emptyEdu = { school: "", cityState: "", from: "", to: "", graduated: "", credential: "" };
const emptyJob = { employer: "", email: "", phone: "", street: "", cityStateZip: "", startPay: "", startPayType: "", endPay: "", endPayType: "", title: "", responsibilities: "", from: "", to: "", reason: "" };
const emptyRef = { name: "", relationship: "", company: "", title: "", email: "", phone: "" };

const initial = {
  firstName: "", middleName: "", lastName: "", street: "", apt: "", city: "", state: "", zip: "", email: "", phone: "",
  dateAvailable: "", desiredPay: "", desiredPayType: "", position: "", location: "", employmentType: "",
  eligible: "", workedBefore: "", workedBeforeDates: "", felony: "", felonyExplain: "",
  highSchool: { ...emptyEdu }, college: { ...emptyEdu }, other1: { ...emptyEdu }, other2: { ...emptyEdu },
  employers: [{ ...emptyJob }, { ...emptyJob }, { ...emptyJob }],
  references: [{ ...emptyRef }, { ...emptyRef }, { ...emptyRef }],
  veteran: "", branch: "", rank: "", serviceFrom: "", serviceTo: "", discharge: "", dischargeExplain: "",
  backgroundConsent: "", certify: false, signature: "",
};
type State = typeof initial;

const steps = [
  { title: "Personal Information", keys: ["firstName", "middleName", "lastName", "street", "apt", "city", "state", "zip", "email", "phone", "dateAvailable", "desiredPay", "position", "location", "employmentType"] },
  { title: "Eligibility & Education", keys: ["eligible", "workedBefore", "workedBeforeDates", "felony", "felonyExplain", "highSchool", "college", "other1", "other2"] },
  { title: "Previous Employment", keys: ["employers"] },
  { title: "References & Military", keys: ["references", "veteran", "branch", "rank", "serviceFrom", "serviceTo", "discharge", "dischargeExplain"] },
  { title: "Consent & Signature", keys: ["backgroundConsent", "certify", "signature", "resume"] },
];

const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

export function ApplicationForm({ locations, defaultPosition = "" }: { locations: string[]; defaultPosition?: string }) {
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const top = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>({ ...initial, position: defaultPosition });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resume, setResume] = useState<File | null>(null);
  const [jobsShown, setJobsShown] = useState(1);
  const [status, setStatus] = useState<{ state: "idle" | "sending" | "done" | "error"; message?: string; demo?: { name: string; url: string } }>({ state: "idle" });

  const set = <K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v }));
  const setNested = (k: "highSchool" | "college" | "other1" | "other2", f: string, v: string) => setS((p) => ({ ...p, [k]: { ...p[k], [f]: v } }));
  const setArr = (k: "employers" | "references", i: number, f: string, v: string) =>
    setS((p) => ({ ...p, [k]: p[k].map((row, n) => (n === i ? { ...row, [f]: v } : row)) }));
  const err = (k: string) => errors[k];

  const validate = (upTo: number) => {
    const res = applicationSchema.safeParse(s);
    const all: Record<string, string> = res.success ? {} : Object.fromEntries(res.error.issues.map((i) => [i.path.join("."), i.message]));
    if (resume && resume.size > 4 * 1024 * 1024) all.resume = "Résumé must be 4 MB or smaller.";
    const keys = steps.slice(0, upTo + 1).flatMap((st) => st.keys);
    const relevant = Object.fromEntries(Object.entries(all).filter(([k]) => keys.includes(k.split(".")[0])));
    setErrors(relevant);
    return relevant;
  };

  const scrollTop = () => top.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = () => {
    const e = validate(step);
    const stepKeys = steps[step].keys;
    if (Object.keys(e).some((k) => stepKeys.includes(k.split(".")[0]))) {
      requestAnimationFrame(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus());
      return;
    }
    setStep((n) => n + 1);
    scrollTop();
  };
  const back = () => {
    setErrors({});
    setStep((n) => n - 1);
    scrollTop();
  };

  async function submit() {
    const e = validate(steps.length - 1);
    if (Object.keys(e).length) {
      const first = steps.findIndex((st) => Object.keys(e).some((k) => st.keys.includes(k.split(".")[0])));
      setStep(first);
      scrollTop();
      return;
    }
    const fd = new FormData();
    fd.set("data", JSON.stringify(s));
    fd.set("startedAt", String(startedAt.current));
    fd.set("website", (document.querySelector('input[name="website"]') as HTMLInputElement | null)?.value ?? "");
    if (resume) fd.set("resume", resume);
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/apply", { method: "POST", body: fd });
      const json = await res.json();
      if (!json.ok) {
        setErrors(json.fieldErrors ?? {});
        setStatus({ state: "error", message: json.error });
        return;
      }
      let demo;
      if (json.demo && json.pdf) {
        const bytes = Uint8Array.from(atob(json.pdf), (c) => c.charCodeAt(0));
        demo = { name: json.pdfName, url: URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })) };
      }
      setStatus({ state: "done", demo });
      scrollTop();
    } catch {
      setStatus({ state: "error", message: "Network error — please check your connection and try again." });
    }
  }

  if (status.state === "done") {
    return (
      <motion.div ref={top} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="scroll-mt-32 border border-gold/50 bg-ivory p-10 text-center md:p-16" role="status">
        <p className="eyebrow">Application Submitted</p>
        <h2 className="display mt-5 text-5xl text-navy">Thank you, {s.firstName}.</h2>
        <p className="mx-auto mt-5 max-w-lg text-charcoal/70">
          Your application for <strong>{s.position}</strong> has been received. A confirmation has been sent to {s.email}. Our team will contact you if your experience matches an open role.
        </p>
        {status.demo && (
          <div className="mx-auto mt-10 max-w-lg border-t border-charcoal/15 pt-8">
            <p className="text-xs text-charcoal/55">Demo mode: email delivery isn’t configured yet. In production this PDF is emailed to the hiring team automatically.</p>
            <a href={status.demo.url} download={status.demo.name} className="btn btn-outline mt-5">Download Application PDF</a>
          </div>
        )}
        <Link href="/" className="btn btn-dark mt-10">Return Home</Link>
      </motion.div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-32">
      {/* Progress */}
      <ol className="mb-14 grid grid-cols-5 gap-2" aria-label="Application progress">
        {steps.map((st, i) => (
          <li key={st.title} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-px transition-colors duration-700 ${i <= step ? "bg-gold" : "bg-charcoal/20"}`} />
            <span className={`mt-3 hidden text-[0.6rem] font-semibold tracking-[0.2em] uppercase md:block ${i === step ? "text-navy" : "text-charcoal/40"}`}>
              {String(i + 1).padStart(2, "0")} · {st.title}
            </span>
          </li>
        ))}
      </ol>
      <p className="mb-2 text-[0.62rem] font-semibold tracking-[0.24em] text-gold uppercase md:hidden">Step {step + 1} of {steps.length}</p>

      <form onSubmit={(e) => (e.preventDefault(), step < steps.length - 1 ? next() : submit())} noValidate className="relative">
        <Honeypot />
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.5, ease }}>
            <h2 className="display text-4xl text-navy md:text-5xl">{steps[step].title}</h2>

            {step === 0 && (
              <div className="mt-10 grid gap-8 sm:grid-cols-6">
                <TextField className="sm:col-span-2" label="First Name" required autoComplete="given-name" value={s.firstName} onChange={(e) => set("firstName", e.target.value)} error={err("firstName")} />
                <TextField className="sm:col-span-2" label="Middle Name" autoComplete="additional-name" value={s.middleName} onChange={(e) => set("middleName", e.target.value)} />
                <TextField className="sm:col-span-2" label="Last Name" required autoComplete="family-name" value={s.lastName} onChange={(e) => set("lastName", e.target.value)} error={err("lastName")} />
                <TextField className="sm:col-span-4" label="Street Address" required autoComplete="address-line1" value={s.street} onChange={(e) => set("street", e.target.value)} error={err("street")} />
                <TextField className="sm:col-span-2" label="Apt / Suite" autoComplete="address-line2" value={s.apt} onChange={(e) => set("apt", e.target.value)} />
                <TextField className="sm:col-span-3" label="City" required autoComplete="address-level2" value={s.city} onChange={(e) => set("city", e.target.value)} error={err("city")} />
                <SelectField className="sm:col-span-1" label="State" required options={US_STATES} placeholder="—" value={s.state} onChange={(e) => set("state", e.target.value)} error={err("state")} />
                <TextField className="sm:col-span-2" label="ZIP Code" required inputMode="numeric" autoComplete="postal-code" value={s.zip} onChange={(e) => set("zip", e.target.value)} error={err("zip")} />
                <TextField className="sm:col-span-3" label="E-mail" type="email" required autoComplete="email" value={s.email} onChange={(e) => set("email", e.target.value)} error={err("email")} />
                <TextField className="sm:col-span-3" label="Phone" type="tel" required autoComplete="tel" value={s.phone} onChange={(e) => set("phone", e.target.value)} error={err("phone")} />
                <TextField className="sm:col-span-3" label="Position Applied For" required value={s.position} onChange={(e) => set("position", e.target.value)} error={err("position")} hint="e.g. Front Desk Agent, Housekeeping, General Manager" />
                <SelectField className="sm:col-span-3" label="Preferred Location" options={locations} placeholder="Any location" value={s.location} onChange={(e) => set("location", e.target.value)} />
                <TextField className="sm:col-span-2" label="Date Available" type="date" value={s.dateAvailable} onChange={(e) => set("dateAvailable", e.target.value)} />
                <TextField className="sm:col-span-2" label="Desired Pay ($)" inputMode="decimal" value={s.desiredPay} onChange={(e) => set("desiredPay", e.target.value)} />
                <Choice className="sm:col-span-2" legend="Pay Basis" name="desiredPayType" options={["Hour", "Salary"]} value={s.desiredPayType} onChange={(v) => set("desiredPayType", v)} />
                <Choice className="sm:col-span-6" legend="Employment Desired" required name="employmentType" options={["Full-Time", "Part-Time", "Seasonal"]} value={s.employmentType} onChange={(v) => set("employmentType", v)} error={err("employmentType")} />
              </div>
            )}

            {step === 1 && (
              <div className="mt-10 space-y-14">
                <div className="grid gap-8 sm:grid-cols-2">
                  <Choice legend="Are you legally eligible to work in the U.S.?" required name="eligible" options={["Yes", "No"]} value={s.eligible} onChange={(v) => set("eligible", v)} error={err("eligible") && "Please answer this question"} />
                  <Choice legend="Have you ever worked for this employer?" required name="workedBefore" options={["Yes", "No"]} value={s.workedBefore} onChange={(v) => set("workedBefore", v)} error={err("workedBefore") && "Please answer this question"} />
                  {s.workedBefore === "Yes" && <TextField className="sm:col-span-2" label="If yes, start and end dates" value={s.workedBeforeDates} onChange={(e) => set("workedBeforeDates", e.target.value)} />}
                  <Choice legend="Have you ever been convicted of a felony?" required name="felony" options={["Yes", "No"]} value={s.felony} onChange={(v) => set("felony", v)} error={err("felony") && "Please answer this question"} />
                  {s.felony === "Yes" && <TextArea className="sm:col-span-2" label="If yes, please explain" value={s.felonyExplain} onChange={(e) => set("felonyExplain", e.target.value)} />}
                  <p className="text-xs leading-relaxed text-charcoal/50 sm:col-span-2">A conviction does not automatically disqualify an applicant; each is considered individually.</p>
                </div>

                {(
                  [
                    ["highSchool", "High School", "Diploma", true],
                    ["college", "College", "Degree", true],
                    ["other1", "Other Education", "Degree / Certification", false],
                    ["other2", "Other Education", "Degree / Certification", false],
                  ] as const
                ).map(([k, title, cred, grad]) => (
                  <fieldset key={k} className="grid gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-6">
                    <legend className="sr-only">{title}</legend>
                    <p className="font-serif text-2xl text-navy sm:col-span-6">{title}</p>
                    <TextField className="sm:col-span-3" label="School" value={s[k].school} onChange={(e) => setNested(k, "school", e.target.value)} />
                    <TextField className="sm:col-span-3" label="City / State" value={s[k].cityState} onChange={(e) => setNested(k, "cityState", e.target.value)} />
                    <TextField className="sm:col-span-1" label="From" placeholder="YYYY" value={s[k].from} onChange={(e) => setNested(k, "from", e.target.value)} />
                    <TextField className="sm:col-span-1" label="To" placeholder="YYYY" value={s[k].to} onChange={(e) => setNested(k, "to", e.target.value)} />
                    {grad && <Choice className="sm:col-span-2" legend="Graduate?" name={`${k}-grad`} options={["Yes", "No"]} value={s[k].graduated} onChange={(v) => setNested(k, "graduated", v)} />}
                    <TextField className={grad ? "sm:col-span-2" : "sm:col-span-4"} label={cred} value={s[k].credential} onChange={(e) => setNested(k, "credential", e.target.value)} />
                  </fieldset>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="mt-10 space-y-14">
                <p className="max-w-2xl text-charcoal/70">List up to three previous employers, most recent first. Leave blank if not applicable.</p>
                {s.employers.slice(0, jobsShown).map((j, i) => (
                  <fieldset key={i} className="grid gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-6">
                    <legend className="sr-only">Employer {i + 1}</legend>
                    <p className="font-serif text-2xl text-navy sm:col-span-6">Employer {i + 1}</p>
                    <TextField className="sm:col-span-6" label="Company / Individual" value={j.employer} onChange={(e) => setArr("employers", i, "employer", e.target.value)} />
                    <TextField className="sm:col-span-3" label="E-mail" type="email" value={j.email} onChange={(e) => setArr("employers", i, "email", e.target.value)} />
                    <TextField className="sm:col-span-3" label="Phone" type="tel" value={j.phone} onChange={(e) => setArr("employers", i, "phone", e.target.value)} />
                    <TextField className="sm:col-span-3" label="Street Address" value={j.street} onChange={(e) => setArr("employers", i, "street", e.target.value)} />
                    <TextField className="sm:col-span-3" label="City, State, ZIP" value={j.cityStateZip} onChange={(e) => setArr("employers", i, "cityStateZip", e.target.value)} />
                    <TextField className="sm:col-span-2" label="Starting Pay ($)" value={j.startPay} onChange={(e) => setArr("employers", i, "startPay", e.target.value)} />
                    <Choice className="sm:col-span-1" legend="Basis" name={`sp-${i}`} options={["Hour", "Salary"]} value={j.startPayType} onChange={(v) => setArr("employers", i, "startPayType", v)} />
                    <TextField className="sm:col-span-2" label="Ending Pay ($)" value={j.endPay} onChange={(e) => setArr("employers", i, "endPay", e.target.value)} />
                    <Choice className="sm:col-span-1" legend="Basis" name={`ep-${i}`} options={["Hour", "Salary"]} value={j.endPayType} onChange={(v) => setArr("employers", i, "endPayType", v)} />
                    <TextField className="sm:col-span-2" label="Job Title" value={j.title} onChange={(e) => setArr("employers", i, "title", e.target.value)} />
                    <TextField className="sm:col-span-2" label="From" type="month" value={j.from} onChange={(e) => setArr("employers", i, "from", e.target.value)} />
                    <TextField className="sm:col-span-2" label="To" type="month" value={j.to} onChange={(e) => setArr("employers", i, "to", e.target.value)} />
                    <TextArea className="sm:col-span-6" label="Responsibilities" rows={3} value={j.responsibilities} onChange={(e) => setArr("employers", i, "responsibilities", e.target.value)} />
                    <TextArea className="sm:col-span-6" label="Reason for Leaving" rows={2} value={j.reason} onChange={(e) => setArr("employers", i, "reason", e.target.value)} />
                  </fieldset>
                ))}
                {jobsShown < 3 && (
                  <button type="button" onClick={() => setJobsShown((n) => n + 1)} className="btn btn-outline">+ Add Another Employer</button>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="mt-10 space-y-14">
                <div>
                  <p className="field-label">References (Professional Only)</p>
                  {s.references.map((r, i) => (
                    <fieldset key={i} className="mt-8 grid gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-6">
                      <legend className="sr-only">Reference {i + 1}</legend>
                      <p className="font-serif text-2xl text-navy sm:col-span-6">Reference {i + 1}</p>
                      <TextField className="sm:col-span-3" label="Full Name" value={r.name} onChange={(e) => setArr("references", i, "name", e.target.value)} />
                      <TextField className="sm:col-span-3" label="Relationship" value={r.relationship} onChange={(e) => setArr("references", i, "relationship", e.target.value)} />
                      <TextField className="sm:col-span-3" label="Company" value={r.company} onChange={(e) => setArr("references", i, "company", e.target.value)} />
                      <TextField className="sm:col-span-3" label="Title" value={r.title} onChange={(e) => setArr("references", i, "title", e.target.value)} />
                      <TextField className="sm:col-span-3" label="E-mail" type="email" value={r.email} onChange={(e) => setArr("references", i, "email", e.target.value)} />
                      <TextField className="sm:col-span-3" label="Phone" type="tel" value={r.phone} onChange={(e) => setArr("references", i, "phone", e.target.value)} />
                    </fieldset>
                  ))}
                </div>
                <div className="grid gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-6">
                  <p className="font-serif text-2xl text-navy sm:col-span-6">Military Service</p>
                  <Choice className="sm:col-span-6" legend="Are you a veteran?" required name="veteran" options={["Yes", "No"]} value={s.veteran} onChange={(v) => set("veteran", v)} error={err("veteran") && "Please answer this question"} />
                  {s.veteran === "Yes" && (
                    <>
                      <TextField className="sm:col-span-3" label="Branch" value={s.branch} onChange={(e) => set("branch", e.target.value)} />
                      <TextField className="sm:col-span-3" label="Rank at Discharge" value={s.rank} onChange={(e) => set("rank", e.target.value)} />
                      <TextField className="sm:col-span-2" label="From" type="month" value={s.serviceFrom} onChange={(e) => set("serviceFrom", e.target.value)} />
                      <TextField className="sm:col-span-2" label="To" type="month" value={s.serviceTo} onChange={(e) => set("serviceTo", e.target.value)} />
                      <TextField className="sm:col-span-2" label="Type of Discharge" value={s.discharge} onChange={(e) => set("discharge", e.target.value)} />
                      {s.discharge && !/honorable/i.test(s.discharge) && (
                        <TextArea className="sm:col-span-6" label="If not honorable, please explain" value={s.dischargeExplain} onChange={(e) => set("dischargeExplain", e.target.value)} />
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="mt-10 space-y-12">
                <FileField label="Résumé (optional)" accept=".pdf,.doc,.docx" hint="PDF or Word · up to 4 MB" file={resume} onFile={setResume} error={err("resume")} />
                <Choice legend="If asked, are you willing to consent to a background check?" required name="backgroundConsent" options={["Yes", "No"]} value={s.backgroundConsent} onChange={(v) => set("backgroundConsent", v)} error={err("backgroundConsent") && "Please answer this question"} />

                <div className="border-l-2 border-gold bg-ivory-2 p-8 text-sm leading-relaxed text-charcoal/80">
                  <p className="field-label mb-4">Disclaimer</p>
                  <p>Applicant understands that this is an Equal Opportunity Employer and committed to excellence through diversity.</p>
                  <p className="mt-3">I, the Applicant, certify that my answers are true and honest to the best of my knowledge. If this application leads to my eventual employment, I understand that any false or misleading information in my application or interview may result in my employment being terminated.</p>
                </div>

                <label className="flex cursor-pointer items-start gap-4">
                  <input type="checkbox" checked={s.certify} onChange={(e) => set("certify", e.target.checked)} className="mt-1 h-5 w-5 accent-[#0B1420]" aria-invalid={!!err("certify")} />
                  <span className="text-sm text-charcoal/80">I certify that my answers are true and honest to the best of my knowledge.<span className="text-gold"> *</span></span>
                </label>
                {err("certify") && <p role="alert" className="-mt-8 text-xs text-[#a3402e]">{err("certify")}</p>}

                <div className="grid gap-8 sm:grid-cols-2">
                  <TextField label="Signature — type your full legal name" required value={s.signature} onChange={(e) => set("signature", e.target.value)} error={err("signature")} className="[&_input]:font-serif [&_input]:text-2xl" />
                  <TextField label="Date" value={new Date().toLocaleDateString("en-US")} readOnly />
                </div>
                <p className="text-xs leading-relaxed text-charcoal/50">
                  For your security, we never ask for your Social Security Number online. It will be collected during onboarding if you are hired.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {status.state === "error" && (
          <p role="alert" className="mt-10 border-l-2 border-[#a3402e] bg-[#a3402e]/5 p-4 text-sm text-[#a3402e]">{status.message}</p>
        )}

        <div className="mt-14 flex items-center justify-between border-t border-charcoal/15 pt-8">
          {step > 0 ? (
            <button type="button" onClick={back} className="text-[0.68rem] font-semibold tracking-[0.24em] text-charcoal/60 uppercase hover:text-navy">
              ← Back
            </button>
          ) : (
            <span />
          )}
          {step < steps.length - 1 ? (
            <button type="submit" className="btn btn-dark">Continue <span aria-hidden>→</span></button>
          ) : (
            <button type="submit" disabled={status.state === "sending"} className="btn btn-gold disabled:opacity-60">
              {status.state === "sending" ? "Submitting…" : "Submit Application"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
