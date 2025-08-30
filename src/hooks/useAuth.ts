'use client'

import { useEffect, useState } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
  error: AuthError | null
}

export interface AuthActions {
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUp: (email: string, password: string, name: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<{ error: AuthError | null }>
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>
  updateProfile: (updates: { name?: string; avatar_url?: string }) => Promise<{ error: AuthError | null }>
}

export function useAuth(): AuthState & AuthActions {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AuthError | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (error) {
          setError(error)
        } else {
          setSession(session)
          setUser(session?.user ?? null)
        }
      } catch (err) {
        console.error('Error getting initial session:', err)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
        setError(null)

        if (event === 'SIGNED_IN') {
          router.push('/dashboard')
        } else if (event === 'SIGNED_OUT') {
          router.push('/')
        }
      }
    )

    return () => {
      subscription.unsubscribe()
    }
  }, [router])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    setError(null)
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (error) {
      setError(error)
    }
    
    setLoading(false)
    return { error }
  }

  const signUp = async (email: string, password: string, name: string) => {
    setLoading(true)
    setError(null)
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    })
    
    if (error) {
      setError(error)
    }
    
    setLoading(false)
    return { error }
  }

  const signOut = async () => {
    setLoading(true)
    setError(null)
    
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      setError(error)
    }
    
    setLoading(false)
    return { error }
  }

  const resetPassword = async (email: string) => {
    setError(null)
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    })
    
    if (error) {
      setError(error)
    }
    
    return { error }
  }

  const updateProfile = async (updates: { name?: string; avatar_url?: string }) => {
    setError(null)
    
    if (!user) {
      const error = new Error('No user logged in') as AuthError
      setError(error)
      return { error }
    }
    
    // Update auth user metadata
    const { error: authError } = await supabase.auth.updateUser({
      data: updates,
    })
    
    if (authError) {
      setError(authError)
      return { error: authError }
    }
    
    // Update public users table
    const { error: dbError } = await supabase
      .from('users')
      .update(updates)
      .eq('id', user.id)
    
    if (dbError) {
      const error = new Error(dbError.message) as AuthError
      setError(error)
      return { error }
    }
    
    return { error: null }
  }

  return {
    user,
    session,
    loading,
    error,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
  }
}