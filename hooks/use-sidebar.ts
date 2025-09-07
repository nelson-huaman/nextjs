"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SidebarState {
   isCollapsed: boolean;
   isMobileOpen: boolean;
   toggleCollapsed: () => void;
   toggleMobile: () => void;
   setMobileOpen: (open: boolean) => void;
}

export const useSidebar = create<SidebarState>()(
   persist(
      (set) => ({
         isCollapsed: false, // Solo se usa en desktop
         isMobileOpen: false,
         toggleCollapsed: () => {
            // Solo permitir colapso en desktop (pantallas >= 768px)
            if (typeof window !== 'undefined' && window.innerWidth >= 768) {
               set((state) => ({ isCollapsed: !state.isCollapsed }));
            }
         },
         toggleMobile: () => set((state) => ({ isMobileOpen: !state.isMobileOpen })),
         setMobileOpen: (open: boolean) => set({ isMobileOpen: open }),
      }),
      {
         name: 'sidebar-storage',
         partialize: (state) => ({ isCollapsed: state.isCollapsed }),
      }
   )
);