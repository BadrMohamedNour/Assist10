import createIntlMiddleware from "next-intl/middleware"
import { NextRequest, NextResponse } from "next/server"

// Initialize next-intl middleware
const intlMiddleware = createIntlMiddleware({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "never",
})

export default async function middleware(request: NextRequest) {
  // Run the intl middleware first
  const intlResponse = intlMiddleware(request)

  // If intlMiddleware returns a response, we need to continue processing
  if (intlResponse) {
    // But we make sure we apply custom logic before returning it
    return customMiddlewareLogic(request, intlResponse)
  }

  // If no intl response, just run our custom logic normally
  return customMiddlewareLogic(request)
}

// Custom middleware logic
function customMiddlewareLogic(request: NextRequest, intlResponse?: NextResponse) {
  const token = request.cookies.get("AToken")?.value
  const providerToken = request.cookies.get("AProvider")?.value
  const { pathname, origin } = request.nextUrl

  // Redirect users trying to access /profile without AToken
  if (!token && pathname.startsWith("/profile")) {
    return NextResponse.redirect(new URL("/", origin))
  }

  if (token && pathname.startsWith("/login")) {
    return NextResponse.redirect(new URL("/", origin))
  }

  // Redirect users trying to access /providers without AProvider
  if (!providerToken && pathname.startsWith("/providers/")) {
    return NextResponse.redirect(new URL("/providers", origin))
  }

  return intlResponse || NextResponse.next()
}

// Merge the matchers for both middlewares
export const config = {
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*).*)", // For intlMiddleware
    "/profile/:path*", // For profile authentication
    "/providers/:path*", // For provider authentication
    "/login",
  ],
}
