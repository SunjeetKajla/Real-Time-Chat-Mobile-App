// Simple auth test script
// Run this in your browser console or as a Node.js script to test auth

import { supabase } from './lib/supabase.js';

// Test signup
async function testSignup() {
  const { data, error } = await supabase.auth.signUp({
    email: 'test@example.com',
    password: 'test123456'
  });
  
  console.log('Signup result:', { data, error });
}

// Test signin
async function testSignin() {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: 'test@example.com',
    password: 'test123456'
  });
  
  console.log('Signin result:', { data, error });
}

// Test current session
async function testSession() {
  const { data, error } = await supabase.auth.getSession();
  console.log('Current session:', { data, error });
}

// Run tests
console.log('Testing auth...');
// testSignup();
// testSignin();
// testSession();