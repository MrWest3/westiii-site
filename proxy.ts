import { NextResponse } from "next/server";

export function proxy() {
  if (process.env.NEXT_PUBLIC_PRIVATE_PREVIEW === "1") {
    return NextResponse.json({ error: "External actions are disabled in this preview." }, { status: 503 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/api/:path*" };
