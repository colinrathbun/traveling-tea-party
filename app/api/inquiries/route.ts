import { NextResponse } from "next/server";
import {
  appendInquiry,
  requireFields,
  type Inquiry,
  type InquiryKind,
} from "@/lib/inquiries";

const kinds: InquiryKind[] = ["party", "hospitality", "contact", "shop"];

const requiredByKind: Record<InquiryKind, string[]> = {
  party: ["name", "email", "guestCount", "city"],
  hospitality: ["name", "email", "property", "role"],
  contact: ["name", "email", "message"],
  shop: ["name", "email"],
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Could not read that request." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Send a valid inquiry." }, { status: 400 });
  }

  const payload = body as {
    kind?: string;
    fields?: Record<string, unknown>;
    items?: unknown;
  };

  if (!payload.kind || !kinds.includes(payload.kind as InquiryKind)) {
    return NextResponse.json({ ok: false, error: "Unknown inquiry type." }, { status: 400 });
  }

  const kind = payload.kind as InquiryKind;
  const rawFields = payload.fields ?? {};
  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(rawFields)) {
    if (typeof value === "string") fields[key] = value.slice(0, 2000);
  }

  const missing = requireFields(fields, requiredByKind[kind]);
  if (missing) {
    return NextResponse.json({ ok: false, error: missing }, { status: 400 });
  }

  const items: Inquiry["items"] = [];
  if (Array.isArray(payload.items)) {
    for (const item of payload.items) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      if (typeof row.slug !== "string" || typeof row.name !== "string") continue;
      items.push({
        slug: row.slug,
        name: row.name,
        size: String(row.size ?? ""),
        quantity: Number(row.quantity) || 1,
        price: Number(row.price) || 0,
      });
    }
  }

  if (kind === "shop" && items.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Your basket is empty." },
      { status: 400 },
    );
  }

  const inquiry: Inquiry = {
    id: crypto.randomUUID(),
    kind,
    createdAt: new Date().toISOString(),
    fields,
    ...(items.length ? { items } : {}),
  };

  await appendInquiry(inquiry);

  return NextResponse.json({ ok: true, id: inquiry.id });
}
