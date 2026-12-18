import { NextResponse } from "next/server";
import { escapeHtml, validateContact } from "@/lib/validation";
import { mailConfigured, rateLimited, sendMail, verifyTurnstile } from "@/lib/server/mail";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Spam protection: honeypot field, minimum completion time, rate limit and (if configured) Turnstile.
  const startedAt = Number(body.startedAt);
  if (body.website || (Number.isFinite(startedAt) && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ ok: false, message: "Your message could not be sent. Please try again." }, { status: 400 });
  }
  if (rateLimited(`contact:${ip ?? "unknown"}`)) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Please wait a few minutes and try again." }, { status: 429 });
  }
  if (!(await verifyTurnstile(body.turnstileToken as string | undefined, ip))) {
    return NextResponse.json({ ok: false, message: "We could not verify that you are human. Please try again." }, { status: 400 });
  }

  const { data, errors } = validateContact(body);
  if (!data) return NextResponse.json({ ok: false, errors, message: "Please correct the highlighted fields." }, { status: 422 });

  if (!mailConfigured()) {
    // Never pretend a message was delivered.
    return NextResponse.json(
      { ok: false, message: "Online enquiries are temporarily unavailable. Please email info@vroskenergies.com." },
      { status: 503 },
    );
  }

  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Company", data.company || "—"],
    ["Enquiry type", data.enquiryType],
  ];
  const html = `<h2 style="font-family:sans-serif">New website enquiry</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${data.message}`;

  try {
    await sendMail({
      to: process.env.CONTACT_TO_EMAIL || "info@vroskenergies.com",
      subject: `Website enquiry: ${data.enquiryType} — ${data.fullName}`,
      html,
      text,
      replyTo: data.email,
    });
  } catch (error) {
    console.error("contact: delivery failed", error);
    return NextResponse.json(
      { ok: false, message: "Something went wrong sending your message. Please try again or email info@vroskenergies.com." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: "Thank you. Your message has been sent and our team will be in touch shortly." });
}
