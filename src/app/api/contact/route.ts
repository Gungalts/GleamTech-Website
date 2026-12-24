import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, message } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
  }

  // ponytail: logs only, no email provider wired up yet (pre-launch). Add SMTP/provider when ready to receive leads for real.
  console.log("[contact]", body);

  return NextResponse.json({ ok: true });
}
