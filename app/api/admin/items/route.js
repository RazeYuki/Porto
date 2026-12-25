import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/supabase/server';

const tableFor = (type) => type === 'certificates' ? 'certificates' : type === 'projects' ? 'projects' : null;

export async function GET(request) {
  const type = new URL(request.url).searchParams.get('type');
  const table = tableFor(type);
  const { supabase, user } = await requireAdmin();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!table) return NextResponse.json({ error: 'Invalid content type' }, { status: 400 });
  const { data, error } = await supabase.from(table).select('*').order('sort_order').order('created_at');
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ items: data || [] });
}

export async function POST(request) {
  const { type, item, id, importLegacy } = await request.json();
  const table = tableFor(type);
  const { supabase, user } = await requireAdmin();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!table || !item) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  const clean = { ...item };
  delete clean.id;
  let query;
  if (id) {
    query = supabase.from(table).update(clean).eq('id', id);
  } else if (type === 'projects' && clean.slug) {
    query = supabase.from(table).upsert(clean, { onConflict: 'slug' });
  } else if (type === 'certificates' && importLegacy && (clean.file_url || clean.image_url)) {
    const uniqueField = clean.file_url ? 'file_url' : 'image_url';
    const { data: existing, error: lookupError } = await supabase.from(table).select('id').eq(uniqueField, clean[uniqueField]).maybeSingle();
    if (lookupError) return NextResponse.json({ error: lookupError.message }, { status: 500 });
    query = existing ? supabase.from(table).update(clean).eq('id', existing.id) : supabase.from(table).insert(clean);
  } else {
    query = supabase.from(table).insert(clean);
  }
  const { data, error } = await query.select().single();
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ item: data });
}

export async function DELETE(request) {
  const { type, id } = await request.json();
  const table = tableFor(type);
  const { supabase, user } = await requireAdmin();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!table || !id) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  const { error } = await supabase.from(table).delete().eq('id', id);
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true });
}
