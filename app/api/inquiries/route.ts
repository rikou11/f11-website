import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const VALID_SERVICES = new Set([
  "repair",
  "stick_drift",
  "modding",
  "game_install",
]);

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && (digits.length === 9 || digits.length === 10)) {
    return `971${digits.slice(1)}`;
  }
  return digits;
}

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { error: "Booking service is not configured yet." },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const customerName = String(body.customerName ?? "").trim();
  const phone = normalizePhone(String(body.phone ?? ""));
  const device = String(body.device ?? "").trim();
  const serviceType = String(body.serviceType ?? "repair");
  const notes = String(body.notes ?? "").trim().slice(0, 1000);

  if (customerName.length < 2 || customerName.length > 120) {
    return NextResponse.json(
      { error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (phone.length < 7 || phone.length > 16) {
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp phone number." },
      { status: 400 }
    );
  }
  if (device.length < 2 || device.length > 120) {
    return NextResponse.json(
      { error: "Please select or enter your device." },
      { status: 400 }
    );
  }

  const safeService = VALID_SERVICES.has(serviceType) ? serviceType : "repair";

  const supabase = createClient(url, key, {
    auth: { persistSession: false },
  });

  const { data, error } = await supabase.rpc("submit_public_inquiry", {
    p_customer_name: customerName,
    p_phone: phone,
    p_device: device,
    p_service_type: safeService,
    p_notes: notes,
  });

  if (error) {
    return NextResponse.json(
      { error: error.message || "Could not submit your request." },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true, id: data }, { status: 201 });
}
