# Hybrid Deployment Setup Guide (GitHub Actions + Optional Supabase)

## 1. GitHub Pages Setup (Required for Automated Build)
1. Push your repository to `mrbanarasi/Media4Masscomm` (`main` branch).
2. Open **GitHub Repository → Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. On every push to `main` (or dispatch from Supabase), `.github/workflows/deploy-pages.yml` automatically runs:
   - `node scripts/build-blogs.mjs` (generates all static `asset/blog/<slug>/index.html`, `blog-data.js`, `sitemap.xml`, `robots.txt`)
   - `node scripts/validate-build.mjs` (validates SEO, JSON-LD, links & zero leaked secrets)
   - Deploys the pure static `_site` output to GitHub Pages.

## 2. Optional Supabase Setup (Real Auth, Postgres Drafts, Image Storage & Zero-Secret Trigger)
1. Create a free Supabase project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, paste and run `supabase/schema.sql` (creates `blog_admins`, `blog_posts`, `blog_redirects`, allowlisted admin RLS policies, and `blog-images` bucket).
3. Add your authorized admin editor email to `public.blog_admins`:
   ```sql
   insert into public.blog_admins (email) values ('your-admin-email@domain.com') on conflict do nothing;
   ```
4. In **Authentication → Users**, create that same admin editor account (email + password) and disable public signups in **Authentication → Providers → Email**.
4. In **GitHub Repository → Settings → Secrets and variables → Actions**, add:
   - `SUPABASE_URL` = your Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = your Service Role Key (server/CI secret only — never paste in frontend JS!)
5. Deploy the Edge Function (`supabase functions deploy trigger-publish`) and set its server secrets:
   - `GITHUB_PUBLISH_PAT` = Fine-grained GitHub PAT (`Contents: Read & Write` on `mrbanarasi/Media4Masscomm`)
   - `GITHUB_REPO` = `mrbanarasi/Media4Masscomm`
6. Open the hidden CRM & Blog panel directly at `asset/crm.html` (or `asset/workbench.html`, neither linked in public navigation) → expand **Optional Supabase Backend** → paste your **Supabase URL** and **public Anon Key** (safe for browser JS when RLS is enabled) → sign in with your Supabase admin email & password!
7. To enable **cross-device Live Support Chat & CRM Lead Sync** for all website visitors on GitHub Pages, copy your **Supabase Project URL** and **public Anon Key** into `M4M_CONFIG.supabasePublic` inside `asset/js/script.js`.

