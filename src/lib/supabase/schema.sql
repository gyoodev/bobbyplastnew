-- Drop policies in reverse order of dependency
DROP POLICY IF EXISTS "Allow admin write access" ON blog_posts;
DROP POLICY IF EXISTS "Allow admin write access" ON testimonials;
DROP POLICY IF EXISTS "Allow admin write access" ON project_technologies;
DROP POLICY IF EXISTS "Allow admin write access" ON projects;
DROP POLICY IF EXISTS "Allow admin write access" ON technologies;
DROP POLICY IF EXISTS "Allow admin write access" ON products;
DROP POLICY IF EXISTS "Allow admin write access" ON services;
DROP POLICY IF EXISTS "Allow admin write access" ON admins;

-- Drop function
DROP FUNCTION IF EXISTS is_admin();

-- Create Admins Table
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Create Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en TEXT NOT NULL,
    title_bg TEXT NOT NULL,
    subtitle_en TEXT,
    subtitle_bg TEXT,
    image_id TEXT,
    image_hint TEXT
);


-- Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en TEXT NOT NULL,
    title_bg TEXT NOT NULL,
    image_id TEXT NOT NULL,
    image_hint TEXT
);


-- Create Technologies Table
CREATE TABLE IF NOT EXISTS technologies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE
);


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


-- Create Project Technologies Junction Table
CREATE TABLE IF NOT EXISTS project_technologies (
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE,
    PRIMARY KEY (project_id, technology_id)
);


-- Create Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    quote_en TEXT NOT NULL,
    quote_bg TEXT NOT NULL
);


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

-- is_admin helper function
create or replace function is_admin()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1
    from admins
    where user_id = auth.uid()
  );
$$;

-- Enable RLS for all tables
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policies for public read access
CREATE POLICY "Allow public read access" ON admins FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON technologies FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON project_technologies FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON blog_posts FOR SELECT USING (true);

-- Policies for admin write access
CREATE POLICY "Allow admin write access" ON admins FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON services FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON products FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON technologies FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON projects FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON project_technologies FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON testimonials FOR ALL USING (is_admin());
CREATE POLICY "Allow admin write access" ON blog_posts FOR ALL USING (is_admin());
