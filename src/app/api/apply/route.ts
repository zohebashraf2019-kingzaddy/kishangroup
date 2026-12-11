import { applicationSchema } from "@/lib/application-schema";
import { clientIp, esc, looksLikeBot, rateLimited, readUpload, verifyTurnstile } from "@/lib/server/guard";
import { buildApplicationPdf } from "@/lib/server/application-pdf";
import { careersInbox, emailShell, mailConfigured, rowsHtml, sendMail } from "@/lib/server/mail";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(ip, 5)) return Response.json({ ok: false, error: "Too many submissions. Please try again later." }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  // Bots get a fake success so they don't retry.
  if (looksLikeBot(form)) return Response.json({ ok: true });
  if (!(await verifyTurnstile(form, ip))) return Response.json({ ok: false, error: "Verification failed. Please refresh and try again." }, { status: 400 });

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("data") ?? "{}"));
  } catch {
    return Response.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }
  const parsed = applicationSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join("."), i.message]));
    return Response.json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const a = parsed.data;

  let resume;
  try {
    resume = await readUpload(form.get("resume"), ["pdf", "doc", "docx"]);
  } catch (e) {
    return Response.json({ ok: false, error: (e as Error).message, fieldErrors: { resume: (e as Error).message } }, { status: 422 });
  }

  const now = new Date();
  const name = [a.firstName, a.middleName, a.lastName].filter(Boolean).join(" ");
  const pdf = await buildApplicationPdf(a, now, resume?.filename);
  const fileBase = `${a.lastName}_${a.firstName}`.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]+/g, "_");
  const pdfName = `Employment_Application_${fileBase}_${now.toISOString().slice(0, 10)}.pdf`;

  if (!mailConfigured() || careersInbox().length === 0) {
    // DEMO MODE — no email provider configured. Return the PDF so the flow can be previewed end to end.
    return Response.json({ ok: true, demo: true, pdfName, pdf: pdf.toString("base64") });
  }

  const summary = rowsHtml([
    ["Applicant", esc(name)],
    ["Position", esc(a.position)],
    ["Location", esc(a.location || "—")],
    ["Employment", esc(a.employmentType)],
    ["Available", esc(a.dateAvailable || "—")],
    ["Email", `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>`],
    ["Phone", esc(a.phone)],
    ["Résumé", resume ? esc(resume.filename) : "Not provided"],
  ]);

  try {
    await sendMail({
      to: careersInbox(),
      replyTo: a.email,
      subject: `Employment Application — ${name} — ${a.position}`,
      html: emailShell(
        "New Employment Application",
        `${summary}<p style="margin-top:24px;font-size:13px;color:#555">The complete application is attached as a PDF${resume ? ", along with the applicant’s résumé" : ""}. Reply to this email to contact the applicant directly.</p>`,
      ),
      text: `New employment application from ${name} for ${a.position}. Email: ${a.email}. Phone: ${a.phone}. Full application attached.`,
      attachments: [{ filename: pdfName, content: pdf }, ...(resume ? [{ filename: resume.filename, content: resume.content }] : [])],
    });
  } catch (e) {
    console.error("apply: send failed", e);
    return Response.json({ ok: false, error: "We couldn’t submit your application right now. Please try again shortly or call 775.829.4611." }, { status: 502 });
  }

  // Applicant confirmation — best effort.
  try {
    await sendMail({
      to: [a.email],
      subject: "We received your application — The Kishan Group",
      html: emailShell(
        `Thank you, ${esc(a.firstName)}.`,
        `<p style="font-size:15px;line-height:1.6">We’ve received your application for <strong>${esc(a.position)}</strong>. Our team reviews every application and will contact you if your experience matches an open role.</p><p style="font-size:13px;color:#8a93a0;margin-top:24px">Please don’t reply with sensitive information such as your Social Security Number.</p>`,
      ),
      text: `Thank you, ${a.firstName}. We've received your application for ${a.position}. Our team will contact you if your experience matches an open role.`,
    });
  } catch (e) {
    console.warn("apply: confirmation failed", e);
  }

  return Response.json({ ok: true });
}
