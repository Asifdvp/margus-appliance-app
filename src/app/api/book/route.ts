import { NextRequest, NextResponse } from "next/server";
import { sendLeadToTelegram } from "@/shared/lib/telegram";

const MAX_FIELD_LENGTH = 500;

function sanitize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, MAX_FIELD_LENGTH);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields, humans don't
  if (body.hp) {
    return NextResponse.json({ ok: true });
  }

  const name      = sanitize(body.name);
  const phone     = sanitize(body.phone);
  const zip       = sanitize(body.zip);
  const appliance = sanitize(body.appliance);
  const email     = sanitize(body.email);
  const brand     = sanitize(body.brand);
  const issue     = sanitize(body.issue);

  if (!name || !phone || !zip || !appliance) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const lines = [
    "📋 *New Booking — Margus Appliance*",
    "",
    `👤 *Name:* ${name}`,
    `📞 *Phone:* ${phone}`,
    `📍 *ZIP:* ${zip}`,
    `🔧 *Appliance:* ${appliance}`,
    email    ? `📧 *Email:* ${email}`       : null,
    brand    ? `🏷 *Brand:* ${brand}`       : null,
    issue    ? `📝 *Problem:* ${issue}`     : null,
  ]
    .filter(Boolean)
    .join("\n");

  if (!(await sendLeadToTelegram(lines, `booking: ${name} ${phone}`))) {
    // The booking is in the server log either way; the form shows the phone
    // number so the customer has a working way to reach us.
    return NextResponse.json({ error: "Telegram error" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
