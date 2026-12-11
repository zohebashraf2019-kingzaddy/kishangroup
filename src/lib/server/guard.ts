import "server-only";

/** Lightweight in-memory rate limit per IP (per serverless instance). Pair with Vercel Firewall / Turnstile in production. */
const hits = new Map<string, number[]>();
export function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/** Honeypot + minimum fill time. Returns true when the submission looks automated. */
export function looksLikeBot(form: FormData) {
  if (String(form.get("website") ?? "").length > 0) return true;
  const started = Number(form.get("startedAt") ?? 0);
  if (!started || Date.now() - started < 3000) return true;
  return false;
}

/** Optional Cloudflare Turnstile verification — active only when TURNSTILE_SECRET_KEY is set. */
export async function verifyTurnstile(form: FormData, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const token = String(form.get("cf-turnstile-response") ?? "");
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json()) as { success?: boolean };
  return !!data.success;
}

const MAX_BYTES = 4 * 1024 * 1024; // keeps the whole request under Vercel's 4.5 MB body limit

const signatures: Record<string, { mime: string; check: (b: Uint8Array) => boolean }> = {
  pdf: { mime: "application/pdf", check: (b) => b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46 },
  docx: { mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", check: (b) => b[0] === 0x50 && b[1] === 0x4b },
  doc: { mime: "application/msword", check: (b) => b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0 },
  png: { mime: "image/png", check: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  jpg: { mime: "image/jpeg", check: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  jpeg: { mime: "image/jpeg", check: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
};

export type SafeFile = { filename: string; content: Buffer; mime: string };

/** Validates an uploaded file by extension AND magic bytes. Returns null if no file, throws on invalid. */
export async function readUpload(entry: FormDataEntryValue | null, allowed: string[]): Promise<SafeFile | null> {
  if (!entry || typeof entry === "string" || entry.size === 0) return null;
  if (entry.size > MAX_BYTES) throw new Error("File is larger than 4 MB.");
  const ext = entry.name.split(".").pop()?.toLowerCase() ?? "";
  const sig = signatures[ext];
  if (!allowed.includes(ext) || !sig) throw new Error(`Accepted file types: ${allowed.join(", ").toUpperCase()}.`);
  const buf = Buffer.from(await entry.arrayBuffer());
  if (!sig.check(buf)) throw new Error("The file’s contents don’t match its type.");
  const safeName = entry.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  return { filename: safeName, content: buf, mime: sig.mime };
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
