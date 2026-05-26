'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import {
  Shield,
  Server,
  Users,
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

const adminNavItems = [
  { href: '/admin', labelKey: 'adminSidebar.nav.overview', icon: Server },
  { href: '/admin/tenants', labelKey: 'adminSidebar.nav.tenants', icon: Users },
  { href: '/admin/users', labelKey: 'adminSidebar.nav.users', icon: Shield },
  { href: '/admin/settings', labelKey: 'adminSidebar.nav.settings', icon: Settings },
];

export function AdminSidebar({ isDark }: { isDark?: boolean }) {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Sidebar className="admin-sidebar border-r border-white/5 bg-surface-950">
      {/* Header */}
      <SidebarHeader className="p-4 border-b border-white/5">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 px-2 py-1.5 text-left">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20 ring-1 ring-white/10">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-base font-bold text-white tracking-tight leading-none block">{t('adminSidebar.header.title')}</span>
                <span className="text-[10px] text-surface-400 font-bold uppercase tracking-wider mt-1 block">{t('adminSidebar.header.subtitle')}</span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="px-3 py-4">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 text-[10px] font-bold text-surface-500 uppercase tracking-wider mb-2 text-left">
            {t('adminSidebar.group.label')}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {adminNavItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={isActive}
                      tooltip={t(item.labelKey)}
                      className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group h-10 ${
                        isActive
                          ? 'bg-linear-to-r from-primary-500/15 to-accent-500/5 text-white border border-primary-500/20 shadow-xs'
                          : 'text-surface-400 hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-primary-400 drop-shadow-[0_0_8px_rgba(102,126,234,0.3)]' : 'text-surface-500 group-hover:text-white'}`} />
                      <span className="flex-1 truncate text-left">{t(item.labelKey)}</span>
                      {isActive && <ChevronRight className="w-4 h-4 ml-auto text-primary-400" />}
                      {isActive && (
                        <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-linear-to-b from-primary-400 to-accent-500" />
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
      <SidebarFooter className="p-3 border-t border-white/5">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all duration-200 cursor-pointer h-12 text-surface-300 hover:text-white border border-transparent"
              />
            }
          >
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-extrabold shadow-md shadow-primary-500/20 ring-2 ring-primary-500/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-semibold text-white leading-none truncate">{user?.name}</p>
              <p className="text-[10px] text-surface-500 truncate mt-1">{user?.email}</p>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-surface-500 shrink-0" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 p-1.5 rounded-xl bg-surface-950 border border-white/10 shadow-xl" side="right" align="end">
            <DropdownMenuLabel className="px-2.5 py-2 text-left">
              <span className="text-[10px] text-surface-500 block">{t('adminSidebar.footer.accountLabel')}</span>
              <span className="text-xs font-semibold text-white block truncate mt-0.5">{user?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem
              render={<Link href="/admin/settings" />}
              className="rounded-lg py-2 focus:bg-white/5 cursor-pointer text-surface-300 focus:text-white flex items-center gap-2"
            >
              <Settings className="w-4 h-4 text-surface-400" />
              {t('adminSidebar.nav.settings')}
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem
              onClick={() => { logout(); router.push('/login'); }}
              className="rounded-lg py-2 text-xs text-red-400 focus:bg-red-950/30 focus:text-red-300 cursor-pointer flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              {t('adminSidebar.footer.signOut')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
