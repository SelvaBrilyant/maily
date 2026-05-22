'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { Workspace, Member } from '@/lib/types';
import { Users, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function SettingsPage() {
  const { token, tenant } = useAuth();
  const [members, setMembers] = useState<Member[]>([]);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      api.getWorkspace(token).catch(() => null),
      api.getMembers(token).catch(() => []),
    ]).then(([ws, mem]) => {
      setWorkspace(ws);
      setMembers(Array.isArray(mem) ? mem : []);
      setLoading(false);
    });
  }, [token]);

  const roleColors: Record<string, string> = {
    OWNER: 'bg-amber-50 text-amber-700 border-amber-200',
    ADMIN: 'bg-primary-50 text-primary-700 border-primary-200',
    EDITOR: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    VIEWER: 'bg-surface-50 text-surface-600 border-surface-200',
  };

  return (
    <div className="animate-fade-in max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900">Settings</h1>
        <p className="text-surface-500 mt-1">Manage your workspace and team</p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-surface-400">Loading settings...</div>
      ) : (
        <div className="space-y-6">
          {/* Workspace Info */}
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 pb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <CardTitle>Workspace</CardTitle>
                <CardDescription>Details about your current isolated instance</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-surface-500">Name</Label>
                <p className="text-surface-900 font-semibold mt-1">{workspace?.name || tenant?.name}</p>
              </div>
              <div>
                <Label className="text-surface-500">Slug</Label>
                <p className="text-surface-900 font-mono text-sm mt-1">{workspace?.slug || tenant?.slug}</p>
              </div>
              <div>
                <Label className="text-surface-500">Plan</Label>
                <div className="mt-1">
                  <Badge variant="secondary">{workspace?.plan || 'FREE'}</Badge>
                </div>
              </div>
              <div>
                <Label className="text-surface-500">Created</Label>
                <p className="text-surface-900 text-sm mt-1">
                  {workspace?.createdAt ? new Date(workspace.createdAt).toLocaleDateString() : '—'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Team Members */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-6">
              <div className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <Users className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>Manage user roles and collaborative access</CardDescription>
                </div>
              </div>
              <Badge variant="outline">{members.length} member{members.length !== 1 ? 's' : ''}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {members.map((m: Member) => (
                <div key={m.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-linear-to-br from-primary-400 to-accent-400 text-white text-sm font-bold">
                        {m.user?.name?.charAt(0)?.toUpperCase() || '?'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-surface-900">{m.user?.name}</p>
                      <p className="text-xs text-surface-400">{m.user?.email}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={roleColors[m.role] || ''}>
                    {m.role}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

