CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, company text, phone text NOT NULL, email text,
  location text NOT NULL, service text NOT NULL, property_type text,
  details text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit" ON public.quote_requests FOR INSERT TO anon, authenticated
WITH CHECK (length(name) BETWEEN 1 AND 120 AND length(phone) BETWEEN 1 AND 40 AND length(details) BETWEEN 1 AND 3000);