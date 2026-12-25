import { NextResponse } from "next/server";
import { getPayloadClient } from "@/services/payload";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, business, message } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
  }

  const payload = await getPayloadClient();
  await payload.create({
    collection: "contact-submissions",
    data: { name, email, business, message },
  });

  return NextResponse.json({ ok: true });
}
