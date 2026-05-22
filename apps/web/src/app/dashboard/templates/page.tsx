'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { api } from '@/lib/api-client';
import type { Template } from '@/lib/types';
import { Plus, FileText, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card';

export default function TemplatesPage() {
  const { token } = useAuth();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    api.getTemplates(token)
      .then((data) => setTemplates(Array.isArray(data) ? data : []))
      .catch(() => { })
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Templates</h1>
          <p className="text-surface-500 mt-1">Create and manage reusable email templates</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> New Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? (
          <div className="col-span-full p-12 text-center text-surface-400">Loading templates...</div>
        ) : templates.length > 0 ? (
          templates.map((t) => (
            <Card key={t.id} className="overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-300 group">
              <div className="h-40 bg-linear-to-br from-surface-100 to-surface-50 flex items-center justify-center border-b border-surface-100">
                <Code className="w-10 h-10 text-surface-300 group-hover:text-primary-400 transition-colors" />
              </div>
              <CardContent className="p-5">
                <CardTitle className="text-base font-semibold text-surface-900 mb-1">{t.name}</CardTitle>
                <CardDescription className="text-xs text-surface-400">
                  Updated {new Date(t.updatedAt).toLocaleDateString()}
                </CardDescription>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full p-12 text-center">
            <CardContent className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7 text-surface-400" />
              </div>
              <div>
                <CardTitle className="text-lg font-medium text-surface-500">No templates yet</CardTitle>
                <CardDescription className="text-surface-400 text-sm mt-1">Create your first email template</CardDescription>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

