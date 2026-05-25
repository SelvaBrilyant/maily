'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Eye, EyeOff, Loader2, Sparkles, Shield, ArrowRight, Activity } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const loggedInUser = await login(email, password);
      if (loggedInUser.isSuperAdmin) {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('demo@mailwave.app');
    setPassword('password123');
  };

  return (
    <div className="min-h-screen flex bg-surface-50 relative overflow-hidden font-sans">
      {/* Decorative ambient glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary-200/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-200/20 rounded-full blur-[120px] pointer-events-none" />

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
              <Sparkles className="w-3.5 h-3.5 text-accent-400" />
              Campaign engine status: active
            </div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
              Powering isolated <br />multi-tenant workflows.
            </h2>
            <p className="text-surface-400 text-sm max-w-sm leading-relaxed">
              Verify credentials and open your campaign studio workspace. Real-time statistics will initialize on launch.
            </p>
          </div>

          {/* Interactive Live statistics widget preview */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 max-w-sm backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/90">Global Dispatch Rate</span>
              <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded-full">
                99.98% OK
              </span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '99.98%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-linear-to-r from-primary-500 to-accent-500"
              />
            </div>
            <div className="flex justify-between text-[10px] text-surface-400">
              <span>Latency: 2.1ms</span>
              <span>184k processed today</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-surface-500">
          <span>© 2025 MailWave Inc.</span>
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> Isolated SSL</span>
        </div>
      </div>

      {/* Right side - Login Form Card */}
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
            
            <h1 className="text-2xl font-black text-surface-900 tracking-tight">Sign In</h1>
            <p className="text-xs text-surface-500">
              New to the platform?{' '}
              <Link href="/register" className="text-primary-600 font-bold hover:text-primary-700 transition-colors">
                Create workspace account
              </Link>
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-xs text-red-600 font-semibold leading-relaxed">
              {error}
            </div>
          )}

          {/* Autocomplete helper badge */}
          <button
            type="button"
            onClick={handleFillDemo}
            className="w-full p-4 rounded-xl border border-primary-100 bg-primary-50/50 hover:bg-primary-50 hover:border-primary-200 text-left transition-all duration-200 group relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-primary-700 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent-500" /> Click to autofill Demo Admin
              </p>
              <p className="text-xs text-surface-600 font-semibold mt-1">demo@mailwave.app • password123</p>
            </div>
            <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
          </button>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-surface-700">Email Address</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rounded-xl border-surface-200 focus:border-primary-500 focus:ring-primary-500/20 text-sm h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-semibold text-surface-700">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="rounded-xl border-surface-200 focus:border-primary-500 focus:ring-primary-500/20 text-sm h-11 pr-12"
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
              {loading ? 'Authenticating...' : 'Sign In'}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
