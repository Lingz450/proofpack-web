import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  
  // Delete session cookies
  cookieStore.delete("session");
  cookieStore.delete("userId");

  // Redirect to login page
  return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));
}

export async function POST() {
  const cookieStore = await cookies();
  
  // Delete session cookies
  cookieStore.delete("session");
  cookieStore.delete("userId");

  return NextResponse.json({ success: true });
}

