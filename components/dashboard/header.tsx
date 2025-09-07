"use client";

import { Menu } from 'lucide-react';
import { useSidebar } from '@/hooks/use-sidebar';

export function Header() {
   const { toggleMobile } = useSidebar();

   return (
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
         <div className="flex h-16 items-center px-4 gap-4">
            {/* Botón menú móvil */}
            <button
               onClick={toggleMobile}
               className="md:hidden flex items-center justify-center w-10 h-10 hover:bg-slate-100 text-slate-600 rounded-md transition-colors"
            >
               <Menu className="h-5 w-5" />
            </button>
            <span>Panel Administración</span>
         </div>
      </header>
   );
}