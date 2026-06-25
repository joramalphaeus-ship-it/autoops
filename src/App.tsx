/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  User, 
  Lock, 
  X, 
  Check, 
  Zap, 
  HelpCircle,
  HelpCircle as QuestionIcon
} from 'lucide-react';
import PublicLandingPage from './app/page';
import UserDashboard from './app/dashboard/page';
import ProtectedAdminConsole from './app/admin/page';

export default function App() {
  const [route, setRoute] = useState<'/' | '/dashboard' | '/admin'>(() => {
    // Sync initial route from pathname
    const path = window.location.pathname;
    if (path === '/dashboard') return '/dashboard';
    if (path === '/admin') return '/admin';
    return '/';
  });

  const [currentPlan, setCurrentPlan] = useState<'Free' | 'Pro' | 'Business'>('Free');
  const [filesUsed, setFilesUsed] = useState(2); // Start at mock 2 files processed
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  // Sync state router with history APIs
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/dashboard') setRoute('/dashboard');
      else if (path === '/admin') setRoute('/admin');
      else setRoute('/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (newRoute: '/' | '/dashboard' | '/admin') => {
    setRoute(newRoute);
    window.history.pushState(null, '', newRoute);
  };

  const handleUpgradePlan = (plan: 'Free' | 'Pro' | 'Business') => {
    setCurrentPlan(plan);
    setIsUpgradeModalOpen(false);
  };

  const incrementFilesUsed = () => {
    setFilesUsed(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white" id="main-app">
      
      {/* GLOBAL HIGH-FIDELITY Apple-style HEADER */}
      <header className="border-b border-slate-900 bg-black/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4" id="global-nav">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div 
            onClick={() => navigateTo('/')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white transition-transform group-hover:scale-105">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-sm font-black tracking-tight text-white font-sans uppercase">AutoOps Hub</span>
              <span className="text-[9px] text-slate-550 block font-mono font-bold tracking-widest -mt-0.5">V1.0-STANDALONE</span>
            </div>
          </div>

          {/* Navigation links mimicking separate App router structure */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => navigateTo('/')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                route === '/' 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/15' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              Public Landing
            </button>
            
            <button
              onClick={() => navigateTo('/dashboard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                route === '/dashboard' 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/15' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              My Dashboard
            </button>

            <button
              onClick={() => navigateTo('/admin')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 border ${
                route === '/admin' 
                  ? 'bg-red-500/10 text-red-400 border-red-500/25 font-bold' 
                  : 'text-slate-500 border-transparent hover:text-red-400 hover:bg-red-500/5'
              }`}
              title="Private Administrator Console"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Lockbox</span>
            </button>
          </nav>

        </div>
      </header>

      {/* RENDERED PAGE CONTENT PORTALS (TASK 1 & TASK 2) */}
      <main className="flex-1 flex flex-col justify-between" id="portal-viewport">
        <AnimatePresence mode="wait">
          {route === '/' && (
            <motion.div
              key="landing-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="w-full"
            >
              <PublicLandingPage 
                currentPlan={currentPlan}
                filesUsed={filesUsed}
                onUpgrade={handleUpgradePlan}
                onIncrementFile={incrementFilesUsed}
                openUpgradeModal={() => setIsUpgradeModalOpen(true)}
              />
            </motion.div>
          )}

          {route === '/dashboard' && (
            <motion.div
              key="dashboard-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="w-full"
            >
              <UserDashboard 
                currentPlan={currentPlan}
                filesUsed={filesUsed}
                openUpgradeModal={() => setIsUpgradeModalOpen(true)}
              />
            </motion.div>
          )}

          {route === '/admin' && (
            <motion.div
              key="admin-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="w-full"
            >
              <ProtectedAdminConsole />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* STATIC FOOTER */}
      <footer className="border-t border-slate-900 py-10 bg-black/40 text-center" id="global-footer">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© 2026 AutoOps Hub. Bank-grade CSV spreadsheet standardization engine. All telemetry isolated.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-slate-350">Privacy Standard</a>
            <a href="#terms" className="hover:text-slate-350">Service Level Agreement</a>
          </div>
        </div>
      </footer>

      {/* PLAN CHOICES UPGRADE MODAL DIALOG (TASK 2) */}
      <AnimatePresence>
        {isUpgradeModalOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm" id="upgrade-modal">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-md w-full bg-[#111] border border-slate-900 p-8 rounded-2xl shadow-2xl text-left"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsUpgradeModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">Plan Selection</span>
                <h3 className="text-lg font-black text-white mt-3">Select Subscription Level</h3>
                <p className="text-xs text-slate-500 mt-1">Upgrade your processing thresholds instantly to clear pipeline backlogs.</p>
              </div>

              {/* Tiers List */}
              <div className="space-y-3 mb-8">
                {/* Free plan Option */}
                <div 
                  onClick={() => handleUpgradePlan('Free')}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    currentPlan === 'Free'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-black border-slate-900 hover:border-slate-800 text-slate-300'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold font-sans">Free Standard Quota</h4>
                    <span className="text-[10px] text-slate-500 block">5 operations / month allowance</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black font-mono">$0</span>
                    {currentPlan === 'Free' ? <Check className="w-4 h-4 text-emerald-400" /> : <div className="w-4 h-4 rounded-full border border-slate-800" />}
                  </div>
                </div>

                {/* Pro plan Option */}
                <div 
                  onClick={() => handleUpgradePlan('Pro')}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    currentPlan === 'Pro'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-black border-slate-900 hover:border-slate-800 text-slate-300'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold font-sans flex items-center gap-1.5">
                      Pro Unlimited Choice
                      <Zap className="w-3 h-3 text-amber-500" />
                    </h4>
                    <span className="text-[10px] text-slate-500 block">Unlimited files, high priority queues</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black font-mono">$9</span>
                    {currentPlan === 'Pro' ? <Check className="w-4 h-4 text-emerald-400" /> : <div className="w-4 h-4 rounded-full border border-slate-800" />}
                  </div>
                </div>

                {/* Business plan Option */}
                <div 
                  onClick={() => handleUpgradePlan('Business')}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    currentPlan === 'Business'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-black border-slate-900 hover:border-slate-800 text-slate-300'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold font-sans">Business Webhooks API Core</h4>
                    <span className="text-[10px] text-slate-500 block">HMAC verified API endpoint access</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black font-mono">$29</span>
                    {currentPlan === 'Business' ? <Check className="w-4 h-4 text-emerald-400" /> : <div className="w-4 h-4 rounded-full border border-slate-800" />}
                  </div>
                </div>
              </div>

              {/* Dynamic Bottom notice */}
              <p className="text-[10px] text-center text-slate-550 bg-black p-3.5 rounded-xl border border-slate-900">
                ⚡ Selection triggers automatic database schema update and immediately resets credit consumption thresholds. Cancellable anytime.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
