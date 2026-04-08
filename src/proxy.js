import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"

export default async function proxy(req) {
  const token = await getToken({ req , secret: process.env.NEXTAUTH_SECRET })
  const { pathname } = req.nextUrl

  if (pathname === "/") {
    return NextResponse.next()
  }

  if (pathname === "/login" || pathname === "/register") {
    if (token) {
      return NextResponse.redirect(new URL("/", req.url))
    }

    return NextResponse.next()
  }

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
}


export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}