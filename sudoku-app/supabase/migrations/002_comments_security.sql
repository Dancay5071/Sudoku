-- Server-side validation & Row Level Security for `comments`
-- Run this script in your Supabase Project -> SQL Editor.

CREATE TABLE IF NOT EXISTS public.comments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.comments
  DROP CONSTRAINT IF EXISTS chk_comments_author,
  DROP CONSTRAINT IF EXISTS chk_comments_message;

ALTER TABLE public.comments
  ADD CONSTRAINT chk_comments_author
    CHECK (
      char_length(btrim(author)) BETWEEN 1 AND 20
      AND author !~ '[<>[:cntrl:]]'
    ),
  ADD CONSTRAINT chk_comments_message
    CHECK (
      char_length(btrim(message)) BETWEEN 3 AND 240
      AND message !~ '[<>[:cntrl:]]'
    );

ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read of comments" ON public.comments;
CREATE POLICY "Allow public read of comments"
  ON public.comments
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Allow validated public insert to comments" ON public.comments;
CREATE POLICY "Allow validated public insert to comments"
  ON public.comments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(author)) BETWEEN 1 AND 20
    AND char_length(btrim(message)) BETWEEN 3 AND 240
  );

CREATE INDEX IF NOT EXISTS idx_comments_created_at
  ON public.comments (created_at DESC);
