# LumenWorks Client Onboarding Portal

**Status: implementation foundation only. Not deployed. Not production-ready.**

A separate React + TypeScript + Vite application for private LumenWorks client onboarding. Intended for an independent Netlify project. The existing `lumenworkstudio` Netlify site must remain untouched.

## Included
- `docs/PRODUCT_SPEC.md`: scope, screens, roles, acceptance criteria.
- `docs/USER_FLOWS.md`: admin/client/team workflows and exceptions.
- `docs/DATABASE.md`: relationships, constraints, permission boundaries.
- `supabase/migrations/0001_foundation.sql`: initial Postgres schema, RLS, private storage bucket.
- `src/`: branded, responsive React app with Supabase sign-in, role check, read-only team/client foundations.
- `netlify.toml`: isolated Netlify build and SPA routing configuration.

## Local setup (do not deploy)
1. Create a **new dedicated** Supabase project; disable public signups and configure allowed redirect URLs.
2. Apply the migration only after reviewing it in a test environment. Invite/seed the first admin securely.
3. Copy `.env.example` to `.env.local` and fill Supabase URL and **publishable/anon** key. Never use a service role key in `VITE_*` variables.
4. Run `npm install` then `npm run dev`. Run `npm run typecheck` and `npm run build` before considering a deployment.
5. Implement the missing backend server functions, invitation lifecycle, storage policies, form schemas, asset pipeline, notifications, scheduling and tests before production use.

## Strict isolation
- Create a new GitHub repo and a **new Netlify project** only after explicit deployment approval.
- Do not connect this repository to the existing `lumenworkstudio` Netlify site.
- Do not reuse existing production environment variables or database credentials.
- No Netlify deployment, account configuration, repository creation or website modifications have been performed as part of this foundation.

## Planned implementation order
1. Secure admin operations: create engagement, confirm payment, invite/revoke client, audit logging.
2. Invitation acceptance and password reset; no public signup.
3. Questionnaire templates, validation, draft persistence, submission state transitions.
4. Private asset upload with scoped object paths, malware review strategy and download permissions.
5. Kickoff scheduling link and verified booking status.
6. Team review and client status dashboards, transactional emails.
7. Cross-tenant authorization, accessibility, mobile, integration and recovery tests.

## Notes
This starter deliberately does not implement unverified integrations or pretend that questionnaire submissions and file uploads are ready. Supabase keys and scheduling provider credentials have not been supplied. No client records are seeded.
