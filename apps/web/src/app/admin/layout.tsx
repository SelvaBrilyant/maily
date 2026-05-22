'use client';

import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Shield, Users, Server, Settings, LogOut } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || !user.isSuperAdmin)) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || !user.isSuperAdmin) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex bg-surface-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Shield className="w-6 h-6 text-primary-400 mr-3" />
          <span className="text-white font-bold text-lg">Super Admin</span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          <Link href="/admin" className="flex items-center px-3 py-2.5 rounded-lg bg-slate-800 text-white group">
            <Server className="w-5 h-5 mr-3 text-slate-400 group-hover:text-white" />
            Overview
          </Link>
          <Link href="/admin/tenants" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-slate-800 hover:text-white group transition-colors">
            <Users className="w-5 h-5 mr-3 text-slate-400 group-hover:text-white" />
            Tenants
          </Link>
          <Link href="/admin/settings" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-slate-800 hover:text-white group transition-colors">
            <Settings className="w-5 h-5 mr-3 text-slate-400 group-hover:text-white" />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white text-sm font-medium mr-3">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center w-full px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-surface-200 flex items-center px-8 shadow-sm">
          <h1 className="text-lg font-semibold text-surface-900">System Administration</h1>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
