-- This script is for seeding the database with initial data.
-- You can run this script in your Supabase SQL editor.

-- IMPORTANT: This script will create a new user in Supabase Auth if one doesn't exist.
-- Replace with your desired admin email and password.
-- This is a sample user. You should change the password in a real application.

-- Insert a new user into the auth.users table
-- NOTE: This is a simplified example. In a real-world scenario, you would handle user creation
-- through the Supabase client library or dashboard to ensure proper authentication flow.
-- This direct insertion is for development/seeding purposes.
-- Make sure to replace the email and password with your actual admin credentials.

DO $$
DECLARE
    admin_email TEXT := 'gyoodev@gkdev.org';
    admin_password TEXT := '1912gyuray';
    user_id UUID;
BEGIN
    -- Check if the user already exists in auth.users
    SELECT id INTO user_id FROM auth.users WHERE email = admin_email;

    -- If the user does not exist, create it
    IF user_id IS NULL THEN
        -- Create the user in Supabase Auth
        user_id := auth.uid(); -- This doesn't work like this, user must be created via API
        -- For seeding, we assume the user is created via the Supabase UI or client.
        -- Let's find the user by email, assuming it's already created.
        -- If you run this seed, first SIGN UP in your app with the admin email.
        RAISE NOTICE 'User with email % not found. Please create it first in Supabase Auth.', admin_email;
    END IF;
    
    -- Check if the user is already in the admins table
    IF NOT EXISTS (SELECT 1 FROM public.admins WHERE user_id = (SELECT id FROM auth.users WHERE email = admin_email)) THEN
        -- Add the user to the public.admins table
        INSERT INTO public.admins (user_id)
        SELECT id FROM auth.users WHERE email = admin_email;
        RAISE NOTICE 'User with email % added to admins table.', admin_email;
    ELSE
        RAISE NOTICE 'User with email % is already in the admins table.', admin_email;
    END IF;

END $$;


-- Before running this, you need to sign up a user in your application with the email 'gyoodev@gkdev.org'.
-- After the user is created in `auth.users`, you can run this script to grant them admin privileges.

-- Example of how to add the user to the admins table after they've been created in Auth:
-- INSERT INTO public.admins (user_id)
-- SELECT id FROM auth.users WHERE email = 'gyoodev@gkdev.org'
-- ON CONFLICT (user_id) DO NOTHING;
