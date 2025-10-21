-- Test Users Creation Script
-- Run this in Supabase SQL Editor to create test users for testing the chat app

-- Note: These are for testing purposes only. In production, users should sign up through the app.

-- Insert test profiles (these will be linked when users actually sign up)
INSERT INTO profiles (id, email, full_name, created_at) VALUES
  ('11111111-1111-1111-1111-111111111111', 'alice@test.com', 'Alice Johnson', NOW()),
  ('22222222-2222-2222-2222-222222222222', 'bob@test.com', 'Bob Smith', NOW()),
  ('33333333-3333-3333-3333-333333333333', 'charlie@test.com', 'Charlie Brown', NOW()),
  ('44444444-4444-4444-4444-444444444444', 'diana@test.com', 'Diana Prince', NOW())
ON CONFLICT (email) DO NOTHING;

-- Instructions for testing:
-- 1. Sign up with these email addresses in your app:
--    - alice@test.com (password: test123)
--    - bob@test.com (password: test123)
--    - charlie@test.com (password: test123)
--    - diana@test.com (password: test123)
--
-- 2. After signing up, you can search for each other by email in the Contacts tab
-- 3. Start conversations and test all chat features

-- Alternative: If you want to create actual auth users (not recommended for production):
-- You would need to use Supabase Auth API or the dashboard to create users