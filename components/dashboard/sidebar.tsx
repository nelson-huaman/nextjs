"use client";

import React, { Children, ReactElement, ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebar } from '@/hooks/use-sidebar';
import {
   LayoutDashboard,
   Users, Settings, UserCheck, ChevronDown,
   ChevronRight,
   Menu,
   X
} from 'lucide-react';

type MenuItem = {
   id: string;
   label: string;
   icon: React.ComponentType<any>;
   href?: string;
   submenu?: MenuItem[];
}

const menuItems: MenuItem[] = [
   {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard'
   },
   {
      id: 'users',
      label: 'Usuarios',
      icon: Users,
      submenu: [
         { id: 'all-users', label: 'Todos los usuarios', icon: Users, href: '/dashboard/users' },
         { id: 'user-roles', label: 'Roles de usuario', icon: UserCheck, href: '/dashboard/users/roles' },
      ]
   },
   {
      id: 'settings',
      label: 'Configuración',
      icon: Settings,
      href: '/dashboard/settings'
   }
];

type CollapsibleProps = {
   children: ReactNode;
   isOpen: boolean;
   onToggle: () => void;
};

// Componente Collapsible personalizado
const CustomCollapsible = ({ children, isOpen, onToggle }: CollapsibleProps) => {
   return (
      <div>
         {Children.toArray(children).map((child, index) => {
            if (index === 0) {
               return React.cloneElement(child as ReactElement, { onClick: onToggle });
            }
            if (index === 1 && isOpen) {
               return (
                  <div className="overflow-hidden transition-all duration-200 ease-in-out">
                     {child}
                  </div>
               );
            }
            return null;
         })}
      </div>
   );
};

type SidebarMenuItemProps = {
   item: MenuItem;
   isCollapsed: boolean;
};

const SidebarMenuItem = ({ item, isCollapsed }: SidebarMenuItemProps) => {
   const pathname = usePathname();
   const [isOpen, setIsOpen] = useState(false);

   const isActive = item.href ? pathname === item.href : item.submenu?.some(subitem => pathname === subitem.href);

   if (item.submenu) {
      if (isCollapsed) {
         return (
            <div className="relative">
               <button
                  className={`w-full flex items-center justify-center p-2 h-12 transition-colors rounded-md ${isActive ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600' : 'hover:bg-slate-100 text-slate-600'}`}
                  tabIndex={0}
               >
                  <item.icon className="h-5 w-5" />
               </button>
            </div>
         );
      }

      return (
         <CustomCollapsible isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)}>
            <button
               className={`w-full flex items-center justify-between p-3 h-12 transition-colors rounded-md ${isActive ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600' : 'hover:bg-slate-100 text-slate-600'}`}
            >
               <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
               </div>
               {isOpen ? (
                  <ChevronDown className="h-4 w-4" />
               ) : (
                  <ChevronRight className="h-4 w-4" />
               )}
            </button>
            <div className="space-y-1">
               <div className="ml-6 space-y-1 border-l-2 border-slate-200 pl-4">
                  {item.submenu.map((subitem) => (
                     <Link key={subitem.id} href={subitem.href || '#'}>
                        <div
                           className={`w-full flex items-center gap-3 p-3 h-10 text-sm transition-colors rounded-md cursor-pointer ${pathname === subitem.href ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-500' : 'hover:bg-slate-50 text-slate-600'}`}
                        >
                           <subitem.icon className="h-4 w-4" />
                           {subitem.label}
                        </div>
                     </Link>
                  ))}
               </div>
            </div>
         </CustomCollapsible>
      );
   }

   if (isCollapsed) {
      return (
         <Link href={item.href || '#'}>
            <div
               className={`w-full flex items-center justify-center p-2 h-12 transition-colors rounded-md cursor-pointer ${isActive ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600' : 'hover:bg-slate-100 text-slate-600'}`}
            >
               <item.icon className="h-5 w-5" />
            </div>
         </Link>
      );
   }

   return (
      <Link href={item.href || '#'}>
         <div
            className={`w-full flex items-center gap-3 p-3 h-12 transition-colors rounded-md cursor-pointer ${isActive ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600' : 'hover:bg-slate-100 text-slate-600'}`}
         >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            <span className="font-medium">{item.label}</span>
         </div>
      </Link>
   );
};

export function Sidebar() {
   const { isCollapsed, isMobileOpen, toggleCollapsed, setMobileOpen } = useSidebar();

   return (
      <>
         {/* Overlay para móvil */}
         {isMobileOpen && (
            <div
               className="fixed inset-0 bg-black/50 z-40 md:hidden"
               onClick={() => setMobileOpen(false)}
            />
         )}

         {/* Sidebar */}
         <div className={`fixed top-0 left-0 z-50 h-screen bg-white border-r border-slate-200 shadow-lg transition-all duration-300 ease-in-out ${isCollapsed ? 'w-16' : 'w-64'} ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>

            <div className="flex flex-col h-full">
               {/* Header */}
               <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
                  {!isCollapsed && (
                     <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                           <LayoutDashboard className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg text-slate-800">AdminPanel</span>
                     </div>
                  )}

                  {/* Botón de colapso para desktop */}
                  <button
                     onClick={toggleCollapsed}
                     className="hidden md:flex items-center justify-center w-10 h-10 hover:bg-slate-200 text-slate-600 rounded-md transition-colors"
                  >
                     <Menu className="h-5 w-5" />
                  </button>

                  {/* Botón de cerrar para móvil */}
                  <button
                     onClick={() => setMobileOpen(false)}
                     className="md:hidden flex items-center justify-center w-10 h-10 hover:bg-slate-200 text-slate-600 rounded-md transition-colors"
                  >
                     <X className="h-5 w-5" />
                  </button>
               </div>

               {/* Menú */}
               <nav className="flex-1 overflow-y-auto p-2 bg-slate-50">
                  <div className="space-y-1">
                     {menuItems.map((item) => (
                        <SidebarMenuItem
                           key={item.id}
                           item={item}
                           isCollapsed={isCollapsed}
                        />
                     ))}
                  </div>
               </nav>
            </div>
         </div>
      </>
   );
}