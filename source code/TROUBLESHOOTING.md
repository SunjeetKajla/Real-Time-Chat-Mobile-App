# Troubleshooting Guide

## Login Issues - "Invalid Login Credentials"

### 1. Check Supabase Configuration
Make sure your `config/credentials.js` has the correct values:
```javascript
export const SUPABASE_CONFIG = {
  url: 'https://your-project-ref.supabase.co', // Must be your actual project URL
  anonKey: 'your-actual-anon-key-here', // Must be your actual anon key
};
```

### 2. Verify Supabase Project Setup
1. Go to your Supabase dashboard
2. Check that your project is active and running
3. Go to Settings → API and copy the correct URL and anon key

### 3. Check Authentication Settings
1. In Supabase dashboard → Authentication → Settings
2. Make sure "Enable email confirmations" is OFF for testing
3. Check that "Enable email signup" is ON

### 4. Test Account Creation
1. Try creating a new account first with signup
2. Use a simple password (at least 6 characters)
3. Check the browser console for any error messages

### 5. Database Issues
If you're still having issues, run this in Supabase SQL Editor:
```sql
-- Check if profiles table exists and has data
SELECT * FROM profiles LIMIT 5;

-- Check if auth users exist
SELECT id, email, created_at FROM auth.users LIMIT 5;

-- Check if trigger is working
SELECT * FROM information_schema.triggers WHERE trigger_name = 'on_auth_user_created';
```

### 6. Common Solutions

**Problem**: "Invalid Login Credentials" even with correct info
**Solution**: 
- Make sure you're using the correct Supabase URL (not the old one)
- Verify your anon key is correct
- Try creating a new account instead of using an old one

**Problem**: Can't find other users to chat with
**Solution**:
- Make sure both users have signed up through the app
- Search using the exact email address
- Check that profiles are being created (run SQL query above)

**Problem**: Messages not sending
**Solution**:
- Check that RLS policies are set up correctly
- Verify the conversation was created properly
- Check browser console for errors

### 7. Reset Everything
If nothing works, try this:
1. Delete your Supabase project and create a new one
2. Run the `supabase-setup.sql` script again
3. Update your credentials in `config/credentials.js`
4. Clear your app's cache/storage
5. Try signing up with a fresh email

### 8. Test with These Steps
1. Sign up with `test1@example.com` / `password123`
2. Sign up with `test2@example.com` / `password123`
3. Login with first account
4. Go to Contacts, search for `test2@example.com`
5. Start a chat and send a message

If this doesn't work, the issue is with your Supabase setup.