import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_CONFIG } from '../config/credentials';

// Debug: Log configuration (remove in production)
console.log('Supabase config:', {
  url: SUPABASE_CONFIG.url,
  hasKey: !!SUPABASE_CONFIG.anonKey
});

export const supabase = createClient(
  SUPABASE_CONFIG.url,
  SUPABASE_CONFIG.anonKey,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);