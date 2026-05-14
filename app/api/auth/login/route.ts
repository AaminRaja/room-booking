import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const body = await req.json();

  const user = await prisma.user.findUnique({
    where: {
      username: body.username
    }
  });

  if (!user) {
    return Response.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const valid = await bcrypt.compare(
    body.password,
    user.password
  );

  if (!valid) {
    return Response.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const token = signToken(user.id);

  const cookieStore = await cookies();

  cookieStore.set("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24
  });

  return Response.json({
    success: true
  });
}