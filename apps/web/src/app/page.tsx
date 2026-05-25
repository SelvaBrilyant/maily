/* eslint-disable react/jsx-no-comment-textnodes */
'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Mail, BarChart3, Users, Zap, Shield, Globe, ArrowRight, Sparkles, Check, RefreshCw, ChevronDown } from 'lucide-react';

const FADE_IN_UP = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' }
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'editor' | 'analytics' | 'delivery'>('editor');
  const [isAnnual, setIsAnnual] = useState(true);

  // Tab contents for Interactive Demo
  const demoTabs = {
    editor: {
      title: 'Visual Campaign Builder',
      description: 'Design beautiful, responsive campaigns using a drag-and-drop workflow with dynamic variable tags.',
      component: (
        <div className="flex h-full bg-surface-900 border border-white/10 rounded-2xl overflow-hidden text-xs text-surface-300">
          {/* Left Panel: Sidebar elements */}
          <div className="w-1/3 bg-surface-950/80 border-r border-white/5 p-3 flex flex-col justify-between">
            <div className="space-y-3 text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-surface-500">Content Blocks</p>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="p-2 bg-white/5 border border-white/10 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                  <p className="font-semibold text-white text-[10px]">Title</p>
                </div>
                <div className="p-2 bg-white/5 border border-white/10 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                  <p className="font-semibold text-white text-[10px]">Text</p>
                </div>
                <div className="p-2 bg-white/5 border border-white/10 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                  <p className="font-semibold text-white text-[10px]">Button</p>
                </div>
                <div className="p-2 bg-white/5 border border-white/10 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                  <p className="font-semibold text-white text-[10px]">Image</p>
                </div>
              </div>
              <div className="h-[1px] bg-white/5 my-2" />
              <p className="text-[10px] font-bold uppercase tracking-wider text-surface-500">Dynamic Tags</p>
              <div className="flex flex-wrap gap-1">
                <span className="text-[9px] bg-primary-500/10 text-primary-400 px-1.5 py-0.5 rounded border border-primary-500/20 font-mono">{"{{first_name}}"}</span>
                <span className="text-[9px] bg-accent-500/10 text-accent-400 px-1.5 py-0.5 rounded border border-accent-500/20 font-mono">{"{{unsubscribe}}"}</span>
              </div>
            </div>
            <div className="text-[9px] text-surface-500 text-left">
              Visual Builder v2.0
            </div>
          </div>

          {/* Right Panel: Newsletter canvas */}
          <div className="flex-1 bg-surface-950 p-4 flex flex-col justify-between overflow-y-auto">
            <div className="border border-white/10 bg-surface-900 rounded-xl p-4 space-y-3 shadow-inner text-center">
              <div className="flex justify-between items-center border-b border-white/5 pb-2 text-left">
                <span className="text-[10px] font-bold text-white">MailWave Newsletter</span>
                <span className="text-[8px] text-surface-400">Live Preview</span>
              </div>
              <div className="space-y-2 py-2">
                <div className="inline-flex w-7 h-7 rounded-full bg-linear-to-br from-primary-500 to-accent-500 items-center justify-center text-white font-extrabold text-[10px]">MW</div>
                <h4 className="text-xs font-bold text-white">Welcome back, {"{{first_name}}"}!</h4>
                <p className="text-[9px] text-surface-400 max-w-[200px] mx-auto leading-relaxed">Check out your client metrics for the week. We updated your templates with new designs.</p>
                <button className="px-3.5 py-1 rounded-lg bg-linear-to-r from-primary-500 to-accent-500 text-white font-semibold text-[9px] hover:shadow-lg transition-all mt-1">
                  View Metrics
                </button>
              </div>
            </div>
            <div className="text-[8px] text-surface-400 text-center border-t border-white/5 pt-2 mt-2">
              To unsubscribe from this campaign, <span className="underline cursor-pointer">click here</span>.
            </div>
          </div>
        </div>
      )
    },
    analytics: {
      title: 'Real-Time Insights',
      description: 'Track aggregate deliverability, bounce limits, open rates, and click metrics across client accounts.',
      component: (
        <div className="p-5 bg-surface-900 border border-white/10 rounded-2xl h-full flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-white">Campaign Performance</span>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Active tracking</span>
          </div>
          <div className="grid grid-cols-2 gap-3 flex-1 items-center">
            {/* Left Column: Progress indicators */}
            <div className="space-y-2 text-left">
              {[
                { label: 'Open Rate', value: '71.2%', rate: 'w-[71%]' },
                { label: 'Click-Through Rate', value: '28.5%', rate: 'w-[28%]' },
                { label: 'Bounce Rate', value: '0.12%', rate: 'w-[1%]' },
              ].map((metric) => (
                <div key={metric.label} className="p-2 bg-white/5 border border-white/5 rounded-xl">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-surface-400 text-[10px]">{metric.label}</span>
                    <span className="font-bold text-white text-[11px]">{metric.value}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full mt-1.5 overflow-hidden">
                    <div className={`h-full rounded-full bg-linear-to-r from-primary-500 to-accent-500 ${metric.rate}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Breakdown card */}
            <div className="p-3.5 bg-white/5 border border-white/5 rounded-xl space-y-2 h-full flex flex-col justify-center text-left">
              <p className="text-[10px] font-bold text-white uppercase tracking-wider text-center">Top Email Clients</p>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] text-surface-300">
                  <span>Apple Mail</span>
                  <span>48%</span>
                </div>
                <div className="h-1 bg-primary-500 rounded-full w-[48%]" />
                <div className="flex justify-between text-[10px] text-surface-300">
                  <span>Gmail</span>
                  <span>36%</span>
                </div>
                <div className="h-1 bg-accent-500 rounded-full w-[36%]" />
                <div className="flex justify-between text-[10px] text-surface-300">
                  <span>Outlook</span>
                  <span>16%</span>
                </div>
                <div className="h-1 bg-surface-500 rounded-full w-[16%]" />
              </div>
            </div>
          </div>
          <p className="text-[9px] text-surface-400 text-center mt-3 pt-2 border-t border-white/5">
            Click and open events are monitored in real time using secure telemetry.
          </p>
        </div>
      )
    },
    delivery: {
      title: 'Smart SMTP Routing',
      description: 'Connect multiple delivery pools and scale routing loads dynamically between SMTP servers.',
      component: (
        <div className="p-5 bg-surface-900 border border-white/10 rounded-2xl h-full flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-white">Smart Delivery Core</span>
            <span className="text-xs text-primary-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-ping" /> Load Balanced
            </span>
          </div>
          
          {/* Centered dispatch visualization */}
          <div className="flex-1 flex items-center justify-between gap-2 py-2 text-left">
            {/* Left Box: MailWave dispatch core */}
            <div className="p-2.5 bg-primary-950/40 border border-primary-500/20 rounded-xl text-center shrink-0 w-24">
              <div className="w-7 h-7 rounded-full bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-black text-xs mx-auto mb-1 animate-pulse">MW</div>
              <p className="text-[9px] font-bold text-white">MailWave Core</p>
              <p className="text-[8px] text-surface-400">Queue Manager</p>
            </div>

            {/* Flow lines */}
            <div className="flex-1 flex flex-col justify-between h-16 relative px-1 select-none">
              <div className="h-[1px] bg-linear-to-r from-primary-500 to-emerald-500 w-full relative">
                <span className="absolute top-[-2px] left-1/3 w-1 h-1 rounded-full bg-emerald-400 animate-[ping_1.2s_infinite]" />
              </div>
              <div className="h-[1px] bg-linear-to-r from-primary-500 to-accent-500 w-full relative">
                <span className="absolute top-[-2px] left-2/3 w-1 h-1 rounded-full bg-accent-400 animate-[ping_1.5s_infinite]" />
              </div>
              <div className="h-[1px] bg-linear-to-r from-primary-500 to-amber-500 w-full relative">
                <span className="absolute top-[-2px] left-1/2 w-1 h-1 rounded-full bg-amber-400 animate-[ping_1.8s_infinite]" />
              </div>
            </div>

            {/* Right Column: Balanced Pools */}
            <div className="space-y-1.5 w-32 shrink-0">
              {[
                { name: 'AWS SES Pool', weight: '70% load', latency: '240ms', color: 'text-emerald-400' },
                { name: 'SendGrid Pool', weight: '20% load', latency: '380ms', color: 'text-accent-400' },
                { name: 'Mailgun Pool', weight: '10% load', latency: '310ms', color: 'text-amber-400' },
              ].map((pool) => (
                <div key={pool.name} className="p-1 bg-white/5 border border-white/5 rounded-lg text-[9px] flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-white text-[9px]">{pool.name}</p>
                    <p className="text-[7.5px] text-surface-400">{pool.weight} • {pool.latency}</p>
                  </div>
                  <span className={`w-1.5 h-1.5 rounded-full bg-current ${pool.color}`} />
                </div>
              ))}
            </div>
          </div>

          <p className="text-[9px] text-surface-400 text-center mt-3 pt-2 border-t border-white/5">
            SMTP balancing isolates delivery reputations and maximizes inbox rates.
          </p>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 text-surface-900 overflow-x-hidden relative font-sans">
      {/* Premium Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-15%] w-[800px] h-[800px] bg-radial from-primary-400/20 via-primary-300/5 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[30%] right-[-15%] w-[700px] h-[700px] bg-radial from-accent-400/15 via-accent-300/5 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[60%] left-[-10%] w-[600px] h-[600px] bg-radial from-emerald-400/10 via-emerald-300/0 to-transparent rounded-full blur-[120px] pointer-events-none" />

      {/* Modern Floating Navigation */}
      <nav className="fixed top-4 left-4 right-4 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between bg-white/70 backdrop-blur-xl border border-surface-200/50 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-primary-600 to-accent-500 flex items-center justify-center shadow-md shadow-primary-500/20">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-surface-900">
              Mail<span className="text-primary-600 font-extrabold">Wave</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-surface-600">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#demo" className="hover:text-primary-600 transition-colors">Platform Demo</a>
            <a href="#pricing" className="hover:text-primary-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-xs font-bold text-surface-700 hover:text-primary-600 transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="px-5 py-2.5 text-xs font-bold text-white bg-linear-to-r from-primary-600 to-accent-500 rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:-translate-y-0.5">
              Launch Workspace
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section: Split Typographic / Live Dashboard Mockup */}
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Premium Typographic Lockup */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <motion.div
              initial="initial"
              animate="animate"
              variants={FADE_IN_UP}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-linear-to-r from-primary-50 to-accent-50 text-primary-700 text-xs font-bold border border-primary-100/50 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-accent-500" />
                Multi-Tenant Email Campaign Engine
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] text-surface-900">
                Email marketing <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary-600 via-primary-700 to-accent-500">
                  built for agencies.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-surface-500 max-w-xl leading-relaxed">
                Coordinate campaign templates, subscriber lists, and SMTP deliverability across multiple clients. Clean row-level database boundaries ensure client data isolation in a single powerful panel.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link href="/register" className="group px-7 py-4 text-sm font-semibold text-white bg-linear-to-r from-primary-600 to-primary-700 rounded-xl hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2">
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/login" className="px-7 py-4 text-sm font-semibold text-surface-700 bg-white rounded-xl border border-surface-200 hover:border-primary-300 hover:shadow-md transition-all duration-300">
                Explore Admin Demo
              </Link>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="pt-6 border-t border-surface-200/60 flex items-center gap-10"
            >
              <div>
                <p className="text-2xl font-black text-surface-900">99.9%</p>
                <p className="text-xs font-semibold text-surface-400 mt-0.5">Inbox Placement</p>
              </div>
              <div className="w-[1px] h-8 bg-surface-200" />
              <div>
                <p className="text-2xl font-black text-surface-900">100%</p>
                <p className="text-xs font-semibold text-surface-400 mt-0.5">Client Isolation</p>
              </div>
              <div className="w-[1px] h-8 bg-surface-200" />
              <div>
                <p className="text-2xl font-black text-surface-900">Real-Time</p>
                <p className="text-xs font-semibold text-surface-400 mt-0.5">UTM Tracking</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Workspace Dashboard Preview Mockup */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
              className="relative rounded-2xl border border-surface-200 bg-white/60 p-3 shadow-2xl backdrop-blur-md"
            >
              <div className="rounded-xl bg-surface-950 p-5 text-left text-xs font-sans text-surface-200 min-h-[380px] flex flex-col justify-between shadow-inner">
                {/* Header bar of mock UI */}
                <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-4">
                  <div className="flex items-center gap-3">
                    {/* Window controls */}
                    <div className="flex gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    </div>
                    <div className="w-[1px] h-4 bg-white/10 mx-1" />
                    {/* Multi-Tenant Workspace Selector */}
                    <div className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-lg cursor-pointer transition-all">
                      <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
                      <span className="text-[10px] font-semibold text-white tracking-tight">Acme Agency (HQ)</span>
                      <ChevronDown className="w-3 h-3 text-surface-400" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-surface-400">
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20 font-mono">Live</span>
                  </div>
                </div>

                {/* Dashboard Grid Content */}
                <div className="flex-1 space-y-4">
                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-[9px] text-surface-400 uppercase tracking-wider font-semibold">Subscribers</p>
                      <p className="text-sm font-bold text-white mt-0.5">48,250</p>
                      <span className="text-[8px] text-emerald-400 font-semibold">+12% this week</span>
                    </div>
                    <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-[9px] text-surface-400 uppercase tracking-wider font-semibold">Avg Open Rate</p>
                      <p className="text-sm font-bold text-white mt-0.5">71.2%</p>
                      <span className="text-[8px] text-primary-400 font-semibold">Top Tier</span>
                    </div>
                    <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-[9px] text-surface-400 uppercase tracking-wider font-semibold">Delivery Score</p>
                      <p className="text-sm font-bold text-white mt-0.5">99.4%</p>
                      <span className="text-[8px] text-emerald-400 font-semibold">Excellent</span>
                    </div>
                  </div>

                  {/* SVG Engagement Chart */}
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-semibold text-white">Campaign Conversion Trend</span>
                      <span className="text-[9px] text-surface-400">May 19 - May 25</span>
                    </div>
                    <div className="h-16 w-full flex items-end">
                      <svg className="w-full h-full" viewBox="0 0 300 64" fill="none" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#667eea" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#667eea" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M 0 45 Q 30 25 60 38 T 120 18 T 180 32 T 240 10 T 300 8 L 300 64 L 0 64 Z"
                          fill="url(#chartGrad)"
                        />
                        <path
                          d="M 0 45 Q 30 25 60 38 T 120 18 T 180 32 T 240 10 T 300 8"
                          stroke="#667eea"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <circle cx="240" cy="10" r="3" fill="#a855f7" />
                        <circle cx="300" cy="8" r="3" fill="#667eea" />
                      </svg>
                    </div>
                  </div>

                  {/* Live Campaign Status */}
                  <div className="p-3 bg-primary-950/40 border border-primary-500/20 rounded-xl space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                        <span className="font-semibold text-white">Summer Launch Campaign</span>
                      </div>
                      <span className="text-[9px] text-amber-400 font-medium">SENDING</span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5">
                        <div className="h-full rounded-full bg-linear-to-r from-primary-500 to-accent-500 w-[74%]" />
                      </div>
                      <div className="flex justify-between text-[8px] text-surface-400">
                        <span>35,705 / 48,250 sent</span>
                        <span>74% Complete</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Log Footer */}
                <div className="border-t border-white/5 pt-3 mt-3 flex items-center justify-between text-[9px] text-surface-400">
                  <div className="flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-emerald-400" />
                    <span>SMTP Pools: AWS SES (70%) & SendGrid (30%) Active</span>
                  </div>
                  <span>Workspace isolated</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Revamped Bento Grid Features Section (Section 2) */}
      <section id="features" className="py-24 px-6 bg-white border-y border-surface-200/50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-surface-900">
              A complete engine, <span className="gradient-text bg-linear-to-r from-primary-600 to-accent-500">curated for builders</span>
            </h2>
            <p className="text-surface-500 text-sm mt-3 leading-relaxed">
              Every detail is engineered to support professional workflows, multi-client routing, and absolute database separation.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Card 1: Double Width - Multi-Tenancy Isolation */}
            <div className="md:col-span-2 p-8 rounded-3xl border border-surface-200 bg-surface-50/50 flex flex-col justify-between overflow-hidden relative group hover:border-primary-300 transition-all duration-300 text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-md shadow-primary-500/10">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-surface-900">Isolated Client Workspaces</h3>
                <p className="text-xs text-surface-500 max-w-md leading-relaxed">
                  Keep your client accounts strictly isolated. Custom SMTP settings, unique contact segmentations, reusable templates, and role-based workspace permissions protect client privacy.
                </p>
              </div>

              {/* Visual mini-diagram inside Bento */}
              <div className="mt-8 pt-6 border-t border-surface-200 flex flex-wrap gap-3">
                <div className="px-4 py-2 rounded-xl bg-white border border-surface-200 text-xs font-bold text-primary-700 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500" /> Isolated Client DBs
                </div>
                <div className="px-4 py-2 rounded-xl bg-white border border-surface-200 text-xs font-bold text-emerald-700 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Isolated Campaigns
                </div>
                <div className="px-4 py-2 rounded-xl bg-white border border-surface-200 text-xs font-bold text-amber-700 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Custom Client SMTP
                </div>
              </div>
            </div>

            {/* Bento Card 2: Single Width - SMTP Routing */}
            <div className="p-8 rounded-3xl border border-surface-200 bg-white flex flex-col justify-between hover:border-primary-300 transition-all duration-300 text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-accent-500 to-primary-500 flex items-center justify-center text-white shadow-md shadow-accent-500/10">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-surface-900">Flexible SMTP Pools</h3>
                <p className="text-xs text-surface-500 leading-relaxed">
                  Avoid IP pool blacklists by balancing emails. Seamlessly route campaigns dynamically through AWS SES, Mailgun, SendGrid, or custom SMTP configurations.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <span className="text-[10px] font-bold bg-surface-100 text-surface-600 px-3 py-1.5 rounded-lg">SES</span>
                <span className="text-[10px] font-bold bg-surface-100 text-surface-600 px-3 py-1.5 rounded-lg">Mailgun</span>
                <span className="text-[10px] font-bold bg-surface-100 text-surface-600 px-3 py-1.5 rounded-lg">SendGrid</span>
              </div>
            </div>

            {/* Bento Card 3: Single Width - Redis Queue */}
            <div className="p-8 rounded-3xl border border-surface-200 bg-white flex flex-col justify-between hover:border-primary-300 transition-all duration-300 text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary-500 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-primary-500/10">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-surface-900">High-Volume Queue</h3>
                <p className="text-xs text-surface-500 leading-relaxed">
                  High-throughput delivery queues powered by Redis and BullMQ. Automatically handles concurrency limits, SMTP retry policies, and live analytics.
                </p>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg w-max mt-6">
                Active Queue Monitor
              </span>
            </div>

            {/* Bento Card 4: Double Width - Live Tracking Engine */}
            <div className="md:col-span-2 p-8 rounded-3xl border border-surface-200 bg-surface-50/50 flex flex-col justify-between overflow-hidden hover:border-primary-300 transition-all duration-300 text-left">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500 to-accent-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/10">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-surface-900">Per-Link Telemetry</h3>
                <p className="text-xs text-surface-500 max-w-md leading-relaxed">
                  Every click, email open, bounce, and GDPR unsubscribe triggers immediate telemetry hooks. Access visual metrics instantly in a clean analytics workspace dashboard.
                </p>
              </div>

              {/* Progress visual inside Bento */}
              <div className="mt-8 space-y-3">
                <div className="flex justify-between text-[11px] text-surface-500 font-bold">
                  <span>Average campaign click engagement rate</span>
                  <span className="text-primary-700">42.6% (Exceeds Target)</span>
                </div>
                <div className="h-3 w-full bg-surface-200 rounded-full overflow-hidden p-0.5">
                  <div className="h-full rounded-full bg-linear-to-r from-primary-500 to-accent-500 w-[78%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Feature Demo */}
      <section id="demo" className="py-24 px-6 relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6 text-left">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-surface-900 leading-tight">
              Interactive <span className="gradient-text">Engine Preview</span>
            </h2>
            <p className="text-surface-500 leading-relaxed text-base">
              Explore how MailWave manages complex email campaign tasks dynamically. Select a module to preview the visual dashboard results.
            </p>

            <div className="space-y-3 pt-4">
              {(Object.keys(demoTabs) as Array<keyof typeof demoTabs>).map((tabKey) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    activeTab === tabKey
                      ? 'border-primary-200 bg-primary-50/50 shadow-xs'
                      : 'border-surface-200 bg-white hover:border-primary-200'
                  }`}
                >
                  <p className="text-sm font-bold text-surface-900">{demoTabs[tabKey].title}</p>
                  <p className="text-xs text-surface-500 mt-1">{demoTabs[tabKey].description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 h-[360px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {demoTabs[activeTab].component}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-white border-t border-surface-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-surface-900">
              Simple, <span className="gradient-text">flexible pricing</span>
            </h2>
            <p className="text-surface-500 text-lg mb-8">Choose the plan that suits your sending requirements.</p>

            {/* Toggle switch */}
            <div className="inline-flex items-center gap-3 bg-surface-100 p-1.5 rounded-full border border-surface-200">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${!isAnnual ? 'bg-white text-surface-900 shadow-xs' : 'text-surface-500'}`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${isAnnual ? 'bg-white text-surface-900 shadow-xs' : 'text-surface-500'}`}
              >
                Annual Billing <span className="bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded text-[10px]">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Free Starter',
                price: 0,
                desc: 'Perfect for small side projects and workspace sandbox evaluation.',
                features: ['1 Workspace Instance', 'Up to 500 total contacts', '1,000 sent emails/mo', 'Default MailWave SMTP', 'Email Support']
              },
              {
                name: 'Pro Workspace',
                price: isAnnual ? 39 : 49,
                desc: 'Complete solution for growing production campaign projects.',
                features: ['Unlimited contacts & lists', '50,000 sent emails/mo', 'Bring your custom SMTP', 'Dynamic Handlebars variables', 'Priority Email Support'],
                popular: true
              },
              {
                name: 'Agency Scale',
                price: isAnnual ? 119 : 149,
                desc: 'Designed for agencies managing dynamic multi-client setups.',
                features: ['Unlimited workspace instances', 'Unlimited contacts & lists', '500,000 sent emails/mo', 'Dynamic delivery load balancing', '24/7 Priority Support']
              }
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 text-left ${
                  plan.popular
                    ? 'border-primary-300 shadow-xl shadow-primary-500/5 bg-primary-50/10'
                    : 'border-surface-200 bg-white hover:border-primary-200'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-linear-to-r from-primary-500 to-accent-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-surface-900">{plan.name}</h3>
                  <p className="text-xs text-surface-500 mt-2">{plan.desc}</p>
                  <div className="my-6">
                    <span className="text-4xl font-extrabold text-surface-900">${plan.price}</span>
                    <span className="text-xs text-surface-500"> / month</span>
                  </div>
                  <div className="h-[1px] bg-surface-100 my-6" />
                  <ul className="space-y-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-xs text-surface-600">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/register"
                  className={`w-full py-3.5 rounded-xl text-xs font-semibold text-center mt-8 transition-all ${
                    plan.popular
                      ? 'bg-linear-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/25'
                      : 'bg-surface-100 text-surface-700 hover:bg-surface-200'
                  }`}
                >
                  Select Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-surface-200/80 bg-surface-50/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg gradient-text tracking-tight">MailWave</span>
          </div>
          <p className="text-xs text-surface-400">© 2025 MailWave. Built with ❤️ for absolute performance.</p>
        </div>
      </footer>
    </div>
  );
}
