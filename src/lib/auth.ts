import { cookies } from "next/headers";
import { prisma } from "./prisma";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    const session = cookieStore.get("session")?.value;

    if (!userId || !session) {
      return null;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      // Stale cookies from a previous database session (e.g. after switching to Neon).
      cookieStore.delete("session");
      cookieStore.delete("userId");
      return null;
    }

    return user;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}

export async function requireAuth() {
  const user = await getCurrentUser();
  
  if (!user) {
    return null;
  }

  return user;
}

