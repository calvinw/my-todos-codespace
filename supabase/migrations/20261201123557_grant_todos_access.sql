-- The table itself only lets signed-in people (the "authenticated" role) use
-- it. Row level security then narrows that down to each person's own rows.
-- Signed-out visitors get no access at all.
grant select, insert, update, delete on public.todos to authenticated;
