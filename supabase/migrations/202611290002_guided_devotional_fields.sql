alter table public.devotionals
  add column bible_translation text,
  add column before_read text,
  add column take_with_you text,
  add column reflection_question text,
  add column passage_url text;
