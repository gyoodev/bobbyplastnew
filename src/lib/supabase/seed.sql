-- This script seeds the database with an initial admin user.
-- IMPORTANT: Make sure the pgcrypto extension is enabled in your Supabase project.
-- You can enable it by running: CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO admins (email, password_hash)
VALUES ('gyoodev@gkdev.org', crypt('1912gyuray', gen_salt('bf')));
