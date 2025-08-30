# TaskFlow Setup Guide

This guide will help you set up TaskFlow locally with all required services.

## Prerequisites

- Node.js 18+ installed
- Git installed
- A Supabase account (free tier available)

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd task-management-app-v2
npm install
```

### 2. Environment Setup

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and configure the required variables (see sections below)

### 3. Supabase Setup

#### Option A: Use Supabase Cloud (Recommended)

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (usually 2-3 minutes)
3. Go to Project Settings > API
4. Copy the following values to your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`: Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY`: service_role key (keep secret!)

5. Run the database migration:
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Click "Run"

6. (Optional) Add sample data:
   - Copy and paste the contents of `supabase/seed.sql`
   - Click "Run"

#### Option B: Use Local Supabase (Advanced)

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Start local Supabase:
   ```bash
   supabase start
   ```

3. The CLI will output the local URLs and keys - use these in your `.env.local`

### 4. Configure Authentication

1. In your Supabase dashboard, go to Authentication > Settings
2. Set Site URL to: `http://localhost:3000`
3. Add Redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/dashboard`

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Environment Variables Reference

### Required Variables

| Variable | Description | Example |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | `https://abc123.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJ0eXAiOiJKV1Q...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | `eyJ0eXAiOiJKV1Q...` |

### Optional Variables

| Variable | Description | Default |
|----------|-------------|----------|
| `NEXT_PUBLIC_APP_NAME` | Application name | `TaskFlow` |
| `NEXT_PUBLIC_APP_URL` | Application URL | `http://localhost:3000` |
| `SMTP_HOST` | Email server host | - |
| `SMTP_USER` | Email username | - |
| `SMTP_PASS` | Email password | - |

## Features Available

✅ **Completed:**
- Modern UI with glassmorphism design
- Responsive layout with sidebar navigation
- Dashboard with statistics
- Supabase integration ready
- Authentication system setup
- TypeScript configuration
- Tailwind CSS styling

🚧 **In Progress:**
- User authentication pages
- Task management system
- Email composer
- Announcements system

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Check that your Supabase keys are correctly copied
   - Ensure no extra spaces or characters

2. **"Failed to fetch" errors**
   - Verify your Supabase URL is correct
   - Check if your Supabase project is active

3. **Authentication not working**
   - Verify redirect URLs in Supabase dashboard
   - Check that Site URL is set correctly

4. **Database errors**
   - Ensure you've run the migration script
   - Check RLS policies are enabled

### Getting Help

- Check the [Supabase documentation](https://supabase.com/docs)
- Review the [Next.js documentation](https://nextjs.org/docs)
- Open an issue in this repository

## Next Steps

Once you have the basic setup working:

1. Create your first user account
2. Explore the dashboard
3. Start customizing the application
4. Deploy to production (Vercel recommended)

## Production Deployment

For production deployment:

1. Update environment variables for production URLs
2. Configure Supabase auth settings for your domain
3. Set up proper email configuration
4. Enable analytics if desired
5. Deploy to Vercel, Netlify, or your preferred platform

See `README.md` for more detailed information about the project structure and development.