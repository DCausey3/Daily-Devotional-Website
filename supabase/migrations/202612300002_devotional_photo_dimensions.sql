alter table public.devotionals
  add column photo_width integer,
  add column photo_height integer,
  add constraint devotionals_photo_dimensions_check
    check (
      (photo_width is null and photo_height is null)
      or (
        photo_width is not null
        and photo_height is not null
        and photo_width between 1 and 12000
        and photo_height between 1 and 12000
      )
    );
