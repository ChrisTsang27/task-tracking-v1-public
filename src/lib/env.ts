/**
 * Environment variable validation and configuration
 */

type EnvVar = {
  key: string
  required: boolean
  description: string
  example?: string
}

const ENV_VARS: EnvVar[] = [
  {
    key: 'NEXT_PUBLIC_SUPABASE_URL',
    required: true,
    description: 'Supabase project URL',
    example: 'https://your-project-id.supabase.co'
  },
  {
    key: 'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    required: true,
    description: 'Supabase anonymous/public key',
    example: 'eyJ0eXAiOiJKV1Q...'
  },
  {
    key: 'SUPABASE_SERVICE_ROLE_KEY',
    required: true,
    description: 'Supabase service role key (server-side only)',
    example: 'eyJ0eXAiOiJKV1Q...'
  },
  {
    key: 'NEXT_PUBLIC_APP_URL',
    required: false,
    description: 'Application base URL',
    example: 'http://localhost:3000'
  },
  {
    key: 'NEXT_PUBLIC_APP_NAME',
    required: false,
    description: 'Application name',
    example: 'TaskFlow'
  },
  {
    key: 'NEXT_PUBLIC_SITE_URL',
    required: false,
    description: 'Site URL for auth redirects',
    example: 'http://localhost:3000'
  }
]

/**
 * Get environment variable with fallback
 */
export function getEnvVar(key: string, fallback?: string): string {
  const value = process.env[key]
  if (!value && !fallback) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value || fallback || ''
}

/**
 * Get environment variable safely (returns undefined if not found)
 */
export function getEnvVarSafe(key: string): string | undefined {
  return process.env[key]
}

/**
 * Validate all required environment variables
 */
export function validateEnv(): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  for (const envVar of ENV_VARS) {
    const value = process.env[envVar.key]
    
    if (envVar.required && !value) {
      errors.push(
        `Missing required environment variable: ${envVar.key}\n` +
        `  Description: ${envVar.description}\n` +
        `  Example: ${envVar.example || 'N/A'}`
      )
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Environment configuration object
 */
export const env = {
  // Supabase
  supabase: {
    url: getEnvVar('NEXT_PUBLIC_SUPABASE_URL', 'https://placeholder.supabase.co'),
    anonKey: getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'placeholder-anon-key'),
    serviceRoleKey: getEnvVar('SUPABASE_SERVICE_ROLE_KEY', 'placeholder-service-role-key')
  },
  
  // App
  app: {
    url: getEnvVar('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),
    name: getEnvVar('NEXT_PUBLIC_APP_NAME', 'TaskFlow'),
    siteUrl: getEnvVar('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000')
  },
  
  // Auth
  auth: {
    secret: getEnvVarSafe('NEXTAUTH_SECRET'),
    redirectUrls: getEnvVar('NEXT_PUBLIC_AUTH_REDIRECT_URLS', 'http://localhost:3000/auth/callback')
  },
  
  // Email (optional)
  email: {
    host: getEnvVarSafe('SMTP_HOST'),
    port: getEnvVarSafe('SMTP_PORT'),
    secure: getEnvVarSafe('SMTP_SECURE') === 'true',
    user: getEnvVarSafe('SMTP_USER'),
    pass: getEnvVarSafe('SMTP_PASS'),
    fromName: getEnvVar('SMTP_FROM_NAME', 'TaskFlow'),
    fromEmail: getEnvVar('SMTP_FROM_EMAIL', 'noreply@taskflow.com')
  },
  
  // Analytics (optional)
  analytics: {
    googleAnalyticsId: getEnvVarSafe('NEXT_PUBLIC_GOOGLE_ANALYTICS_ID'),
    hotjarId: getEnvVarSafe('NEXT_PUBLIC_HOTJAR_ID')
  },
  
  // Development
  dev: {
    nodeEnv: getEnvVar('NODE_ENV', 'development'),
    debug: getEnvVarSafe('DEBUG') === 'true',
    databaseLogLevel: getEnvVar('DATABASE_LOG_LEVEL', 'error')
  }
}

/**
 * Check if we're in development mode
 */
export const isDev = env.dev.nodeEnv === 'development'

/**
 * Check if we're in production mode
 */
export const isProd = env.dev.nodeEnv === 'production'

/**
 * Print environment validation results (development only)
 */
export function printEnvValidation(): void {
  if (!isDev) return
  
  const validation = validateEnv()
  
  if (validation.isValid) {
    console.log('✅ All required environment variables are configured')
  } else {
    console.error('❌ Environment validation failed:')
    validation.errors.forEach(error => {
      console.error(`\n${error}`)
    })
    console.error('\n📝 Please check your .env.local file and refer to SETUP.md for guidance.')
  }
}