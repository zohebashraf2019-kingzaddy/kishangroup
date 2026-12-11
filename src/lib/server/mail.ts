import "server-only";
import { Resend } from "resend";

export type MailAttachment = { filename: string; content: Buffer };

/**
 * Environment:
 *   RESEND_API_KEY   — Resend API key (if missing, forms run in DEMO MODE and nothing is emailed)
 *   MAIL_FROM        — verified sender, e.g. "The Kishan Group <noreply@thekishangroup.com>"
 *   CAREERS_EMAIL    — inbox that receives job applications (comma-separate for several)
 *   INQUIRY_EMAIL    — inbox that receives partnership / contact inquiries
 */
export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);

const list = (v?: string) => (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);

export const careersInbox = () => list(process.env.CAREERS_EMAIL || process.env.INQUIRY_EMAIL);
export const inquiryInbox = () => list(process.env.INQUIRY_EMAIL || process.env.CAREERS_EMAIL);

export async function sendMail(opts: { to: string[]; subject: string; html: string; text: string; replyTo?: string; attachments?: MailAttachment[] }) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: process.env.MAIL_FROM!,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
    replyTo: opts.replyTo,
    attachments: opts.attachments?.map((a) => ({ filename: a.filename, content: a.content })),
  });
  if (error) throw new Error(error.message);
}

export function emailShell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#F6F3ED;font-family:Helvetica,Arial,sans-serif;color:#252525">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F6F3ED;padding:32px 0"><tr><td align="center">
  <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
    <tr><td style="background:#0B1420;padding:28px 36px">
      <div style="font-family:Georgia,serif;font-size:22px;letter-spacing:3px;color:#F6F3ED;text-transform:uppercase">Kishan Group</div>
      <div style="font-size:10px;letter-spacing:4px;color:#C5A572;text-transform:uppercase;margin-top:6px">A Lodging Company</div>
    </td></tr>
    <tr><td style="padding:36px">
      <h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;color:#0B1420;margin:0 0 20px">${title}</h1>
      ${body}
    </td></tr>
    <tr><td style="padding:20px 36px;border-top:1px solid #EDE7DC;font-size:11px;color:#8a93a0">The Kishan Group · 5851 S. Virginia St. · Reno, NV 89502 · 775.829.4611</td></tr>
  </table></td></tr></table></body></html>`;
}

export function rowsHtml(rows: [string, string][]) {
  return `<table cellpadding="0" cellspacing="0" style="width:100%;font-size:14px">${rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#8a93a0;font-size:11px;letter-spacing:1px;text-transform:uppercase;vertical-align:top;width:160px">${k}</td><td style="padding:8px 0;color:#252525;border-bottom:1px solid #F6F3ED">${v}</td></tr>`,
    )
    .join("")}</table>`;
}
