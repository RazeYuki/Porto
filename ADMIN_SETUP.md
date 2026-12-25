# Admin portfolio setup

1. Create a Supabase project and enable Email/Password under Authentication.
2. Create the admin user with email `hmdkaptr@gmail.com` and a strong password.
3. Open Supabase SQL Editor and run [`supabase/schema.sql`](./supabase/schema.sql).
4. Add these environment variables in `.env.local` and in Vercel Project Settings:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
ADMIN_EMAIL=hmdkaptr@gmail.com
```

5. Open `/admin` on the website. You can add and edit projects and certificates without touching code.

For images, use a public URL. The simplest long-term option is a public Supabase Storage bucket named `portfolio-assets`; upload an image there and paste its public URL into the form.

Security notes:
- The admin page is protected by Supabase Auth and HTTP-only session cookies.
- The API checks the authenticated email on the server.
- Supabase Row Level Security only permits `hmdkaptr@gmail.com` to insert, update, or delete records.
