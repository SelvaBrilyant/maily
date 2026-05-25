'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { AppSidebar } from '@/components/app-sidebar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
    if (!isLoading && user?.isSuperAdmin) {
      router.push('/admin');
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-surface-50">
        <AppSidebar />
        
        <SidebarInset className="flex flex-col min-h-screen bg-surface-50 relative overflow-hidden">
          {/* Ambient Glows to match Home Page */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,var(--color-primary-400),transparent_70%)] opacity-10 pointer-events-none rounded-full blur-3xl -mr-64 -mt-64" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,var(--color-accent-400),transparent_70%)] opacity-5 pointer-events-none rounded-full blur-3xl -ml-64 -mb-64" />

          {/* Premium Header */}
          <header className="h-16 flex items-center gap-4 px-6 border-b border-surface-200/50 bg-white/70 backdrop-blur-xl sticky top-0 z-30 shrink-0">
            <SidebarTrigger className="-ml-1 text-surface-500 hover:text-surface-900 cursor-pointer" />
            <Separator orientation="vertical" className="h-4 bg-surface-200" />
            
            {/* Dynamic Breadcrumbs */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <Link href="/dashboard" className="text-xs font-medium text-surface-500 hover:text-surface-900 transition-colors">
                    Dashboard
                  </Link>
                </BreadcrumbItem>
                {pathname !== '/dashboard' && (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="text-xs font-semibold text-surface-900 capitalize">
                        {pathname.split('/').pop()?.replace(/-/g, ' ')}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </header>

          {/* Main content area */}
          <main className="flex-1 p-6 md:p-8 relative z-10">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
