"use client";

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  Tag,
  Search,
  BarChart3,
  Lightbulb,
  Heart,
  Shield,
  Zap,
  Cpu,
  ArrowRight,
  PieChart,
  Wallet,
  Sparkles
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function LandingPage() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-primary/20 overflow-x-hidden">
      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] rounded-full bg-accent/5 blur-[100px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
              <span className="text-xl">💰</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Monify</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <Link href="/signin">
              <Button variant="ghost" className="text-slate-600 hover:text-primary hover:bg-primary/5">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button className="rounded-full px-6 shadow-lg shadow-primary/25 hover:scale-105 transition-transform active:scale-95">
                Get Started
              </Button>
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-24 md:pb-32 overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Financial Intelligence</span>
            </div>
            <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-slate-900 md:text-7xl lg:text-8xl">
              Master your money, <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
                effortlessly.
              </span>
            </h1>
            <p className="mx-auto mb-12 max-w-2xl text-lg text-slate-600 md:text-xl leading-relaxed">
              Monify transforms your messy transactions into clear, actionable insights.
              Track, save, and grow your wealth with the power of AI.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-20">
              <Link href="/signup">
                <Button size="lg" className="h-14 rounded-full px-10 text-lg font-semibold shadow-xl shadow-primary/30 hover:scale-105 transition-transform">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 rounded-full px-10 text-lg font-medium border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-slate-50 transition-all">
                See it in action
              </Button>
            </div>
          </motion.div>

          {/* Hero Mockup Cards - Fixed Alignment */}
          <div className="relative mx-auto mt-4 max-w-5xl h-auto min-h-[400px] flex items-center justify-center">
            <motion.div
              style={{ y: y1 }}
              className="w-full perspective-[1000px]"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
                {/* Net Balance Card */}
                <motion.div
                  initial={{ opacity: 0, y: 50, rotateY: -10 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  whileHover={{ y: -10, rotateY: 5, scale: 1.02 }}
                  viewport={{ once: true }}
                  className="flex flex-col h-full rounded-3xl border border-white/50 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition-all"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-success/10 text-success">
                    <Wallet className="h-5 w-5" />
                  </div>
                  <div className="mb-1 text-sm font-semibold text-slate-400">Total Net Balance</div>
                  <div className="text-3xl font-bold tracking-tight text-slate-900">₹ 1,24,500.00</div>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-success">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10">
                      <TrendingUp className="h-3 w-3" />
                    </div>
                    <span>+12.5% this month</span>
                  </div>
                </motion.div>

                {/* Top Spending Card */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  viewport={{ once: true }}
                  className="flex flex-col h-full rounded-3xl border border-white/50 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition-all"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-danger/10 text-danger">
                    <PieChart className="h-5 w-5" />
                  </div>
                  <div className="mb-1 text-sm font-semibold text-slate-400">Main Expense Category</div>
                  <div className="text-2xl font-bold text-slate-900">Dining Out</div>
                  <div className="mt-2 text-xl font-medium text-danger">₹ 12,400.00</div>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "65%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="h-full bg-danger rounded-full"
                    />
                  </div>
                </motion.div>

                {/* Health Score Card */}
                <motion.div
                  initial={{ opacity: 0, y: 50, rotateY: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  whileHover={{ y: -10, rotateY: -5, scale: 1.02 }}
                  viewport={{ once: true }}
                  className="flex flex-col h-full rounded-3xl border border-white/50 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition-all"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div className="mb-1 text-sm font-semibold text-slate-400">Financial Health</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-primary">84</span>
                    <span className="text-lg font-bold text-success">Excellent</span>
                  </div>
                  <div className="mt-6 flex gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                      <div
                        key={i}
                        className={`h-6 w-full rounded-sm ${i <= 8 ? 'bg-primary' : 'bg-slate-100'}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section - Unique Bento Grid Design */}
      <section className="relative py-32 bg-slate-50 overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="container mx-auto px-6">
          <div className="mb-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl"
            >
              Everything you need, <br className="md:hidden" /> nothing you don't.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mx-auto max-w-2xl text-lg text-slate-600"
            >
              Powerful tools designed to give you complete control over your financial life without the complexity.
            </motion.p>
          </div>

          {/* Bento Grid Implementation */}
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 lg:gap-6">
            {/* Large Featured Card */}
            <motion.div
              whileHover={{ scale: 0.99 }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 md:p-12 text-white shadow-2xl group"
            >
              <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl transition-all group-hover:bg-primary/30" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                    <BarChart3 className="h-8 w-8" />
                  </div>
                  <h3 className="mb-4 text-3xl font-bold md:text-4xl text-white">Smart Financial Dashboard</h3>
                  <p className="max-w-md text-lg text-slate-400 leading-relaxed">
                    A beautiful, intuitive command center for your money. Track income, expenses, and net worth with real-time updates and interactive charts that tell your financial story.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
                  <div>
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Trends</div>
                    <div className="text-xl font-bold text-success">+₹24.5k this month</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Forecast</div>
                    <div className="text-xl font-bold text-primary">On track for savings</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Insights Card */}
            <motion.div
              whileHover={{ scale: 0.99 }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-[2rem] bg-white p-8 shadow-xl border border-slate-100 flex flex-col justify-between min-h-[300px]"
            >
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Search className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">AI Anomaly Detection</h3>
                <p className="text-slate-600">
                  Our neural engine spots unusual spending patterns instantly, helping you catch errors or fraud early.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
                Learn how it works <ArrowRight className="h-4 w-4" />
              </div>
            </motion.div>

            {/* Categories Card */}
            <motion.div
              whileHover={{ scale: 0.99 }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-[2rem] bg-primary p-8 text-white shadow-xl flex flex-col justify-between overflow-hidden relative min-h-[300px]"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Tag className="h-24 w-24 -rotate-12" />
              </div>
              <div className="relative z-10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white">
                  <Tag className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold">Custom Categories</h3>
                <p className="text-white/80">
                  Organize your life with intelligent, color-coded categorization that learns as you go.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Secondary Features Grid */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: "Spending Forecast", desc: "Predict future expenses with high accuracy based on historical data.", color: "bg-success/10 text-success" },
              { icon: Lightbulb, title: "Smart Suggestions", desc: "Get personalized tips on where you can cut back and save more effectively.", color: "bg-warning/10 text-warning" },
              { icon: Heart, title: "Health Score", desc: "A single, holistic metric that summarizes your entire financial wellbeing.", color: "bg-primary/10 text-primary" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="group rounded-[2rem] bg-white p-8 shadow-lg border border-slate-100 hover:border-primary/20 transition-all"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110 ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Modern Vertical Timeline */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">Your path to <br />financial freedom.</h2>
              <p className="mb-10 text-lg text-slate-600">
                We've simplified financial management into three easy steps. No spreadsheets, no stress, just clarity.
              </p>

              <div className="space-y-12">
                {[
                  { step: "01", title: "Connect and Sync", desc: "Create your account and securely log your transactions in real-time." },
                  { step: "02", title: "Analyze with AI", desc: "Our engine automatically categorizes and identifies patterns in your spending." },
                  { step: "03", title: "Grow Your Wealth", desc: "Use data-driven insights to optimize your budget and hit your savings goals faster." }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="mb-2 text-xl font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <div className="text-white text-center p-12">
                    <Zap className="h-20 w-20 mx-auto mb-6 opacity-50" />
                    <div className="text-2xl font-bold">Interactive Preview</div>
                    <div className="text-white/70 mt-2">See your financial growth in real-time</div>
                  </div>
                </div>
              </motion.div>
              <div className="absolute -top-10 -right-10 h-64 w-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -left-10 h-64 w-64 bg-accent/10 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner - Premium Look */}
      <section className="container mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[3rem] bg-primary px-8 py-20 text-center text-white shadow-2xl shadow-primary/30"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl tracking-tight">Ready to transform your <br />financial future?</h2>
            <p className="mb-10 text-xl text-white/80">
              Join thousands of users who have found financial clarity with Monify. Start today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="h-16 rounded-full px-10 text-xl font-bold bg-white text-primary hover:bg-slate-50 hover:scale-105 transition-all">
                  Get Started for Free
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
                <span className="text-sm">💰</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">Monify</span>
            </div>

            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-primary transition-colors">Contact Us</Link>
            </div>

            <div className="text-sm text-slate-400">
              © 2025 Monify. Made with <Heart className="inline h-3.5 w-3.5 text-danger fill-danger" /> for financial clarity.
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
