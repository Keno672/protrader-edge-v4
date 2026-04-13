# ProTrader Edge v4 Architecture

## Core split

### Public app
- Home
- Signals
- Markets
- Learn
- Account
- Pricing

### Admin app
- Edge Desk
- Uploads
- Signals
- News
- Performance
- Members

## Main goal
A clear split between the private workflow and the subscriber experience.

## Workflow
Scan upload -> Chart upload -> Tag instrument -> Draft signal -> Set tier visibility -> Publish -> Track result.

## Stack
- Next.js frontend
- Vercel hosting
- Supabase database + auth + storage
- Stripe subscriptions
- TradingView widgets later
