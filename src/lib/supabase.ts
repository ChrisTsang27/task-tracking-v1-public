import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'
import { env, validateEnv, printEnvValidation } from './env'

// Validate environment variables (only in production)
if (env.app.environment === 'production') {
  const validation = validateEnv()
  printEnvValidation(validation)

  if (!validation.isValid) {
    throw new Error(`Missing required Supabase environment variables:\n${validation.errors.join('\n')}\n\nPlease check your .env.local file and refer to SETUP.md for setup instructions.`)
  }
} else {
  console.log('🔧 Development mode: Using placeholder Supabase configuration')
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