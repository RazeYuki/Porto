'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { LogOut, Plus, Trash2, Save, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '@/components/sections/projects';
import { CERTIFICATES } from '@/components/sections/CertificatesSection';

const emptyProject = { title: '', slug: '', category: 'Machine Learning', year: new Date().getFullYear().toString(), link: '', image_url: '', overview: '', stack: '', metric_value: '', metric_label: '' };
const emptyCertificate = { title: '', category: 'Technical & Learning', issuer: '', year: new Date().getFullYear().toString(), image_url: '', file_url: '', description: '', skills: '' };

function toPayload(type, form) {
  const payload = { ...form };
  if (type === 'projects') payload.stack = form.stack.split(',').map((v) => v.trim()).filter(Boolean);
  if (type === 'certificates') payload.skills = form.skills.split(',').map((v) => v.trim()).filter(Boolean);
  return payload;
}

export default function AdminPage() {
  const [supabase] = useState(() => createClient());
  const [session, setSession] = useState(null);
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('hmdkaptr@gmail.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [type, setType] = useState('projects');
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [migrating, setMigrating] = useState(false);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, current) => setSession(current));
    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!session) return;
    fetch(`/api/admin/items?type=${type}`).then((response) => response.json()).then((data) => setItems(data.items || [])).catch(() => setItems([]));
    setEditingId(null);
    setForm(type === 'projects' ? emptyProject : emptyCertificate);
  }, [session, type]);

  async function login(event) {
    event.preventDefault(); setError('');
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) setError('Email atau password salah. Pastikan akun ini sudah dibuat di Supabase Auth.');
  }

  async function save(event) {
    event.preventDefault(); setSaving(true); setError('');
    const response = await fetch('/api/admin/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, id: editingId, item: toPayload(type, form) }) });
    const data = await response.json();
    if (!response.ok) setError(data.error || 'Gagal menyimpan data.');
    else { setItems((current) => editingId ? current.map((item) => item.id === editingId ? data.item : item) : [...current, data.item]); setEditingId(null); setForm(type === 'projects' ? emptyProject : emptyCertificate); }
    setSaving(false);
  }

  function edit(item) {
    setEditingId(item.id);
    setForm({ ...item, stack: (item.stack || []).join(', '), skills: (item.skills || []).join(', ') });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function remove(id) {
    if (!window.confirm('Hapus item ini?')) return;
    const response = await fetch('/api/admin/items', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, id }) });
    if (response.ok) setItems((current) => current.filter((item) => item.id !== id));
  }

  async function migrateLegacyContent() {
    if (!window.confirm('Import semua project dan sertifikat lama ke Supabase? Data yang sama akan diperbarui, bukan diduplikasi.')) return;
    setMigrating(true); setError('');
    const projectItems = PROJECTS.map((project, index) => ({ slug: project.id, title: project.title, category: project.category, year: project.year, link: project.link, image_url: project.image || '', overview: project.overview || '', stack: project.stack || [], metric_value: project.metrics?.[0]?.value || '', metric_label: project.metrics?.[0]?.label || '', sort_order: index }));
    const certificateItems = CERTIFICATES.map((certificate, index) => ({ title: certificate.title, category: certificate.category || (certificate.type === 'pdf' ? 'Organizations' : 'Technical & Learning'), issuer: certificate.issuer || '', year: certificate.year || '', image_url: certificate.image ? `/sertifikasi/${certificate.image}` : '', file_url: certificate.file ? `/sertifikasi/${certificate.file}` : '', description: certificate.description || '', skills: certificate.skills || [], sort_order: index }));
    for (const item of projectItems) {
      const response = await fetch('/api/admin/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'projects', item }) });
      if (!response.ok) { const data = await response.json(); setError(data.error || 'Gagal mengimpor project lama.'); setMigrating(false); return; }
    }
    for (const item of certificateItems) {
      const response = await fetch('/api/admin/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'certificates', item, importLegacy: true }) });
      if (!response.ok) { const data = await response.json(); setError(data.error || 'Gagal mengimpor sertifikat lama.'); setMigrating(false); return; }
    }
    setMigrating(false);
    setError(`Migrasi selesai: ${projectItems.length} project dan ${certificateItems.length} sertifikat masuk ke Supabase.`);
    const refreshed = await fetch(`/api/admin/items?type=${type}`).then((response) => response.json());
    setItems(refreshed.items || []);
  }

  if (!session) return <main className="admin-page grid min-h-screen place-items-center bg-[color:var(--color-bg-primary)] px-5 text-[color:var(--color-text-primary)]"><form onSubmit={login} className="w-full max-w-md rounded-3xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-secondary)] p-8 shadow-2xl"><div className="mb-8 flex items-center gap-3"><ShieldCheck className="text-[color:var(--color-eyebrow)]" /><div><p className="text-xs uppercase tracking-[.2em] text-[color:var(--color-eyebrow)]">Private area</p><h1 className="mt-1 text-2xl font-bold">Portfolio Admin</h1></div></div><label className="text-sm text-[color:var(--color-text-secondary)]">Admin email<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-2 w-full rounded-xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-primary)] p-3 text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-eyebrow)]" /></label><label className="mt-4 block text-sm text-[color:var(--color-text-secondary)]">Password<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-2 w-full rounded-xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-primary)] p-3 text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-eyebrow)]" /></label>{error && <p className="mt-4 text-sm text-rose-500">{error}</p>}<button className="mt-6 w-full rounded-xl bg-[color:var(--color-text-primary)] px-4 py-3 font-semibold text-[color:var(--color-bg-primary)]">Sign in</button><p className="mt-5 text-xs leading-5 text-[color:var(--color-text-secondary)]">Halaman ini hanya dapat digunakan oleh akun admin yang emailnya terdaftar di Supabase Auth.</p></form></main>;

  const fields = type === 'projects' ? [['title', 'Judul project'], ['slug', 'Slug unik'], ['category', 'Kategori'], ['year', 'Tahun'], ['link', 'Link project'], ['image_url', 'URL gambar'], ['metric_value', 'Highlight angka'], ['metric_label', 'Label highlight'], ['stack', 'Tech stack (pisahkan koma)'], ['overview', 'Deskripsi']] : [['title', 'Judul sertifikat'], ['category', 'Kategori: Technical & Learning / Programs / Organizations'], ['issuer', 'Penerbit'], ['year', 'Tahun'], ['image_url', 'URL gambar'], ['file_url', 'URL file PDF'], ['skills', 'Skills (pisahkan koma)'], ['description', 'Deskripsi']];
  return <main className="admin-page min-h-screen bg-[color:var(--color-bg-primary)] px-5 py-8 text-[color:var(--color-text-primary)] sm:px-10"><div className="mx-auto max-w-6xl"><header className="flex flex-wrap items-center justify-between gap-4 border-b border-[color:var(--color-border-primary)] pb-6"><div><p className="text-xs uppercase tracking-[.2em] text-[color:var(--color-eyebrow)]">Private dashboard</p><h1 className="mt-2 text-3xl font-bold">Kelola portfolio</h1><p className="mt-1 text-sm text-[color:var(--color-text-secondary)]">Login sebagai {session.user.email}</p></div><button onClick={() => supabase.auth.signOut()} className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border-primary)] px-4 py-2 text-sm text-[color:var(--color-text-secondary)]"><LogOut size={16} /> Keluar</button></header><div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[color:var(--color-eyebrow)]/30 bg-[color:var(--color-eyebrow)]/10 p-4"><div><p className="font-semibold">Pindahkan data lama ke Supabase</p><p className="mt-1 text-xs text-[color:var(--color-text-secondary)]">Import semua project dan sertifikat bawaan agar selanjutnya bisa dikelola dari panel ini.</p></div><button type="button" onClick={migrateLegacyContent} disabled={migrating} className="rounded-xl bg-[color:var(--color-eyebrow)] px-4 py-2.5 text-sm font-semibold text-[color:var(--color-bg-primary)] disabled:opacity-50">{migrating ? 'Mengimpor...' : 'Import data lama'}</button></div><div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]"><form onSubmit={save} className="rounded-3xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-secondary)] p-5"><div className="flex items-center justify-between"><h2 className="font-semibold">{editingId ? 'Edit item' : 'Tambah item'}</h2>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(type === 'projects' ? emptyProject : emptyCertificate); }} className="text-xs text-[color:var(--color-text-secondary)]">Batal</button>}</div>{fields.map(([key, label]) => <label key={key} className="mt-4 block text-xs text-[color:var(--color-text-secondary)]">{label}{key === 'overview' || key === 'description' ? <textarea value={form[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} rows={4} className="mt-2 w-full resize-y rounded-xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-primary)] p-3 text-sm text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-eyebrow)]" /> : <input value={form[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-2 w-full rounded-xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-primary)] p-3 text-sm text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-eyebrow)]" />}</label>)}{error && <p className="mt-4 text-sm text-rose-500">{error}</p>}<button disabled={saving} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--color-eyebrow)] px-4 py-3 font-semibold text-[color:var(--color-bg-primary)] disabled:opacity-50"><Save size={16} />{saving ? 'Menyimpan...' : 'Simpan'}</button></form><section><div className="mb-5 flex flex-wrap items-center gap-3"><button onClick={() => setType('projects')} className={`rounded-full px-4 py-2 text-sm ${type === 'projects' ? 'bg-[color:var(--color-text-primary)] text-[color:var(--color-bg-primary)]' : 'border border-[color:var(--color-border-primary)] text-[color:var(--color-text-secondary)]'}`}>Projects</button><button onClick={() => setType('certificates')} className={`rounded-full px-4 py-2 text-sm ${type === 'certificates' ? 'bg-[color:var(--color-text-primary)] text-[color:var(--color-bg-primary)]' : 'border border-[color:var(--color-border-primary)] text-[color:var(--color-text-secondary)]'}`}>Certificates</button><span className="text-sm text-[color:var(--color-text-secondary)]">{items.length} item</span></div><div className="space-y-3">{items.map((item) => <article key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-secondary)] p-4"><div className="min-w-0"><h3 className="truncate font-semibold">{item.title}</h3><p className="mt-1 text-xs text-[color:var(--color-text-secondary)]">{item.category || item.issuer} · {item.year}</p></div><div className="flex shrink-0 gap-2"><button onClick={() => edit(item)} className="rounded-lg border border-[color:var(--color-border-primary)] px-3 py-2 text-xs text-[color:var(--color-text-secondary)]">Edit</button><button onClick={() => remove(item.id)} className="rounded-lg border border-rose-400/20 p-2 text-rose-500"><Trash2 size={15} /></button></div></article>)}{!items.length && <div className="rounded-2xl border border-dashed border-[color:var(--color-border-primary)] p-10 text-center text-sm text-[color:var(--color-text-secondary)]"><Plus className="mx-auto mb-3" />Belum ada item dinamis. Tambahkan dari form di kiri.</div>}</div></section></div></div></main>;
}
