import React from 'react';

import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSIdebar';
import ProtectedRoute from '@/components/auth/ProtectedRoutes';
import Navbar from '@/components/layout/AppNavbar';


const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {/* Top navigation bar */}
      <Navbar />

      {/* Main app layout below navbar */}
      <div className='flex pt-16 h-[calc(100vh-4rem)] w-full'>
        <SidebarProvider>
          <AppSidebar />
          <ProtectedRoute>
            <div className='w-full'>{children}</div>
          </ProtectedRoute>
        </SidebarProvider>
      </div>
    </>
  );
};

export default Layout;
