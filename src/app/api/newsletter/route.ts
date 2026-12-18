import { NextResponse } from "next/server";
import { escapeHtml, isEmail } from "@/lib/validation";
import { addToAudience, mailConfigured, rateLimited, sendMail } from "@/lib/server/mail";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  let body: { email?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: false, message: "Subscription failed." }, { status: 400 });
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!isEmail(email)) return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 422 });
  if (rateLimited(`newsletter:${ip}`, 5)) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Please try again later." }, { status: 429 });
  }
  if (!mailConfigured()) {
    return NextResponse.json({ ok: false, message: "Newsletter sign-up is not available yet. Please try again soon." }, { status: 503 });
  }
  try {
    const added = await addToAudience(email);
    if (!added) {
      await sendMail({
        to: process.env.CONTACT_TO_EMAIL || "info@vroskenergies.com",
        subject: "New newsletter subscriber",
        html: `<p style="font-family:sans-serif">${escapeHtml(email)} subscribed to the Vrosk Energies newsletter on the website.</p>`,
        text: `${email} subscribed to the Vrosk Energies newsletter on the website.`,
      });
    }
  } catch (error) {
    console.error("newsletter: failed", error);
    return NextResponse.json({ ok: false, message: "We couldn’t subscribe you just now. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, message: "You’re subscribed. Thank you for joining us." });
}
