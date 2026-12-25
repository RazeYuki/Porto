import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { ADMIN_EMAIL, SUPABASE_ANON_KEY, SUPABASE_URL } from './lib/supabase/config';

export async function middleware(request) {
  // The page itself must remain reachable so it can render the login form;
  // only admin API mutations are blocked at the edge.
  const isProtected = request.nextUrl.pathname.startsWith('/api/admin');
  if (!isProtected) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const allowed = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
  if (!allowed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return response;
}

export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };
