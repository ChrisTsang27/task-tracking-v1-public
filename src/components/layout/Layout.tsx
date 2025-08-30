'use client';

import React, { useState } from 'react';
import { cn } from '@/utils';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  user?: {
    name: string;
    email: string;
    avatar?: string;
    role?: 'admin' | 'user';
  };
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  user,
  className,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main content area */}
      <div className="lg:pl-64">
        {/* Header */}
        <Header
          user={user}
          onMenuToggle={toggleSidebar}
        />

        {/* Page content */}
        <main
          className={cn(
            'flex-1 p-4 sm:p-6 lg:p-8',
            'min-h-[calc(100vh-4rem)]',
            className
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;