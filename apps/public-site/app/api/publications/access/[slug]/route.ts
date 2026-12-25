import { NextResponse } from "next/server";

/** Reports are free to read on the Foundation site. The old sign-up stores nothing and sends no email. */
export function POST() {
  return NextResponse.json(
    { error: "Our reports are now free to read, with no sign-up.", url: "https://www.sozorockfoundation.org/publications" },
    { status: 410, headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } },
  );
}
