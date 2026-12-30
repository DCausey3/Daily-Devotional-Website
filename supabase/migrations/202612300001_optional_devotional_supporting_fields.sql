alter table public.devotionals
  alter column scripture_reference drop not null,
  alter column topic drop not null,
  alter column excerpt drop not null;
