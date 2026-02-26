-- Run this in Supabase Dashboard: SQL Editor → New query → paste → Run

-- User preferences (onboarding questionnaire answers)
create table if not exists user_preferences (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  company_type text,
  event_types text[] default '{}',
  team_size text,
  events_per_year text,
  simultaneous_events text,
  event_size text,
  budget_range text,
  biggest_challenge text,
  current_tools text[] default '{}',
  current_software text,
  urgency text,
  next_event_date text,
  primary_goal text,
  team_invites jsonb default '[]',
  created_at timestamptz default timezone('utc', now()),
  updated_at timestamptz default timezone('utc', now())
);

alter table user_preferences enable row level security;

drop policy if exists "Users can read own preferences" on user_preferences;
create policy "Users can read own preferences"
  on user_preferences for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own preferences" on user_preferences;
create policy "Users can insert own preferences"
  on user_preferences for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own preferences" on user_preferences;
create policy "Users can update own preferences"
  on user_preferences for update
  using (auth.uid() = user_id);

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_user_preferences_updated_at on user_preferences;
create trigger update_user_preferences_updated_at
  before update on user_preferences
  for each row execute function update_updated_at_column();
