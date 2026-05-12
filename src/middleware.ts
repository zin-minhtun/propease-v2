import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const authRoutes = ["/signin", "/signup"];
const protectedPrefixes = ["/", "/api/properties", "/api/units", "/api/contracts", "/api/auth/me"];
const publicFileRegex = /\.(.*)$/;

function isProtectedPath(pathname: string): boolean {
  if (
    pathname.startsWith("/images/") ||
    pathname.startsWith("/videos/") ||
    pathname.startsWith("/public/") ||
    pathname.startsWith("/favicon.ico") ||
    publicFileRegex.test(pathname)
  ) {
    return false;
  }

  return protectedPrefixes.some((prefix) => {
    if (prefix === "/") {
      return !authRoutes.includes(pathname) && !pathname.startsWith("/api/auth/");
    }
    return pathname.startsWith(prefix);
  });
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("propease_token")?.value;

  // Middleware runs in edge runtime; keep token check lightweight here.
  // Full JWT verification and role checks are enforced in API/server code.
  if (authRoutes.includes(pathname) && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  if (!token) {
    if (pathname.startsWith("/api")) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|videos).*)"],
};
