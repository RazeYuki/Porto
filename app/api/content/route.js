import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return NextResponse.json({ projects: [], certificates: [] });
  const type = new URL(request.url).searchParams.get('type');
  const supabase = await createClient();
  const result = {};
  if (!type || type === 'projects') {
    const { data, error } = await supabase.from('projects').select('*').order('sort_order').order('created_at');
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    result.projects = data || [];
  }
  if (!type || type === 'certificates') {
    const { data, error } = await supabase.from('certificates').select('*').order('sort_order').order('created_at');
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    result.certificates = data || [];
  }
  return NextResponse.json(result);
}
