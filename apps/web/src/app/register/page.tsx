'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Eye, EyeOff, Loader2, Sparkles, Shield, Rocket, CheckCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [workspaceName, setWorkspaceName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password, workspaceName);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-surface-50 relative overflow-hidden font-sans">
      {/* Decorative ambient glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary-200/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent-200/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Left side - Dark premium branding/preview panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-surface-950 p-12 flex-col justify-between relative overflow-hidden border-r border-white/5">
        {/* Subtle abstract grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
        
        {/* Logo */}
        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Mail<span className="text-primary-400">Wave</span>
          </span>
        </div>

        {/* Dynamic Graphic Showcase */}
        <div className="relative z-10 space-y-8 my-auto">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-primary-300 text-xs font-medium border border-white/10">
              <Rocket className="w-3.5 h-3.5 text-accent-400" />
              Spinning up instant sandbox
            </div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
              Create your isolated <br />campaign workspace.
            </h2>
            <p className="text-surface-400 text-sm max-w-sm leading-relaxed">
              Define your workspace subdomains and invite your marketing coordinators securely under isolated tenant databases.
            </p>
          </div>

          {/* Quick onboarding bullet points */}
          <div className="space-y-3.5 max-w-xs">
            {[
              'Instant sub-domain setup',
              'Redis-backed worker pool access',
              'Bring your own SMTP pools keys',
              'Dynamic Handlebars compiler'
            ].map((text) => (
              <div key={text} className="flex items-center gap-3 text-xs text-surface-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-surface-500">
          <span>© 2025 MailWave Inc.</span>
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> ISO-27001 Compliant</span>
        </div>
      </div>

      {/* Right side - Form Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white border border-surface-200/60 p-8 sm:p-10 rounded-3xl shadow-xl shadow-surface-900/5 space-y-8"
        >
          {/* Header */}
          <div className="space-y-2">
            <div className="lg:hidden flex items-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-surface-900">MailWave</span>
            </div>
            
            <h1 className="text-2xl font-black text-surface-900 tracking-tight">Create Account</h1>
            <p className="text-xs text-surface-500">
              Already have an active account?{' '}
              <Link href="/login" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">
                Sign in to your dashboard
              </Link>
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-xs text-red-600 font-semibold leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-xs font-semibold text-surface-700">Full Name</Label>
              <Input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="rounded-xl border-surface-200 focus:border-primary-500 focus:ring-primary-500/20 text-sm h-10.5"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-surface-700">Email Address</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rounded-xl border-surface-200 focus:border-primary-500 focus:ring-primary-500/20 text-sm h-10.5"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="workspace" className="text-xs font-semibold text-surface-700">Workspace / Company Name</Label>
              <Input
                id="workspace"
                type="text"
                required
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Acme Corp"
                className="rounded-xl border-surface-200 focus:border-primary-500 focus:ring-primary-500/20 text-sm h-10.5"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-semibold text-surface-700">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="rounded-xl border-surface-200 focus:border-primary-500 focus:ring-primary-500/20 text-sm h-10.5 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 text-sm font-semibold bg-linear-to-r from-primary-600 to-primary-700 text-white rounded-xl hover:shadow-lg hover:shadow-primary-500/20 flex items-center justify-center gap-2 transition-all mt-6"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? 'Creating workspace...' : 'Initialize Workspace'}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
