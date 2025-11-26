"use server";

import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function register(
  _prevState: { ok: boolean; message: string },
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return {
      ok: false,
      message: "All fields are required.",
    };
  }

  if (password.length < 8) {
    return {
      ok: false,
      message: "Password must be at least 8 characters long.",
    };
  }

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        ok: false,
        message: "An account with this email already exists.",
      };
    }

    // Create new user
    // In production, you'd hash the password here
    const user = await prisma.user.create({
      data: {
        email,
        name,
      },
    });

    // Create session
    const sessionId = crypto.randomUUID();
    const cookieStore = await cookies();
    
    cookieStore.set("session", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    });

    cookieStore.set("userId", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    });

    return {
      ok: true,
      message: "Account created successfully!",
    };
  } catch (error) {
    console.error("Registration error:", error);
    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

