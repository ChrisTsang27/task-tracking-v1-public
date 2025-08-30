'use client';

import Link from 'next/link';
import { Button, Card, CardContent } from '@/components';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <svg
                className="w-7 h-7 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              TaskFlow
            </h1>
          </div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Streamline your workflow with our powerful task management platform. 
            Collaborate with your team, track progress, and achieve your goals efficiently.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card variant="elevated" hover className="group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">📋</div>
              <h3 className="text-xl font-semibold text-white mb-2">Task Management</h3>
              <p className="text-white/70">Organize and prioritize your tasks with our intuitive kanban board interface.</p>
            </CardContent>
          </Card>
          
          <Card variant="elevated" hover className="group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">👥</div>
              <h3 className="text-xl font-semibold text-white mb-2">Team Collaboration</h3>
              <p className="text-white/70">Work together seamlessly with real-time updates and team communication tools.</p>
            </CardContent>
          </Card>
          
          <Card variant="elevated" hover className="group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">📧</div>
              <h3 className="text-xl font-semibold text-white mb-2">Email Integration</h3>
              <p className="text-white/70">Send updates and notifications directly from the platform with our email composer.</p>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/signup">
            <Button variant="primary" size="lg" className="min-w-[200px]">
              Get Started Free
            </Button>
          </Link>
          <Link href="/auth/login">
            <Button variant="secondary" size="lg" className="min-w-[200px]">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <Card variant="outlined">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold text-white mb-3">🚀 Key Features</h4>
              <ul className="text-white/70 space-y-2 text-left">
                <li>• Kanban-style task boards</li>
                <li>• Real-time collaboration</li>
                <li>• Rich text editor support</li>
                <li>• Email composer with drag & drop</li>
                <li>• Announcement system</li>
                <li>• Admin and user dashboards</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card variant="outlined">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold text-white mb-3">💎 Modern Design</h4>
              <ul className="text-white/70 space-y-2 text-left">
                <li>• Glassmorphism UI effects</li>
                <li>• Responsive design</li>
                <li>• Professional & stylish</li>
                <li>• Techy aesthetic</li>
                <li>• Smooth animations</li>
                <li>• Dark theme optimized</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}