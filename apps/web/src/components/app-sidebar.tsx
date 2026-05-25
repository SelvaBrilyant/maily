'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import {
  Mail,
  LayoutDashboard,
  Send,
  Users,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
  ChevronsUpDown,
} from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navItems = [
  { href: '/dashboard', labelKey: 'appSidebar.nav.dashboard', icon: LayoutDashboard },
  { href: '/dashboard/campaigns', labelKey: 'appSidebar.nav.campaigns', icon: Send },
  { href: '/dashboard/contacts', labelKey: 'appSidebar.nav.contacts', icon: Users },
  { href: '/dashboard/templates', labelKey: 'appSidebar.nav.templates', icon: FileText },
  { href: '/dashboard/analytics', labelKey: 'appSidebar.nav.analytics', icon: BarChart3 },
  { href: '/dashboard/settings', labelKey: 'appSidebar.nav.settings', icon: Settings },
];

export function AppSidebar({
  className,
  style,
  id,
}: React.ComponentProps<typeof Sidebar>) {
  const { user, tenant, logout } = useAuth();
  const { t } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Sidebar className={className ? `dashboard-sidebar ${className}` : "dashboard-sidebar"} style={style} id={id}>
      {/* Header */}
      <SidebarHeader className="p-4 border-b border-surface-200/50">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 px-2 py-1.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-base font-bold text-surface-900 tracking-tight leading-none block">{t('appSidebar.header.title')}</span>
                <span className="text-xs text-surface-500 font-medium mt-1 truncate block">{tenant?.name || t('appSidebar.header.subtitle')}</span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="px-3 py-4">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 text-xs-tight font-semibold text-surface-400 uppercase tracking-wider mb-2">
            {t('appSidebar.group.label')}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={isActive}
                      tooltip={t(item.labelKey)}
                      className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group h-10 ${
                        isActive
                          ? 'bg-primary-50/80 text-primary-700 font-semibold shadow-xs'
                          : 'text-surface-600 hover:bg-surface-100/50 hover:text-surface-900'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-primary-600 animate-pulse-glow/10' : 'text-surface-400 group-hover:text-surface-600'}`} />
                      <span className="flex-1 truncate">{t(item.labelKey)}</span>
                      {isActive && <ChevronRight className="w-4 h-4 ml-auto text-primary-400" />}
                      {isActive && (
                        <span className="absolute left-0 top-2 bottom-2 w-1.5 rounded-r-full bg-gradient-to-b from-primary-600 to-accent-500" />
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="p-3 border-t border-surface-200/50">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-surface-100/50 transition-all duration-200 cursor-pointer h-12"
              />
            }
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-primary-500/10">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-semibold text-surface-900 leading-none truncate">{user?.name}</p>
              <p className="text-xxs text-surface-400 truncate mt-1.5">{user?.email}</p>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-surface-400 shrink-0" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 p-1.5 rounded-xl bg-white/95 backdrop-blur-xl border border-surface-200/50 shadow-xl" side="right" align="end">
            <DropdownMenuLabel className="px-2.5 py-2">
              <span className="text-xxs text-surface-400 block">{t('appSidebar.footer.signedInAs')}</span>
              <span className="text-xs font-semibold text-surface-900 block truncate mt-0.5">{user?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-surface-100" />
            <DropdownMenuItem
              render={<Link href="/dashboard/settings" />}
              className="rounded-lg py-2 focus:bg-surface-100 cursor-pointer"
            >
              <Settings className="w-4 h-4 text-surface-500" />
              {t('appSidebar.nav.settings')}
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-surface-100" />
            <DropdownMenuItem
              onClick={() => { logout(); router.push('/login'); }}
              className="rounded-lg py-2 text-xs text-red-600 focus:bg-red-50 focus:text-red-700 cursor-pointer flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              {t('appSidebar.footer.signOut')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
