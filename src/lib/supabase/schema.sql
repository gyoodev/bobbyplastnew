-- Enable pg_crypto extension if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create Admins Table
-- This table will store the user IDs of administrators.
-- It references the auth.users table to link with Supabase Auth.
CREATE TABLE IF NOT EXISTS admins (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;


-- Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en TEXT NOT NULL,
    title_bg TEXT NOT NULL,
    image_id TEXT NOT NULL,
    image_hint TEXT
);
ALTER TABLE products ENABLE ROW LEVEL SECURITY;


-- Create Technologies Table
CREATE TABLE IF NOT EXISTS technologies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE
);
ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;


-- Create Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_id TEXT NOT NULL,
    title_en TEXT NOT NULL,
    title_bg TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_bg TEXT NOT NULL,
    gallery TEXT[], -- Array of image IDs
    hint TEXT
);
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;


-- Create Project Technologies Junction Table
CREATE TABLE IF NOT EXISTS project_technologies (
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE,
    PRIMARY KEY (project_id, technology_id)
);
ALTER TABLE project_technologies ENABLE ROW LEVEL SECURITY;


-- Create Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    quote_en TEXT NOT NULL,
    quote_bg TEXT NOT NULL
);
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;


-- Create Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en TEXT NOT NULL,
    title_bg TEXT NOT NULL,
    content_en TEXT NOT NULL,
    content_bg TEXT NOT NULL,
    preview_en TEXT,
    preview_bg TEXT,
    image_id TEXT NOT NULL,
    image_hint TEXT,
    published_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;


-- Create Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en TEXT NOT NULL,
    title_bg TEXT NOT NULL,
    subtitle_en TEXT,
    subtitle_bg TEXT,
    image_id TEXT NOT NULL,
    image_hint TEXT
);
ALTER TABLE services ENABLE ROW LEVEL SECURITY;


-- Drop existing policies and function to avoid dependency errors
DROP POLICY IF EXISTS "Allow public read access" ON admins;
DROP POLICY IF EXISTS "Allow admin write access" ON admins;
DROP POLICY IF EXISTS "Allow public read access" ON products;
DROP POLICY IF EXISTS "Allow admin write access" ON products;
DROP POLICY IF EXISTS "Allow public read access" ON technologies;
DROP POLICY IF EXISTS "Allow admin write access" ON technologies;
DROP POLICY IF EXISTS "Allow public read access" ON projects;
DROP POLICY IF EXISTS "Allow admin write access" ON projects;
DROP POLICY IF EXISTS "Allow public read access" ON project_technologies;
DROP POLICY IF EXISTS "Allow admin write access" ON project_technologies;
DROP POLICY IF EXISTS "Allow public read access" ON testimonials;
DROP POLICY IF EXISTS "Allow admin write access" ON testimonials;
DROP POLICY IF EXISTS "Allow public read access" ON blog_posts;
DROP POLICY IF EXISTS "Allow admin write access" ON blog_posts;
DROP POLICY IF EXISTS "Allow public read access" ON services;
DROP POLICY IF EXISTS "Allow admin write access" ON services;
DROP FUNCTION IF EXISTS is_admin();


-- is_admin function
-- This function checks if the currently authenticated user is an admin.
-- It returns true if the user's ID is in the 'admins' table.
-- SECURITY DEFINER is used to allow the function to read the 'admins' table
-- with the permissions of the function owner.
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    -- Check if the user is authenticated
    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;
    -- Check if the user's ID is in the admins table
    RETURN EXISTS (
        SELECT 1
        FROM public.admins
        WHERE user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- Policies for 'admins'
CREATE POLICY "Allow public read access" ON admins FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON admins FOR ALL USING (is_admin());

-- Policies for 'products'
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON products FOR ALL USING (is_admin());

-- Policies for 'technologies'
CREATE POLICY "Allow public read access" ON technologies FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON technologies FOR ALL USING (is_admin());

-- Policies for 'projects'
CREATE POLICY "Allow public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON projects FOR ALL USING (is_admin());

-- Policies for 'project_technologies'
CREATE POLICY "Allow public read access" ON project_technologies FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON project_technologies FOR ALL USING (is_admin());

-- Policies for 'testimonials'
CREATE POLICY "Allow public read access" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON testimonials FOR ALL USING (is_admin());

-- Policies for 'blog_posts'
CREATE POLICY "Allow public read access" ON blog_posts FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON blog_posts FOR ALL USING (is_admin());

-- Policies for 'services'
CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
CREATE POLICY "Allow admin write access" ON services FOR ALL USING (is_admin());
