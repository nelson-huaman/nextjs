"use client";

import React from 'react';
import { Sidebar } from './sidebar';
import { Header } from './header';
import { useSidebar } from '@/hooks/use-sidebar';

interface DashboardLayoutProps {
   children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
   const { isCollapsed } = useSidebar();

   return (
      <div className="h-screen flex overflow-hidden">
         <Sidebar />
         <div className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'md:ml-16' : 'md:ml-64'}`}>
            <Header />
            <main className="flex-1 overflow-y-auto bg-muted/30">
               <div className="container mx-auto p-6">
                  {children}
               </div>
            </main>
         </div>
      </div>
   );
}