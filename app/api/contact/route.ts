import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Aici poți integra ulterior trimiterea către email, CRM sau WhatsApp.
    console.log("Cerere de contact Apus Studio:", body);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Eroare la formularul de contact:", error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

