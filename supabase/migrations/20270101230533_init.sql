-- ==============================================================================
-- CONFIDE - SUPABASE SCHEMA
-- ==============================================================================

-- users ----------------------------------------------------------------------
create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique not null,
  avatar_url text,
  bio text not null default '',
  created_at timestamptz not null default now()
);

create index users_username_idx on users (username);

alter table public.users enable row level security;

-- profiles are public (username/avatar/bio show on non-anonymous posts)
create policy "users_select" on users for select to anon, authenticated
  using (true);
-- insert your own profile (id must match your auth user)
create policy "users_insert_own" on users for insert to authenticated
  with check ((select auth.uid()) = id);
-- update your own profile
create policy "users_update_own" on users for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- thoughts ----------------------------------------------------------------------
create table public.thoughts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade, -- owner
  title text not null default '',
  body text not null default '',
  cover_image text, -- optional cover image URL
  mood text, -- optional mood tag
  pinned boolean not null default false, -- pin flag
  anonymous boolean not null default true, -- hide owner name
  comments_enabled boolean not null default false, -- allow comments
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.thoughts enable row level security;

create policy "thoughts_select_own" on thoughts for select to authenticated
  using ((select auth.uid()) = user_id); -- users can only see their own thoughts
create policy "thoughts_select_pinned" on thoughts for select to anon, authenticated
  using (pinned and not archived); -- anyone can see pinned thoughts
create policy "thoughts_insert_own" on thoughts for insert to authenticated
  with check ((select auth.uid()) = user_id); -- users can only insert their own thoughts
create policy "thoughts_update_own" on thoughts for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id); -- users can only update their own thoughts
create policy "thoughts_delete_own" on thoughts for delete to authenticated
  using ((select auth.uid()) = user_id); -- users can only delete their own thoughts

-- comments (parent_id = reply) -------------------------------------------------
create table public.comments (
  id uuid primary key default gen_random_uuid(),
  thought_id uuid not null references public.thoughts (id) on delete cascade,
  parent_id uuid references public.comments (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  body text not null,
  anonymous boolean not null default true,
  created_at timestamptz not null default now()
);

create index comments_thought_idx on comments (thought_id);
create index comments_parent_idx on comments (parent_id);
create index comments_user_idx on comments (user_id);

alter table public.comments enable row level security;

-- select comments of a pinned thought or own thought
create policy "comments_select" on comments for select to anon, authenticated
  using (
    exists (
      select 1 from thoughts
      where thoughts.id = comments.thought_id
        and ((thoughts.pinned and not thoughts.archived)
             or thoughts.user_id = (select auth.uid()))
    )
  );

-- insert comments for authenticated users only
create policy "comments_insert" on comments for insert to authenticated
  with check (
    (user_id is not null or user_id = (select auth.uid()))
    and exists (
      select 1 from thoughts
      where thoughts.id = comments.thought_id
        and thoughts.pinned and thoughts.comments_enabled
    )
  );


-- update your own comments
create policy "comments_update_own" on comments for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
  
-- delete your own comments
create policy "comments_delete_own" on comments for delete to authenticated
  using ((select auth.uid()) = user_id);

-- reactions (heart on a thought or on a comment) ----------------------------------
create table public.reactions (
  id bigint generated always as identity primary key,
  thought_id uuid not null references public.thoughts (id) on delete cascade,
  comment_id uuid references public.comments (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique nulls not distinct (thought_id, comment_id, user_id) -- one reaction per user per thought/comment
);

create index reactions_thought_idx on reactions (thought_id);
create index reactions_comment_idx on reactions (comment_id);
create index reactions_user_idx on reactions (user_id);

alter table public.reactions enable row level security;

-- select all reactions for counting
create policy "reactions_select" on reactions for select to anon, authenticated
  using (true);
  
-- insert your own reactions
create policy "reactions_insert" on reactions for insert to authenticated
  with check ((select auth.uid()) = user_id);
  
-- delete your own reactions
create policy "reactions_delete" on reactions for delete to authenticated
  using ((select auth.uid()) = user_id);

-- notifications ----------------------------------------------------------------
create table public.notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  thought_id uuid references public.thoughts (id) on delete cascade,
  type text not null check (type in ('heart', 'comment', 'reply')),
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index notifications_user_idx on notifications (user_id);

alter table public.notifications enable row level security;

create policy "notifications_select_own" on notifications for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "notifications_update_own" on notifications for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- One `db push` applies all of it. Design calls baked in — flag if different:

-- **Replies** = `comments.parent_id` self-FK, cascade-deletes with the parent comment. One level deep is enough (flat threads render like a normal wall anyway).
-- **Comment reactions** share the `reactions` table — `comment_id` null = heart on the thought. `unique nulls not distinct` stops double-hearts (needs PG15+, which Supabase runs).
-- **Hearts and comments require login**;
-- storage: avatars + thought images (covers/inline) ---------------------------------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true), ('thought-images', 'thought-images', true);

-- anyone can read images
create policy "images_select" on storage.objects for select to anon, authenticated
  using (bucket_id in ('avatars', 'thought-images'));
-- users upload only inside their own uid/ folder
create policy "images_insert_own" on storage.objects for insert to authenticated
  with check (
    bucket_id in ('avatars', 'thought-images')
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "images_update_own" on storage.objects for update to authenticated
  using ((storage.foldername(name))[1] = (select auth.uid())::text)
  with check ((storage.foldername(name))[1] = (select auth.uid())::text);
create policy "images_delete_own" on storage.objects for delete to authenticated
  using ((storage.foldername(name))[1] = (select auth.uid())::text);

-- auto-create a profile row on sign-up (username comes from signup metadata) -----
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.users (id, username)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'username', 'anonymous'));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
