import { NextResponse } from "next/server";
import { saveNewsletterSubscriber } from "@/lib/catalog";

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

  const email = String((payload as { email?: unknown })?.email ?? "")
    .trim()
    .toLowerCase();

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  try {
    await saveNewsletterSubscriber(email);
    return NextResponse.json({
      ok: true,
      message: "You're on the list. Welcome to the ascent.",
    });
  } catch (error) {
    console.error("Newsletter signup failed:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't save your details right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
