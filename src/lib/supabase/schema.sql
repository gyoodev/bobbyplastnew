-- Drop policies and functions if they exist to ensure a clean slate on re-runs.
DROP POLICY IF EXISTS "Allow admin write access" ON public.products;
DROP POLICY IF EXISTS "Allow admin write access" ON public.technologies;
DROP POLICY IF EXISTS "Allow admin write access" ON public.projects;
DROP POLICY IF EXISTS "Allow admin write access" ON public.project_technologies;
DROP POLICY IF EXISTS "Allow admin write access" ON public.testimonials;
DROP POLICY IF EXISTS "Allow admin write access" ON public.blog_posts;
DROP POLICY IF EXISTS "Allow admin write access" ON public.services;
DROP POLICY IF EXISTS "Allow admin read access" ON public.admins;
DROP FUNCTION IF EXISTS public.is_admin();

-- Create admins table if it doesn't exist.
-- This table stores the emails of authorized administrators.
CREATE TABLE IF NOT EXISTS public.admins (
    email TEXT PRIMARY KEY
);

-- How to add a new admin:
-- 1. Go to Supabase SQL Editor.
-- 2. Run the following command with the desired email:
--    INSERT INTO public.admins (email) VALUES ('your-admin-email@example.com');
-- 3. Go to Authentication -> Users and invite a new user with that same email.
-- 4. The user will receive an invitation to set their password.

-- Create a function to check if the currently authenticated user is an admin.
-- It checks if the user's email exists in the `admins` table.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.admins
        WHERE email = auth.email()
    );
$$;


-- RLS Policies for allowing public read access.
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.technologies FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.project_technologies FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.blog_posts FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.services FOR SELECT USING (true);

-- RLS Policies for allowing admin write access (insert, update, delete).
-- These policies use the is_admin() function to check for permissions.
CREATE POLICY "Allow admin write access" ON public.products FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin write access" ON public.technologies FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin write access" ON public.projects FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin write access" ON public.project_technologies FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin write access" ON public.testimonials FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin write access" ON public.blog_posts FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin write access" ON public.services FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

CREATE POLICY "Allow admin read access" ON public.admins FOR SELECT
    USING (is_admin());
