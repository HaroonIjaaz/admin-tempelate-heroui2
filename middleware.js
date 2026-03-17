import { NextResponse } from 'next/server';

export function middleware(request) {
  const currentUser = request.cookies.get('userData-kostkord-admin')?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith('/auth');
  const isDashboardPage = pathname.startsWith('/dashboard');

  // Redirect logged-in users away from /auth pages
  if (isAuthPage && currentUser) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Redirect unauthenticated users away from /dashboard pages
  if (isDashboardPage && !currentUser) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/:path*', '/dashboard/:path*', '/auth/:path*'],
};
