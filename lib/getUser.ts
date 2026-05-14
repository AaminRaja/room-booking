import { cookies } from "next/headers";
import { verifyToken } from "./auth";

export async function getUserId() {
    const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  const payload =
    verifyToken(token);

  return payload?.userId || null;
}