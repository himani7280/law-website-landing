import { NextResponse } from "next/server";

// Browsers request /favicon.ico automatically; point them at the real icon.
export function GET(request: Request) {
  return NextResponse.redirect(new URL("/logo-icon.webp", request.url), 308);
}
