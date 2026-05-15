import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

/**
 * Ensures a required environment variable is present.
 * Fails fast at startup so misconfiguration is caught early.
 */
function requireEnv(name) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

const supabaseUrl = requireEnv('SUPABASE_URL')
const supabaseAnonKey = requireEnv('SUPABASE_ANON_KEY')

/**
 * Supabase client (anon key).
 * Use for auth flows (signup, login) and database calls scoped to the user.
 *
 * Server-side settings:
 * - persistSession: false — sessions are passed per request, not stored on the server
 * - autoRefreshToken: false — token refresh is handled by the client/frontend
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

export default supabase
