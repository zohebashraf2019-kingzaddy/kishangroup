import { inquirySchema } from "@/lib/application-schema";
import { clientIp, esc, looksLikeBot, rateLimited, readUpload, verifyTurnstile } from "@/lib/server/guard";
import { emailShell, inquiryInbox, mailConfigured, rowsHtml, sendMail } from "@/lib/server/mail";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(ip, 8)) return Response.json({ ok: false, error: "Too many submissions. Please try again later." }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }
  if (looksLikeBot(form)) return Response.json({ ok: true });
  if (!(await verifyTurnstile(form, ip))) return Response.json({ ok: false, error: "Verification failed. Please refresh and try again." }, { status: 400 });

  const parsed = inquirySchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join("."), i.message]));
    return Response.json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const d = parsed.data;

  let file;
  try {
    file = await readUpload(form.get("attachment"), ["pdf", "doc", "docx", "png", "jpg", "jpeg"]);
  } catch (e) {
    return Response.json({ ok: false, error: (e as Error).message, fieldErrors: { attachment: (e as Error).message } }, { status: 422 });
  }

  if (!mailConfigured() || inquiryInbox().length === 0) {
    return Response.json({ ok: true, demo: true });
  }

  try {
    await sendMail({
      to: inquiryInbox(),
      replyTo: d.email,
      subject: `Website Inquiry — ${d.category} — ${d.name}${d.company ? ` (${d.company})` : ""}`,
      html: emailShell(
        d.category,
        rowsHtml([
          ["Name", esc(d.name)],
          ["Company", esc(d.company || "—")],
          ["Email", `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`],
          ["Phone", esc(d.phone || "—")],
          ["Location", esc(d.location || "—")],
          ["Attachment", file ? esc(file.filename) : "None"],
        ]) + `<div style="margin-top:24px;padding:20px;background:#F6F3ED;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(d.message)}</div>`,
      ),
      text: `${d.category}\nFrom: ${d.name} (${d.email})\nCompany: ${d.company}\nPhone: ${d.phone}\nLocation: ${d.location}\n\n${d.message}`,
      attachments: file ? [{ filename: file.filename, content: file.content }] : undefined,
    });
  } catch (e) {
    console.error("inquiry: send failed", e);
    return Response.json({ ok: false, error: "We couldn’t send your message right now. Please call 775.829.4611." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
