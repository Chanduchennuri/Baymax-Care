import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Public paths that don't require auth
const PUBLIC_PATHS = [
  '/login',
  '/signup',
  '/documentation',
  '/api', // allow API routes
  '/_next',
  '/favicon.ico',
  '/robots.txt',
  '/sitemap.xml',
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public paths and all API routes
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p))
  if (isPublic) return NextResponse.next()

  const token = request.cookies.get('auth_token')?.value

  // If no auth cookie, redirect to login
  if (!token) {
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|images|public).*)'],
}


