# ProTrader Edge v4 Pack

Starter project pack for the next version of **ProTrader Edge**.

## What is included
- Multi-page Next.js app shell
- Public app pages
- Admin app pages
- Architecture docs
- Database schema notes
- Starter Supabase SQL

## Recommended stack
- Next.js
- Vercel
- Supabase
- Stripe

## Suggested next steps
1. Create a new GitHub repository named `protrader-edge-v4`
2. Upload these files
3. Connect the repo to Vercel
4. Create a Supabase project
5. Run `supabase/schema.sql`
6. Replace mock data in `lib/data.ts` with database queries
7. Add auth and role-based route protection


## v4.1 additions

- Public-only sidebar for public routes
- Admin-only sidebar for admin routes
- Starter login page at `/login`
- Starter payments page at `/payments`
- Fiat + crypto payment ideas and flow


## v4.1 fixed

- Fixed `PageHeader` to use a default export
- Fixed `Sidebar` import in `app/layout.tsx`
- Ready for clean redeploy on Vercel
