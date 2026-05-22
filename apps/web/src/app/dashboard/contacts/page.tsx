'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { ContactList } from '@/lib/types';
import { Plus, Users, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ContactsPage() {
  const { token } = useAuth();
  const [lists, setLists] = useState<ContactList[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    api.getLists(token)
      .then((data) => setLists(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Contacts</h1>
          <p className="text-surface-500 mt-1">Manage your contact lists and subscribers</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> New List
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? (
          <div className="col-span-full p-12 text-center text-surface-400">Loading lists...</div>
        ) : lists.length > 0 ? (
          lists.map((list) => (
            <Card key={list.id} className="hover:shadow-lg hover:border-primary-200 transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="flex items-center gap-1.5 text-surface-400">
                    <Hash className="w-3.5 h-3.5" />
                    <span className="text-xs font-mono">{list._count?.contacts || 0}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <CardTitle className="text-base font-semibold text-surface-900 mb-1">{list.name}</CardTitle>
                  <CardDescription className="text-sm text-surface-400">{list.description || 'No description'}</CardDescription>
                </div>
                <div className="pt-4 border-t border-surface-100 flex items-center justify-between">
                  <span className="text-xs text-surface-400">
                    Created {new Date(list.createdAt).toLocaleDateString()}
                  </span>
                  <span className="text-xs text-primary-600 font-medium">
                    {list._count?.contacts || 0} contacts
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full p-12 text-center">
            <CardContent className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto">
                <Users className="w-7 h-7 text-surface-400" />
              </div>
              <div>
                <CardTitle className="text-lg font-medium text-surface-500">No contact lists yet</CardTitle>
                <CardDescription className="text-surface-400 text-sm mt-1">Create a list to start managing contacts</CardDescription>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

