ALTER TABLE public.recipes
  ADD COLUMN IF NOT EXISTS image_position text NOT NULL DEFAULT '50% 50%';
