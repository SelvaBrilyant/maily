'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { useTheme } from '@/hooks/use-theme';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { AdminSidebar } from '@/components/admin-sidebar';
import { Sun, Moon } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme, isDark, mounted } = useTheme();

  useEffect(() => {
    if (!isLoading && (!user || !user.isSuperAdmin)) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || !user.isSuperAdmin || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-950">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className={`min-h-screen flex w-full ${isDark ? 'dark bg-surface-950 text-white' : 'bg-surface-50 text-surface-900'}`}>
        <AdminSidebar isDark={isDark} />
        
        <SidebarInset className={`flex flex-col min-h-screen relative overflow-hidden w-full ${isDark ? 'bg-surface-950 text-white' : 'bg-surface-50 text-surface-900'}`}>
          {/* Background Ambient Glows */}
          {isDark ? (
            <>
              <div className="absolute top-[-10%] left-[-15%] w-[800px] h-[800px] bg-radial from-primary-600/15 via-primary-500/2 to-transparent rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute top-[35%] right-[-15%] w-[700px] h-[700px] bg-radial from-accent-600/10 via-accent-500/1 to-transparent rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-radial from-emerald-600/8 via-emerald-500/0 to-transparent rounded-full blur-[110px] pointer-events-none" />
            </>
          ) : (
            <>
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,var(--color-primary-400),transparent_70%)] opacity-[0.07] pointer-events-none rounded-full blur-3xl -mr-64 -mt-64" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,var(--color-accent-400),transparent_70%)] opacity-[0.05] pointer-events-none rounded-full blur-3xl -ml-64 -mb-64" />
            </>
          )}

          {/* Header */}
          <header className={`h-16 flex items-center gap-4 px-6 border-b sticky top-0 z-30 shrink-0 ${
            isDark
              ? 'border-white/5 bg-surface-950/40 backdrop-blur-xl'
              : 'border-surface-200/50 bg-white/70 backdrop-blur-xl'
          }`}>
            <SidebarTrigger className={`-ml-1 cursor-pointer transition-colors ${isDark ? 'text-surface-400 hover:text-white' : 'text-surface-500 hover:text-surface-900'}`} />
            <Separator orientation="vertical" className={`h-4 ${isDark ? 'bg-white/10' : 'bg-surface-200'}`} />
            
            {/* Dynamic Breadcrumbs */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <Link href="/admin" className={`text-xs font-semibold transition-colors ${isDark ? 'text-surface-400 hover:text-white' : 'text-surface-500 hover:text-surface-900'}`}>
                    Super Admin
                  </Link>
                </BreadcrumbItem>
                {pathname !== '/admin' && (
                  <>
                    <BreadcrumbSeparator className={isDark ? 'text-white/20' : 'text-surface-300'} />
                    <BreadcrumbItem>
                      <BreadcrumbPage className={`text-xs font-bold capitalize ${isDark ? 'text-white' : 'text-surface-900'}`}>
                        {pathname.split('/').pop()?.replace(/-/g, ' ')}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
            
            <div className="ml-auto flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer group ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-surface-400 hover:text-amber-400 border border-white/5 hover:border-amber-400/20'
                    : 'bg-surface-100 hover:bg-surface-200 text-surface-500 hover:text-primary-600 border border-surface-200 hover:border-primary-200'
                }`}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? (
                  <Sun className="w-4.5 h-4.5 transition-transform duration-300 group-hover:rotate-45" />
                ) : (
                  <Moon className="w-4.5 h-4.5 transition-transform duration-300 group-hover:-rotate-12" />
                )}
              </button>

              <div className={`text-[9px] font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-full border shadow-xs ${
                isDark
                  ? 'bg-primary-500/20 text-primary-300 border-primary-500/20'
                  : 'bg-primary-50 text-primary-700 border-primary-200'
              }`}>
                System Admin
              </div>
            </div>
          </header>

          {/* Main content area - full width */}
          <main className="flex-1 p-6 md:p-8 relative z-10 overflow-y-auto">
            {typeof children === 'object' && children !== null
              ? children
              : children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
