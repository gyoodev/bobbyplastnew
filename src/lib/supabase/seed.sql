-- This script is for seeding initial data into your database.
-- It's separate from schema.sql to keep structure and data distinct.

-- Important: Before running this, you need to create the user in Supabase Auth.
-- Go to Authentication -> Users -> Add User.
-- Use the email 'gyoodev@gkdev.org' and the password '1912gyuray'.
-- After the user is created in Auth, Supabase will generate a user_id for them.

-- To find the user_id, you can run this query in the SQL Editor after creating the user:
-- SELECT id FROM auth.users WHERE email = 'gyoodev@gkdev.org';

-- Once you have the user_id, replace 'PASTE_USER_ID_HERE' with the actual ID.

INSERT INTO public.admins (email, user_id)
VALUES ('gyoodev@gkdev.org', 'PASTE_USER_ID_HERE')
ON CONFLICT (email) DO NOTHING;
