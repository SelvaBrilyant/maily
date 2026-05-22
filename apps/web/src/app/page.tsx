'use client';

import Link from 'next/link';
import { Mail, BarChart3, Users, Zap, Shield, Globe, ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">MailWave</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-surface-600">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#stack" className="hover:text-primary-600 transition-colors">Tech Stack</a>
            <a href="#pricing" className="hover:text-primary-600 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-surface-700 hover:text-primary-600 transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="px-5 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-primary-500 to-accent-500 rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:-translate-y-0.5">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8 border border-primary-100">
            <Sparkles className="w-4 h-4" />
            Multi-Tenant Email Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            Email campaigns that{' '}
            <span className="gradient-text">make waves</span>
          </h1>
          <p className="text-lg md:text-xl text-surface-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Build, schedule, and track promotional email campaigns at scale.
            Designed for agencies and businesses managing multiple client accounts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="group px-8 py-4 text-base font-semibold text-white bg-linear-to-r from-primary-500 to-primary-700 rounded-2xl hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2">
              Start for Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/login" className="px-8 py-4 text-base font-semibold text-surface-700 bg-white rounded-2xl border border-surface-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
              View Demo
            </Link>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="rounded-2xl border border-surface-200 bg-white shadow-2xl shadow-surface-900/5 overflow-hidden p-1">
            <div className="rounded-xl bg-linear-to-br from-surface-800 to-surface-900 p-8 min-h-[400px] flex items-center justify-center">
              <div className="grid grid-cols-3 gap-6 w-full max-w-3xl">
                {[
                  { label: 'Campaigns Sent', value: '2,847', change: '+12.5%', color: 'from-primary-400 to-primary-600' },
                  { label: 'Open Rate', value: '68.4%', change: '+5.2%', color: 'from-emerald-400 to-emerald-600' },
                  { label: 'Click Rate', value: '24.1%', change: '+3.8%', color: 'from-amber-400 to-amber-600' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                    <p className="text-surface-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <span className={`text-xs font-medium bg-linear-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to <span className="gradient-text">scale</span></h2>
            <p className="text-surface-500 text-lg max-w-xl mx-auto">
              From audience segmentation to real-time analytics, MailWave has every tool your team needs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Mail, title: 'Campaign Builder', desc: 'Create beautiful campaigns with our drag-and-drop template editor and Handlebars variables.' },
              { icon: Users, title: 'Contact Management', desc: 'Import contacts via CSV, segment with dynamic filters, and honor GDPR-compliant unsubscribes.' },
              { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Track opens, clicks, bounces, and unsubscribes with per-link UTM tracking.' },
              { icon: Zap, title: 'Queue-Based Delivery', desc: 'High-throughput sending via Bull + Redis with rate limiting and retry logic.' },
              { icon: Shield, title: 'Multi-Tenant Security', desc: 'Row-level tenant isolation with RBAC roles: Owner, Admin, Editor, Viewer.' },
              { icon: Globe, title: 'SMTP Integrations', desc: 'Connect SendGrid, Mailgun, AWS SES, or Postmark — or use your own SMTP.' },
            ].map((f) => (
              <div key={f.title} className="group p-6 rounded-2xl border border-surface-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 bg-surface-50/50">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-surface-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built with <span className="gradient-text">modern tech</span></h2>
          <p className="text-surface-500 text-lg mb-12">Production-ready stack for reliability and performance.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Next.js 15', 'NestJS 10', 'Prisma', 'PostgreSQL', 'Redis', 'Bull', 'TypeScript', 'Tailwind CSS', 'Docker'].map((tech) => (
              <span key={tech} className="px-5 py-2.5 rounded-full bg-white border border-surface-200 text-sm font-medium text-surface-700 hover:border-primary-300 hover:text-primary-600 transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-surface-200">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold gradient-text">MailWave</span>
          </div>
          <p className="text-sm text-surface-400">© 2025 MailWave. Built with ❤️</p>
        </div>
      </footer>
    </div>
  );
}
