import { NextRequest, NextResponse } from "next/server";
const isAuthenticated = async (req: NextRequest) => {
  const authCookie = req.cookies.get("AuthToken");
  if (!authCookie || !authCookie.value) return false;

  // Perform a quick validation check with your backend
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/validate-token`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authCookie.value}`
      }
    });
    return response.ok;
  } catch (error) {
    console.error('Token validation failed:', error);
    return false;
  }
};

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/" || pathname === "/demo" || pathname.startsWith("/demo/")) {
    return NextResponse.next();
  }
  // Bypass authentication for images and static resources
  if (req.nextUrl.pathname.startsWith("/images") || req.nextUrl.pathname.match(/\.(png|jpg|jpeg|gif|svg|webp)$/)) {
    return NextResponse.next();
  }
  const authenticated = await isAuthenticated(req);

  if (
    (req.nextUrl.pathname.startsWith("/login-email") ||
      req.nextUrl.pathname.startsWith("/login-password") ||
      req.nextUrl.pathname.startsWith("/sign-up")) &&
    authenticated
  ) {
    console.log("redirecting to dashboard");
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (
    !req.nextUrl.pathname.startsWith("/sign-in") &&
    !req.nextUrl.pathname.startsWith("/login-email") &&
    !req.nextUrl.pathname.startsWith("/sign-up") &&
    !req.nextUrl.pathname.startsWith("/login-password") &&
    !req.nextUrl.pathname.startsWith("/forgot-password") &&
    !req.nextUrl.pathname.startsWith("/reset-password") &&
    !req.nextUrl.pathname.startsWith("/Icon3.svg") &&
    !req.nextUrl.pathname.startsWith("/checkout") &&
    !req.nextUrl.pathname.startsWith("/checkout-new") &&
    !req.nextUrl.pathname.startsWith("/confirm-payment") &&
    !req.nextUrl.pathname.startsWith("/messages") &&
    !req.nextUrl.pathname.startsWith("/testimonials") &&
    !req.nextUrl.pathname.startsWith("/.well-known/apple-developer-merchantid-domain-association") &&
    !authenticated
  ) {
    return NextResponse.redirect(new URL("/login-email", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|favicon|_next/image|onboarding|confirm-account|.*\\.png$).*)",
  ],
};
