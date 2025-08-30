import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'
import { env, validateEnv, printEnvValidation } from './env'

// Validate environment variables in development
if (process.env.NODE_ENV === 'development') {
  printEnvValidation()
}

// Validate required Supabase variables
const validation = validateEnv()
if (!validation.isValid) {
  throw new Error(
    'Missing required Supabase environment variables:\n' +
    validation.errors.join('\n\n') +
    '\n\nPlease check your .env.local file and refer to SETUP.md for setup instructions.'
  )
}// Create a single supabase client for interacting with your database
export const supabase = createClient<Database>(env.supabase.url, env.supabase.anonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Server-side client with service role key (for admin operations)
export const supabaseAdmin = createClient<Database>(
  env.supabase.url,
  env.supabase.serviceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)