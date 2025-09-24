import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if the user is already authenticated
  const isAuthenticated = request.cookies.get('offa-auth')?.value === 'authenticated'
  
  // If not authenticated and not on the login page, redirect to login
  if (!isAuthenticated && !request.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  // If authenticated and on login page, redirect to dashboard
  if (isAuthenticated && request.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - *.json (JSON data files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.json).*)',
  ],
}
