import "server-only";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { Application } from "../application-schema";

const NAVY = rgb(11 / 255, 20 / 255, 32 / 255);
const GOLD = rgb(197 / 255, 165 / 255, 114 / 255);
const INK = rgb(37 / 255, 37 / 255, 37 / 255);
const MUTED = rgb(0.45, 0.48, 0.52);
const LINE = rgb(0.88, 0.86, 0.82);

const W = 612;
const H = 792;
const M = 48;

/** Standard PDF fonts only support WinAnsi — strip anything else so user input can't crash generation. */
const clean = (s: string) =>
  (s ?? "")
    .normalize("NFC")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E\n -ÿ]/g, "");

class Writer {
  page!: PDFPage;
  y = 0;
  pageNo = 0;
  constructor(
    private doc: PDFDocument,
    private regular: PDFFont,
    private bold: PDFFont,
    private serif: PDFFont,
    private applicant: string,
  ) {}

  newPage() {
    this.page = this.doc.addPage([W, H]);
    this.pageNo++;
    this.page.drawRectangle({ x: 0, y: H - 64, width: W, height: 64, color: NAVY });
    this.page.drawText("KISHAN GROUP", { x: M, y: H - 36, size: 15, font: this.serif, color: rgb(0.96, 0.95, 0.93) });
    this.page.drawText("A LODGING COMPANY", { x: M, y: H - 50, size: 6.5, font: this.bold, color: GOLD });
    this.page.drawText("EMPLOYMENT / JOB APPLICATION", { x: W - M - this.bold.widthOfTextAtSize("EMPLOYMENT / JOB APPLICATION", 8), y: H - 40, size: 8, font: this.bold, color: GOLD });
    this.page.drawText(`${clean(this.applicant)}  ·  Page ${this.pageNo}`, { x: M, y: 28, size: 7.5, font: this.regular, color: MUTED });
    this.page.drawText("Submitted online via thekishangroup.com", { x: W - M - this.regular.widthOfTextAtSize("Submitted online via thekishangroup.com", 7.5), y: 28, size: 7.5, font: this.regular, color: MUTED });
    this.y = H - 96;
  }

  ensure(h: number) {
    if (this.y - h < 56) this.newPage();
  }

  section(title: string) {
    this.ensure(48);
    this.y -= 10;
    this.page.drawText(title.toUpperCase(), { x: M, y: this.y, size: 9, font: this.bold, color: NAVY });
    this.page.drawLine({ start: { x: M, y: this.y - 6 }, end: { x: W - M, y: this.y - 6 }, thickness: 0.8, color: GOLD });
    this.y -= 22;
  }

  sub(title: string) {
    this.ensure(30);
    this.page.drawText(clean(title), { x: M, y: this.y, size: 8.5, font: this.bold, color: GOLD });
    this.y -= 14;
  }

  wrap(text: string, font: PDFFont, size: number, width: number) {
    const out: string[] = [];
    for (const para of clean(text || "—").split("\n")) {
      let line = "";
      for (const word of para.split(/\s+/)) {
        const test = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(test, size) > width && line) {
          out.push(line);
          line = word;
        } else line = test;
      }
      out.push(line);
    }
    return out;
  }

  /** Grid of label/value fields. cols = number of columns. */
  fields(items: [string, string][], cols = 2) {
    const gap = 16;
    const colW = (W - 2 * M - gap * (cols - 1)) / cols;
    for (let i = 0; i < items.length; i += cols) {
      const row = items.slice(i, i + cols);
      const wrapped = row.map(([, v]) => this.wrap(v, this.regular, 9.5, colW));
      const h = 12 + Math.max(...wrapped.map((w) => w.length)) * 12 + 8;
      this.ensure(h);
      row.forEach(([label], c) => {
        const x = M + c * (colW + gap);
        this.page.drawText(clean(label).toUpperCase(), { x, y: this.y, size: 6.5, font: this.bold, color: MUTED });
        wrapped[c].forEach((ln, li) => this.page.drawText(ln, { x, y: this.y - 12 - li * 12, size: 9.5, font: this.regular, color: INK }));
        this.page.drawLine({ start: { x, y: this.y - h + 10 }, end: { x: x + colW, y: this.y - h + 10 }, thickness: 0.5, color: LINE });
      });
      this.y -= h;
    }
  }

  paragraph(text: string, size = 8.5, color = INK) {
    const lines = this.wrap(text, this.regular, size, W - 2 * M);
    this.ensure(lines.length * (size + 3) + 6);
    lines.forEach((ln) => {
      this.page.drawText(ln, { x: M, y: this.y, size, font: this.regular, color });
      this.y -= size + 3;
    });
    this.y -= 6;
  }
}

const v = (s?: string) => s || "—";
const pay = (amt?: string, type?: string) => (amt ? `$${amt.replace(/^\$/, "")}${type ? ` / ${type}` : ""}` : "—");

export async function buildApplicationPdf(a: Application, submittedAt: Date, resumeName?: string) {
  const doc = await PDFDocument.create();
  const name = [a.firstName, a.middleName, a.lastName].filter(Boolean).join(" ");
  doc.setTitle(`Employment Application - ${name}`);
  doc.setAuthor(name);
  doc.setSubject(`Application for ${a.position}`);
  doc.setCreator("The Kishan Group website");

  const w = new Writer(
    doc,
    await doc.embedFont(StandardFonts.Helvetica),
    await doc.embedFont(StandardFonts.HelveticaBold),
    await doc.embedFont(StandardFonts.TimesRoman),
    name,
  );
  w.newPage();

  w.section("Personal Information");
  w.fields([
    ["Full name (first, middle, last)", name],
    ["Date", submittedAt.toLocaleDateString("en-US", { timeZone: "America/Los_Angeles" })],
    ["Street address / Apt", [a.street, a.apt].filter(Boolean).join(", ")],
    ["City / State / ZIP", `${a.city}, ${a.state} ${a.zip}`],
    ["E-mail", a.email],
    ["Phone", a.phone],
    ["Date available", v(a.dateAvailable)],
    ["Desired pay", pay(a.desiredPay, a.desiredPayType)],
    ["Position applied for", a.position],
    ["Preferred location", v(a.location)],
    ["Employment desired", a.employmentType],
    ["Résumé attached", resumeName ? resumeName : "No"],
  ]);

  w.section("Employment Eligibility");
  w.fields(
    [
      ["Legally eligible to work in the U.S.?", a.eligible],
      ["Ever worked for this employer?", a.workedBefore + (a.workedBefore === "Yes" && a.workedBeforeDates ? ` — ${a.workedBeforeDates}` : "")],
      ["Ever convicted of a felony?", a.felony],
      ["If yes, explanation", a.felony === "Yes" ? v(a.felonyExplain) : "—"],
    ],
    2,
  );

  w.section("Education");
  const edu: [string, Application["highSchool"], string][] = [
    ["High School", a.highSchool, "Diploma"],
    ["College", a.college, "Degree"],
    ["Other", a.other1, "Degree / Certification"],
    ["Other", a.other2, "Degree / Certification"],
  ];
  for (const [label, e, cred] of edu) {
    if (label === "Other" && !e.school) continue;
    w.sub(label);
    w.fields(
      [
        ["School", v(e.school)],
        ["City / State", v(e.cityState)],
        ["From", v(e.from)],
        ["To", v(e.to)],
        ...(label === "Other" ? [] : ([["Graduate?", v(e.graduated)]] as [string, string][])),
        [cred, v(e.credential)],
      ],
      label === "Other" ? 4 : 3,
    );
  }

  w.section("Previous Employment");
  const jobs = a.employers.filter((e) => e.employer);
  if (!jobs.length) w.paragraph("No previous employment listed.", 9, MUTED);
  jobs.forEach((e, i) => {
    w.sub(`Employer ${i + 1}: ${e.employer}`);
    w.fields([
      ["E-mail", v(e.email)],
      ["Phone", v(e.phone)],
      ["Address", v([e.street, e.cityStateZip].filter(Boolean).join(", "))],
      ["Job title", v(e.title)],
      ["Starting pay", pay(e.startPay, e.startPayType)],
      ["Ending pay", pay(e.endPay, e.endPayType)],
      ["From", v(e.from)],
      ["To", v(e.to)],
    ]);
    w.fields([["Responsibilities", v(e.responsibilities)]], 1);
    w.fields([["Reason for leaving", v(e.reason)]], 1);
  });

  w.section("References (Professional Only)");
  const refs = a.references.filter((r) => r.name);
  if (!refs.length) w.paragraph("No references listed.", 9, MUTED);
  refs.forEach((r, i) => {
    w.sub(`Reference ${i + 1}`);
    w.fields(
      [
        ["Full name", r.name],
        ["Relationship", v(r.relationship)],
        ["Company", v(r.company)],
        ["Title", v(r.title)],
        ["E-mail", v(r.email)],
        ["Phone", v(r.phone)],
      ],
      3,
    );
  });

  w.section("Military Service");
  w.fields(
    a.veteran === "Yes"
      ? [
          ["Veteran?", "Yes"],
          ["Branch", v(a.branch)],
          ["Rank at discharge", v(a.rank)],
          ["From", v(a.serviceFrom)],
          ["To", v(a.serviceTo)],
          ["Type of discharge", v(a.discharge)],
          ["If not honorable, explanation", v(a.dischargeExplain)],
        ]
      : [["Veteran?", "No"]],
    a.veteran === "Yes" ? 3 : 1,
  );

  w.section("Background Check Consent");
  w.fields([["If asked, willing to consent to a background check?", a.backgroundConsent]], 1);

  w.section("Disclaimer & Signature");
  w.paragraph(
    "Applicant understands that this is an Equal Opportunity Employer and committed to excellence through diversity. I, the Applicant, certify that my answers are true and honest to the best of my knowledge. If this application leads to my eventual employment, I understand that any false or misleading information in my application or interview may result in my employment being terminated.",
  );
  w.fields([
    ["Electronic signature (typed)", `/s/ ${a.signature}`],
    ["Date & time signed", submittedAt.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }) + " PT"],
    ["Print name", name],
    ["Certification", "Applicant checked the certification box"],
  ]);
  w.paragraph("Social Security Number is intentionally not collected online. Collect during onboarding.", 7.5, MUTED);

  return Buffer.from(await doc.save());
}
