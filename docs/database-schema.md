# Database Schema

## users
- id
- email
- role
- plan
- status
- created_at

## profiles
- user_id
- display_name
- alert_preferences
- watchlist

## instruments
- id
- symbol
- public_name
- asset_class
- featured
- active
- min_plan

## signals
- id
- instrument_id
- direction
- setup_type
- status
- entry_zone
- invalidation
- targets
- confidence_score
- grade
- short_note
- full_note
- visibility_tier
- published
- published_at
- created_by

## uploads
- id
- instrument_id
- file_url
- type
- timeframe
- note
- linked_signal_id
- uploaded_at

## news_items
- id
- headline
- summary
- category
- linked_instruments
- visibility_tier
- urgency
- published_at

## lessons
- id
- title
- slug
- summary
- content
- visibility_tier
- published

## performance_records
- id
- signal_id
- result
- result_type
- notes
- closed_at

## subscriptions
- id
- user_id
- provider
- provider_customer_id
- provider_subscription_id
- plan
- status
- renewal_date
