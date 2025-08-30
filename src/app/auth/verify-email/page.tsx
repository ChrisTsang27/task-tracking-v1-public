'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { useAuthContext } from '@/lib/auth-context'
import { Mail, CheckCircle, RefreshCw, ArrowLeft } from 'lucide-react'

export default function VerifyEmailPage() {
  const [isResending, setIsResending] = useState(false)
  const [resendSuccess, setResendSuccess] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const { user, resendConfirmation } = useAuthContext()
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || user?.email

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleResendEmail = async () => {
    if (!email) return
    
    setIsResending(true)
    try {
      await resendConfirmation(email)
      setResendSuccess(true)
      setCountdown(60) // 60 second cooldown
    } catch (error) {
      console.error('Failed to resend email:', error)
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">TaskFlow</h1>
          <p className="text-purple-200">Almost there! Please verify your email address.</p>
        </div>

        {/* Verification Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-2xl text-center">
          {/* Icon */}
          <div className="mx-auto w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mb-6">
            <Mail className="w-8 h-8 text-purple-300" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-white mb-4">
            Check Your Email
          </h2>

          {/* Description */}
          <div className="space-y-4 mb-8">
            <p className="text-gray-300">
              We've sent a verification link to:
            </p>
            <p className="text-purple-300 font-semibold bg-white/5 rounded-lg py-2 px-4">
              {email || 'your email address'}
            </p>
            <p className="text-gray-300 text-sm">
              Click the link in the email to verify your account and start using TaskFlow.
            </p>
          </div>

          {/* Instructions */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <h3 className="text-blue-300 font-semibold text-sm mb-1">
                  What's next?
                </h3>
                <ul className="text-blue-200 text-xs space-y-1">
                  <li>• Check your inbox (and spam folder)</li>
                  <li>• Click the verification link</li>
                  <li>• You'll be redirected to your dashboard</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Resend Email */}
          <div className="space-y-4">
            {resendSuccess && (
              <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                <p className="text-green-200 text-sm">
                  ✓ Verification email sent successfully!
                </p>
              </div>
            )}

            <Button
              onClick={handleResendEmail}
              disabled={isResending || countdown > 0}
              variant="outline"
              className="w-full bg-white/5 border-white/20 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isResending ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : countdown > 0 ? (
                `Resend in ${countdown}s`
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Resend Verification Email
                </>
              )}
            </Button>

            <p className="text-xs text-gray-400">
              Didn't receive the email? Check your spam folder or try resending.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-between items-center mt-6 text-sm">
          <Link
            href="/auth/login"
            className="text-purple-300 hover:text-purple-200 transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>
          
          <Link
            href="/"
            className="text-purple-300 hover:text-purple-200 transition-colors"
          >
            Home
          </Link>
        </div>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-xs">
            Having trouble?{' '}
            <Link
              href="/support"
              className="text-purple-300 hover:text-purple-200 underline"
            >
              Contact Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}