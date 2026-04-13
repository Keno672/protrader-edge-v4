# ProTrader Edge v4.1 update

This version adds the first proper product split improvements:

- public routes now show only public navigation
- admin routes show only Edge Desk navigation
- `/login` added as the main member/admin entry point
- `/payments` added for fiat and crypto subscription ideas

## Suggested real integrations

### Login
- Supabase Auth
- email/password
- passwordless magic links
- admin role check
- middleware route protection

### Fiat payments
- Stripe subscriptions
- card
- Apple Pay / Google Pay
- annual billing discounts

### Crypto payments
- Coinbase Commerce or equivalent
- BTC / ETH / USDT / USDC / SOL
- manual approval first, automated entitlements later

## Recommended next build

1. Create Supabase project
2. Add auth tables and profiles
3. Protect `/admin` routes
4. Hide premium content by plan
5. Add Stripe checkout
6. Add crypto payment confirmation workflow