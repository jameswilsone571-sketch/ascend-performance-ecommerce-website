import { NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/catalog";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const body = (payload ?? {}) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, message: "Please enter your name." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!subject) {
    return NextResponse.json(
      { ok: false, message: "Please choose a subject." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, message: "Please include a little more detail in your message." },
      { status: 400 }
    );
  }

  try {
    await saveContactMessage({ name, email, subject, message });
    return NextResponse.json({
      ok: true,
      message:
        "Thank you — your message has been received. The team will be in touch as soon as possible.",
    });
  } catch (error) {
    console.error("Contact message failed:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't send your message right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
