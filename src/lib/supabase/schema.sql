-- Drop tables in reverse order of creation to avoid foreign key constraints errors
DROP TABLE IF EXISTS project_technologies;
DROP TABLE IF EXISTS technologies;
DROP TABLE IF EXISTS blog_posts;
DROP TABLE IF EXISTS testimonials;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS admins;


-- Admins Table
CREATE TABLE admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bg TEXT NOT NULL,
  image_id TEXT NOT NULL,
  image_hint TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects Table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_bg TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_bg TEXT NOT NULL,
  gallery_image_ids TEXT[] NOT NULL,
  image_hint TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials Table
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT,
  quote_en TEXT NOT NULL,
  quote_bg TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Blog Posts Table
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_id TEXT NOT NULL,
  image_hint TEXT,
  post_date DATE NOT NULL,
  preview_en TEXT NOT NULL,
  preview_bg TEXT NOT NULL,
  translated_title_en TEXT NOT NULL,
  translated_title_bg TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Technologies Table
CREATE TABLE technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE
);

-- Project Technologies Junction Table
CREATE TABLE project_technologies (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, technology_id)
);


-- Enable RLS for all tables
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_technologies ENABLE ROW LEVEL SECURITY;

-- Policies for public read access
CREATE POLICY "Public read access for products" ON products FOR SELECT USING (true);
CREATE POLICY "Public read access for projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access for testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Public read access for blog_posts" ON blog_posts FOR SELECT USING (true);
CREATE POLICY "Public read access for technologies" ON technologies FOR SELECT USING (true);
CREATE POLICY "Public read access for project_technologies" ON project_technologies FOR SELECT USING (true);

-- Policies for admins table (restrict all access by default)
CREATE POLICY "Allow admins to see their own data" ON admins FOR SELECT USING (auth.uid() = id);

-- You would typically create more policies for INSERT, UPDATE, DELETE
-- based on your authentication rules, e.g., only authenticated users with a specific role can write.
-- Example for a role-based write access:
-- CREATE POLICY "Allow admins to modify projects" ON projects FOR ALL
-- USING (auth.role() = 'admin') WITH CHECK (auth.role() = 'admin');
-- For simplicity, write policies are omitted here but are crucial for production.

-- Create a function to check if a user is an admin
create or replace function auth.is_admin()
returns boolean
language sql
security invoker
as $$
  select exists(
    select 1 from admins where id = auth.uid()
  );
$$;

-- Policies for authenticated admins
CREATE POLICY "Allow admin full access" ON products FOR ALL USING (auth.is_admin()) WITH CHECK (auth.is_admin());
CREATE POLICY "Allow admin full access" ON projects FOR ALL USING (auth.is_admin()) WITH CHECK (auth.is_admin());
CREATE POLICY "Allow admin full access" ON testimonials FOR ALL USING (auth.is_admin()) WITH CHECK (auth.is_admin());
CREATE POLICY "Allow admin full access" ON blog_posts FOR ALL USING (auth.is_admin()) WITH CHECK (auth.is_admin());
CREATE POLICY "Allow admin full access" ON technologies FOR ALL USING (auth.is_admin()) WITH CHECK (auth.is_admin());
CREATE POLICY "Allow admin full access" ON project_technologies FOR ALL USING (auth.is_admin()) WITH CHECK (auth.is_admin());
