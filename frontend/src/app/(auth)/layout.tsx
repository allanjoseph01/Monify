import React from 'react';
import { ShieldCheck, Zap, BarChart3, Globe, Sparkles } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen font-sans selection:bg-primary/30">
      {/* Left Panel - Brand (Desktop Only) */}
      <div className="relative hidden w-[42%] flex-col justify-start bg-[#1A2636] px-20 pt-20 pb-12 lg:flex overflow-hidden border-r border-white/5">
        {/* Decorative background elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] left-[-10%] w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10">
          <div className="mb-10 flex items-center gap-3 group cursor-default">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20 group-hover:rotate-12 transition-all duration-500">
              <span className="text-xl">💰</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white/90 bg-clip-text">
              Monify
            </span>
          </div>
          
          <div className="mb-10">
            <h1 className="text-5xl font-extrabold leading-[1.2] tracking-tight text-white">
              Master your money <br /> 
              <span className="text-accent underline underline-offset-8 decoration-accent/30 decoration-2">with AI-driven</span> <br />
              clarity.
            </h1>
            <p className="mt-6 text-white/50 text-sm max-w-xs leading-relaxed">
              Join 10,000+ users who have transformed their financial habits with Monify's intelligent insights.
            </p>
          </div>

          <div className="space-y-6 max-w-sm">
            <div className="flex items-start gap-5 group text-white">
              <div className="mt-1 rounded-xl bg-white/5 border border-white/10 p-2.5 shadow-inner group-hover:bg-white/10 group-hover:border-accent/30 transition-all duration-300">
                <ShieldCheck className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-base font-bold mb-1">Bank-grade security</p>
                <p className="text-xs text-white/40 leading-relaxed">Encrypted data protection with industry-standard protocols.</p>
              </div>
            </div>

            <div className="flex items-start gap-5 group text-white">
              <div className="mt-1 rounded-xl bg-white/5 border border-white/10 p-2.5 shadow-inner group-hover:bg-white/10 group-hover:border-accent/30 transition-all duration-300">
                <BarChart3 className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-base font-bold mb-1">Visual insights</p>
                <p className="text-xs text-white/40 leading-relaxed">Beautifully rendered spending patterns at your fingertips.</p>
              </div>
            </div>

            <div className="flex items-start gap-5 group text-white">
              <div className="mt-1 rounded-xl bg-white/5 border border-white/10 p-2.5 shadow-inner group-hover:bg-white/10 group-hover:border-accent/30 transition-all duration-300">
                <Zap className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-base font-bold mb-1">AI Anomalies</p>
                <p className="text-xs text-white/40 leading-relaxed">Intelligent alerts that spot unusual transactions instantly.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative AI Visualization Element */}
        <div className="mt-20 relative opacity-20 group-hover:opacity-30 transition-opacity">
          <div className="flex items-end gap-1.5 h-20">
            <div className="w-2 h-[40%] bg-white/20 rounded-t-full" />
            <div className="w-2 h-[60%] bg-white/20 rounded-t-full" />
            <div className="w-2 h-[50%] bg-white/40 rounded-t-full animate-bounce" />
            <div className="w-2 h-[80%] bg-primary rounded-t-full" />
            <div className="w-2 h-[30%] bg-white/20 rounded-t-full" />
            <div className="w-2 h-[90%] bg-accent rounded-t-full animate-pulse" />
            <div className="w-2 h-[55%] bg-white/20 rounded-t-full" />
          </div>
          <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
        </div>

        {/* Footer info */}
        <div className="absolute bottom-12 left-20 right-20 flex items-center justify-between text-[10px] text-white/10 uppercase tracking-[0.3em] font-bold">
          <span>Monify Premium Experience</span>
          <div className="flex gap-5">
            <Globe className="h-3 w-3" />
            <Sparkles className="h-3 w-3" />
          </div>
        </div>
      </div>

      {/* Right Panel - Forms */}
      <div className="relative flex flex-1 flex-col justify-center bg-[#F8FAFC] p-6 md:p-12 lg:p-16 overflow-hidden">
        {/* Subtle mesh gradient background */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-0 -left-4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 -right-4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-lg">
          <div className="bg-white/70 backdrop-blur-3xl p-10 md:p-14 rounded-[3rem] border border-white/60 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] transition-all duration-700">
            {children}
          </div>
        </div>

        {/* Support Link */}
        <div className="mt-10 text-center text-xs text-text-muted">
          Need help? <a href="#" className="text-primary hover:underline font-semibold transition-all">Contact Support</a>
        </div>
      </div>
    </div>
  );
}
