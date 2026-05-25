import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl;

  // Get hostname of request (e.g. demo.mailwave.app, demo.localhost:3000)
  const hostname = request.headers
    .get('host')!
    .replace('.localhost:3000', `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'mailwave.app'}`);

  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'mailwave.app';

  // Find the subdomain (e.g. demo)
  const currentHost =
    process.env.NODE_ENV === 'production' && process.env.VERCEL === '1'
      ? hostname.replace(`.${rootDomain}`, '')
      : hostname.replace(`.localhost:3000`, '');

  // Protect super admin dashboard
  if (currentHost === 'admin') {
    if (url.pathname === '/') {
      return NextResponse.rewrite(new URL(`/admin`, request.url));
    }
    if (!url.pathname.startsWith('/admin') && !url.pathname.startsWith('/login') && !url.pathname.startsWith('/register')) {
      return NextResponse.rewrite(new URL(`/admin${url.pathname}`, request.url));
    }
    return NextResponse.next();
  }

  // Handle tenant subdomains
  if (
    currentHost !== rootDomain &&
    currentHost !== 'localhost:3000' &&
    currentHost !== 'localhost'
  ) {
    // If it's the root of the subdomain, rewrite to /dashboard
    if (url.pathname === '/') {
      return NextResponse.rewrite(new URL(`/dashboard`, request.url));
    }
    
    // Otherwise, rewrite to /dashboard/path
    // But avoid double prefixing if it already starts with /dashboard
    if (!url.pathname.startsWith('/dashboard') && !url.pathname.startsWith('/login') && !url.pathname.startsWith('/register')) {
      return NextResponse.rewrite(new URL(`/dashboard${url.pathname}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
