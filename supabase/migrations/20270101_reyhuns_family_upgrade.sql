-- Reyhun's Cuisine: Family sync upgrade (favorites, notes, ratings, meal planner, aisles, settings, storage, realtime)

-- 1. Extend recipes table with family metadata (non-breaking, nullable/defaulted)
ALTER TABLE public.recipes
  ADD COLUMN IF NOT EXISTS is_favorite boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS family_note text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS rating smallint CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5)),
  ADD COLUMN IF NOT EXISTS last_cooked_at timestamptz,
  ADD COLUMN IF NOT EXISTS cook_count integer NOT NULL DEFAULT 0 CHECK (cook_count >= 0);

-- 2. Extend shopping_list_items with supermarket aisle & manual flag
ALTER TABLE public.shopping_list_items
  ADD COLUMN IF NOT EXISTS aisle text NOT NULL DEFAULT 'Sonstiges',
  ADD COLUMN IF NOT EXISTS is_manual boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

-- 3. Meal plan table (synced across family devices, supports breakfast/lunch/dinner & servings per slot)
CREATE TABLE IF NOT EXISTS public.meal_plan_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week text NOT NULL CHECK (day_of_week IN ('Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag')),
  slot text NOT NULL CHECK (slot IN ('breakfast','lunch','dinner')),
  recipe_id uuid NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  servings numeric NOT NULL DEFAULT 4 CHECK (servings > 0),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (day_of_week, slot)
);

ALTER TABLE public.meal_plan_entries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated family access on meal_plan_entries" ON public.meal_plan_entries;
CREATE POLICY "Authenticated family access on meal_plan_entries"
  ON public.meal_plan_entries
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.meal_plan_entries TO authenticated;

-- 4. Shared family app settings (pantry basics, Apple Shortcut name, etc.)
CREATE TABLE IF NOT EXISTS public.app_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated family access on app_settings" ON public.app_settings;
CREATE POLICY "Authenticated family access on app_settings"
  ON public.app_settings
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_settings TO authenticated;

-- 5. Indexes for foreign keys & sorting
CREATE INDEX IF NOT EXISTS idx_recipe_categories_category_id ON public.recipe_categories (category_id);
CREATE INDEX IF NOT EXISTS idx_meal_plan_entries_recipe_id ON public.meal_plan_entries (recipe_id);
CREATE INDEX IF NOT EXISTS idx_recipes_created_at ON public.recipes (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_recipes_is_favorite ON public.recipes (is_favorite) WHERE is_favorite = true;

-- 6. Storage bucket for recipe photos (public read, authenticated write/update/delete)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'recipe-images',
  'recipe-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "Public read recipe images" ON storage.objects;
CREATE POLICY "Public read recipe images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'recipe-images');

DROP POLICY IF EXISTS "Authenticated upload recipe images" ON storage.objects;
CREATE POLICY "Authenticated upload recipe images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'recipe-images');

DROP POLICY IF EXISTS "Authenticated update recipe images" ON storage.objects;
CREATE POLICY "Authenticated update recipe images"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'recipe-images')
  WITH CHECK (bucket_id = 'recipe-images');

DROP POLICY IF EXISTS "Authenticated delete recipe images" ON storage.objects;
CREATE POLICY "Authenticated delete recipe images"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'recipe-images');

-- 7. Realtime publication (idempotent)
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['recipes','categories','recipe_categories','shopping_list_items','meal_plan_entries','app_settings']
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = tbl
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    END IF;
  END LOOP;
END $$;
