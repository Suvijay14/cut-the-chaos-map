-- Performance: run in Supabase SQL Editor after user_preferences table exists.
-- user_id is already unique (unique constraint implies an index); this ensures an explicit index for RLS/select.
create index if not exists idx_user_preferences_user_id on public.user_preferences(user_id);
