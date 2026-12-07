-- ============================================================
-- STEP-05 — Database Implementation — HisabX
-- Project: doinik_amar_hisabx
-- RLS নিয়ম: প্রতিটি Query-তে user_id = auth.uid()
-- ডাবল হবে না: IF NOT EXISTS + duplicate_object ধরা আছে
-- ============================================================

-- ---------- ১. টেবিল তৈরি ----------
CREATE TABLE IF NOT EXISTS public.accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  preset text DEFAULT 'nagad',
  group_name text DEFAULT 'cash',
  opening numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.persons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  mobile text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, name, mobile)
);
CREATE TABLE IF NOT EXISTS public.transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL,
  account_id uuid REFERENCES public.accounts(id),
  to_account_id uuid REFERENCES public.accounts(id),
  person_id uuid REFERENCES public.persons(id),
  person_name text,
  person_mobile text,
  amount numeric NOT NULL CHECK (amount > 0),
  note text,
  tx_date date NOT NULL,
  tx_time text,
  fp_hash_1 text,
  fp_hash_2 text,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  action text NOT NULL,
  detail jsonb,
  created_at timestamptz DEFAULT now()
);

-- ---------- ২. পুরানো টেবিলে user_id না থাকলে যোগ হবে ----------
ALTER TABLE public.accounts ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.persons ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.audit_logs ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;

-- ---------- ৩. RLS চালু ----------
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.persons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- ---------- ৪. Policy (ডাবল হলে Error আসবে না) ----------
DO $$ BEGIN
  BEGIN CREATE POLICY "own_accounts" ON public.accounts FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid()); EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN CREATE POLICY "own_persons" ON public.persons FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid()); EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN CREATE POLICY "own_transactions" ON public.transactions FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid()); EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN CREATE POLICY "own_audit" ON public.audit_logs FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid()); EXCEPTION WHEN duplicate_object THEN NULL; END;
END $$;

-- ---------- ৫. Verify ----------
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('accounts','persons','transactions','audit_logs');
SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('accounts','persons','transactions','audit_logs');
