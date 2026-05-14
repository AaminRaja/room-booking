import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(
  req: NextRequest
) {
  const token =
    req.cookies.get("token")?.value;

  const pathname =
    req.nextUrl.pathname;

  let isAuthenticated = false;

  // VERIFY TOKEN
  if (token) {
    try {
      const secret = new TextEncoder().encode(
        process.env.JWT_SECRET!
      );

      await jwtVerify(token, secret);

      isAuthenticated = true;

      console.log("JWT VERIFIED");
    } catch (error) {
      console.log(
        "JWT ERROR:",
        error
      );

      isAuthenticated = false;
    }
  }

  const protectedRoutes = [
    "/bookings"
  ];

  const authRoutes = [
    "/login",
    "/signup"
  ];

  const isProtectedRoute =
    protectedRoutes.some((route) =>
      pathname.startsWith(route)
    );

  const isAuthRoute =
    authRoutes.includes(pathname);

  // NOT LOGGED IN
  if (
    !isAuthenticated &&
    isProtectedRoute
  ) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  // ALREADY LOGGED IN
  if (
    isAuthenticated &&
    isAuthRoute
  ) {
    return NextResponse.redirect(
      new URL("/bookings", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/bookings/:path*",
    "/login",
    "/signup"
  ]
};