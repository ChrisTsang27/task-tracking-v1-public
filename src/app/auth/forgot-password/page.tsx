'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthContext } from '@/lib/auth-context'
import { Mail, ArrowLeft, CheckCircle, Send } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const { resetPassword, error } = useAuthContext()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await resetPassword(email)
      setIsSuccess(true)
    } catch (err) {
      console.error('Password reset error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">TaskFlow</h1>
            <p className="text-purple-200">Password reset email sent successfully.</p>
          </div>

          {/* Success Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-2xl text-center">
            {/* Success Icon */}
            <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-white mb-4">
              Check Your Email
            </h2>

            {/* Description */}
            <div className="space-y-4 mb-8">
              <p className="text-gray-300">
                We've sent a password reset link to:
              </p>
              <p className="text-purple-300 font-semibold bg-white/5 rounded-lg py-2 px-4">
                {email}
              </p>
              <p className="text-gray-300 text-sm">
                Click the link in the email to reset your password. The link will expire in 1 hour.
              </p>
            </div>

            {/* Instructions */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="text-blue-300 font-semibold text-sm mb-1">
                    What's next?
                  </h3>
                  <ul className="text-blue-200 text-xs space-y-1">
                    <li>• Check your inbox (and spam folder)</li>
                    <li>• Click the password reset link</li>
                    <li>• Create a new password</li>
                    <li>• Sign in with your new password</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <Button
                onClick={() => {
                  setIsSuccess(false)
                  setEmail('')
                }}
                variant="outline"
                className="w-full bg-white/5 border-white/20 text-white hover:bg-white/10"
              >
                Send Another Email
              </Button>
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
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">TaskFlow</h1>
          <p className="text-purple-200">Reset your password to regain access to your account.</p>
        </div>

        {/* Reset Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-2xl">
          {/* Icon */}
          <div className="mx-auto w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mb-6">
            <Mail className="w-8 h-8 text-purple-300" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-white text-center mb-6">
            Forgot Password?
          </h2>

          {/* Description */}
          <p className="text-gray-300 text-center mb-8">
            No worries! Enter your email address and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Reset Link
                </>
              )}
            </Button>
          </form>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Remember your password?{' '}
              <Link
                href="/auth/login"
                className="text-purple-300 hover:text-purple-200 font-semibold transition-colors"
              >
                Sign in here
              </Link>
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