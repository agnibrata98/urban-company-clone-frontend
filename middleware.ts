import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // read the refresh token from cookies
  const refreshToken = req.cookies.get("refreshToken")?.value || null;

  // --- PROTECTED ROUTES ---
  const protectedRoutes = ["/user", "/user/", "/user/user-dashboard"];

  const isProtected = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  // User NOT logged in → redirect to login
  if (isProtected && !refreshToken) {
    const loginUrl = new URL("/auth/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  // --- AUTH PAGES ---
  const authPages = ["/auth/login", "/auth/register"];

  const isAuthPage = authPages.includes(pathname);

  // Logged-in user trying to access login/register → redirect to dashboard
  if (isAuthPage && refreshToken) {
    const dashUrl = new URL("/user/user-dashboard", req.url);
    return NextResponse.redirect(dashUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/user/:path*",  // protect user dashboard routes
    "/auth/:path*",  // protect login/register behavior
  ],
};
