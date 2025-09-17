-- Create Admins Table
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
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
    image_id TEXT,
    image_hint TEXT,
    published_at TIMESTAMPTZ DEFAULT now()
);

-- ======== Helper Functions ========
-- Drop the function if it exists to avoid errors on re-run
DROP FUNCTION IF EXISTS is_admin();

-- Function to check if the current user is an admin
CREATE FUNCTION is_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN FALSE;
  END IF;
  RETURN EXISTS (
    SELECT 1 FROM admins WHERE email = (
      SELECT email FROM auth.users WHERE id = auth.uid()
    )
  );
END;
$$;


-- ======== RLS POLICIES ========

-- Admins Table Policies
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON admins;
CREATE POLICY "Allow public read access" ON admins FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON admins;
CREATE POLICY "Allow admin write access" ON admins FOR ALL USING (is_admin());

-- Products Table Policies
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON products;
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON products;
CREATE POLICY "Allow admin write access" ON products FOR ALL USING (is_admin());

-- Technologies Table Policies
ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON technologies;
CREATE POLICY "Allow public read access" ON technologies FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON technologies;
CREATE POLICY "Allow admin write access" ON technologies FOR ALL USING (is_admin());

-- Projects Table Policies
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON projects;
CREATE POLICY "Allow public read access" ON projects FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON projects;
CREATE POLICY "Allow admin write access" ON projects FOR ALL USING (is_admin());

-- Project Technologies Table Policies
ALTER TABLE project_technologies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON project_technologies;
CREATE POLICY "Allow public read access" ON project_technologies FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON project_technologies;
CREATE POLICY "Allow admin write access" ON project_technologies FOR ALL USING (is_admin());

-- Testimonials Table Policies
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON testimonials;
CREATE POLICY "Allow public read access" ON testimonials FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON testimonials;
CREATE POLICY "Allow admin write access" ON testimonials FOR ALL USING (is_admin());

-- Blog Posts Table Policies
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access" ON blog_posts;
CREATE POLICY "Allow public read access" ON blog_posts FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow admin write access" ON blog_posts;
CREATE POLICY "Allow admin write access" ON blog_posts FOR ALL USING (is_admin());
