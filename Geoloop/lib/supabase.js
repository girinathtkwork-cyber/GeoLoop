// Note: react-native-url-polyfill not needed for RN 0.81+
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Replace these with your actual URL and Key from Step 1
const supabaseUrl = 'https://dgnqaojneplwklffauev.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRnbnFhb2puZXBsd2tsZmZhdWV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NDMzMDQsImV4cCI6MjA5NDQxOTMwNH0.XBnda00Xr13wLOyINXXOP6sVoQy8-oynCaZBM4xZa8c';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
