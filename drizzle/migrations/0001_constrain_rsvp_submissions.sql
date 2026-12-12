DROP POLICY IF EXISTS "Anyone can submit an RSVP" ON public.rsvps;
CREATE POLICY "Anyone can submit an RSVP" ON public.rsvps
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 100
  AND name = btrim(name)
  AND guests BETWEEN 1 AND 20
  AND (
    message IS NULL
    OR (char_length(message) <= 1000 AND message = btrim(message))
  )
);