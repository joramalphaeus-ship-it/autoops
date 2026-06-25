/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Download, 
  FileText, 
  Zap, 
  ShieldCheck, 
  AlertCircle,
  HelpCircle,
  Play,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PublicLandingPageProps {
  currentPlan: 'Free' | 'Pro' | 'Business';
  filesUsed: number;
  onUpgrade: (plan: 'Free' | 'Pro' | 'Business') => void;
  onIncrementFile: () => void;
  openUpgradeModal: () => void;
}

export default function PublicLandingPage({
  currentPlan,
  filesUsed,
  onUpgrade,
  onIncrementFile,
  openUpgradeModal
}: PublicLandingPageProps) {
  // Upload & Cleaning Simulator
  const [dragActive, setDragActive] = useState(false);
  const [cleaningState, setCleaningState] = useState<'idle' | 'uploading' | 'cleaning' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);
  const [filename, setFilename] = useState('');
  const [cleaningLogs, setCleaningLogs] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const limitReached = currentPlan === 'Free' && filesUsed >= 5;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (limitReached) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      startCleaningProcess(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (limitReached) return;
    if (e.target.files && e.target.files[0]) {
      startCleaningProcess(e.target.files[0].name);
    }
  };

  const startCleaningProcess = (name: string) => {
    setFilename(name);
    setCleaningState('uploading');
    setProgress(0);
    setCleaningLogs(['Reading file streaming markers...', 'Establishing standard SSL channel...']);

    // Simulate upload and cleaning lifecycle
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);
      
      if (currentProgress === 40) {
        setCleaningState('cleaning');
        setCleaningLogs(prev => [
          ...prev,
          'Decoding byte alignments and structural markers...',
          'Standardizing row keys to snake_case...',
          'Trimming leading/trailing whitespace fields...',
          'Validating structural integrity limits...'
        ]);
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setCleaningState('completed');
        setCleaningLogs(prev => [...prev, 'Verification matrix completed successfully. Ready for download.']);
        // Increment credit usage
        onIncrementFile();
      }
    }, 150);
  };

  const triggerPicker = () => {
    if (limitReached) return;
    fileInputRef.current?.click();
  };

  const resetUploader = () => {
    setCleaningState('idle');
    setFilename('');
    setProgress(0);
    setCleaningLogs([]);
  };

  const simulateDownload = () => {
    // Generate dummy downloadable content link
    const element = document.createElement("a");
    const file = new Blob([`cleaned_header_1,cleaned_header_2,cleaned_header_3\ndata_row_1,data_row_2,data_row_3`], {type: 'text/csv'});
    element.href = URL.createObjectURL(file);
    element.download = `fixed_${filename || 'clean_output.csv'}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-[#0a0a0a] text-slate-100 min-h-screen relative font-sans selection:bg-blue-600 selection:text-white" id="public-landing">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 py-12 relative z-15">
        
        {/* HERO SECTION */}
        <section className="text-center pt-20 pb-16 max-w-3xl mx-auto" id="landing-hero">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-semibold mb-6 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" /> High-Performance CSV Engine
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6"
          >
            Free CSV Cleaner <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">& Excel Fixer</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Instantly format, repair, and optimize unstructured CSV spreadsheets. Strip whitespace, standardize columns, and fix compliance failures within seconds.
          </motion.p>
        </section>

        {/* DATA UTILITY CORE: SIMULATED CLEANER INTERACTIVE TOOL */}
        <section className="max-w-3xl mx-auto mb-20" id="landing-action">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className={`border rounded-2xl p-8 bg-[#111111] backdrop-blur relative overflow-hidden transition-all duration-300 ${
              limitReached 
                ? 'border-rose-950 shadow-lg shadow-rose-950/10' 
                : dragActive 
                  ? 'border-blue-500 bg-blue-950/5 ring-2 ring-blue-500/20' 
                  : 'border-slate-800 hover:border-slate-700 shadow-xl'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {/* Limit Warning Overlay/Tooltip if exceeded */}
            {limitReached && (
              <div className="mb-6 p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-300 flex items-start gap-3 text-xs leading-normal">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold text-rose-200 block mb-0.5">Free Subscription Cap Reached</strong>
                  <span>You have used your 5 free files this month. Upgrade to Pro/Business right now to resolve this allocation roadblock instantly.</span>
                </div>
              </div>
            )}

            {/* State: Idle / File Drop Area */}
            {cleaningState === 'idle' && (
              <div className="text-center py-12 flex flex-col items-center justify-center">
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
                  limitReached ? 'bg-rose-500/10 text-rose-400' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  <Upload className="w-8 h-8" />
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2">
                  {limitReached ? 'Uploader Blocked' : 'Drag, Drop or Click to Fix'}
                </h3>
                
                <p className="text-xs text-slate-500 mb-8 max-w-md">
                  Upload raw table spreadsheets (.csv format supported up to 20MB files securely).
                </p>

                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".csv"
                  className="hidden"
                  disabled={limitReached}
                />

                <button
                  type="button"
                  onClick={triggerPicker}
                  disabled={limitReached}
                  className={`py-3.5 px-8 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 cursor-pointer shadow-lg active:scale-98 flex items-center gap-2 ${
                    limitReached 
                      ? 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/10'
                  }`}
                  title={limitReached ? "Monthly credit limit reached. Please upgrade to load files." : undefined}
                >
                  Choose Your CSV File
                  <ArrowRight className="w-4 h-4 font-bold" />
                </button>
              </div>
            )}

            {/* State: Processing (Uploading or Cleaning) */}
            {(cleaningState === 'uploading' || cleaningState === 'cleaning') && (
              <div className="py-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                    <span className="text-xs font-bold font-mono tracking-tight text-blue-400 text-left uppercase">
                      {cleaningState === 'uploading' ? 'Streaming CSV...' : 'Formatting Columns & Stripping Anomalies...'}
                    </span>
                  </div>
                  <span className="text-sm font-bold font-mono text-white">{progress}%</span>
                </div>

                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden mb-8">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300" 
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Secure Console Simulation Logs */}
                <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 font-mono text-[10px] text-slate-400 space-y-1.5 h-36 overflow-y-auto text-left leading-normal scrollbar-thin">
                  {cleaningLogs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-blue-500 shrink-0">▸</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* State: Completed / Ready for Download */}
            {cleaningState === 'completed' && (
              <div className="text-center py-8">
                <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-7 h-7 animate-bounce" />
                </div>

                <h3 className="text-lg font-bold text-white mb-1">CSV File Fully Sanitized</h3>
                <p className="text-xs text-slate-400 mb-6 font-mono font-medium">{filename}</p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={simulateDownload}
                    className="w-full sm:w-auto py-3 px-8 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-xs tracking-wide text-white transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/10"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Fixed CSV File
                  </button>
                  <button
                    type="button"
                    onClick={resetUploader}
                    className="w-full sm:w-auto py-3 px-6 rounded-xl bg-slate-800 hover:bg-slate-750 font-semibold text-xs text-slate-300 hover:text-white transition-all active:scale-98 cursor-pointer border border-slate-700/40"
                  >
                    Clean Another File
                  </button>
                </div>
                
                <p className="text-[10px] text-slate-500 mt-4">
                  Account File balance: <b className="text-slate-400 font-mono">{filesUsed} / {currentPlan === 'Free' ? '5' : 'Unlimited'}</b> files processed.
                </p>
              </div>
            )}
          </motion.div>
        </section>

        {/* 3-STEP PIPELINE DIVISION */}
        <section className="mb-24" id="landing-guide">
          <div className="text-center max-w-sm mx-auto mb-12">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white font-sans">
              Three Steps to Secure Clean Data
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#111111]/80 border border-slate-900 rounded-xl p-6 shadow-sm">
              <span className="text-xs font-bold text-blue-500 font-mono uppercase bg-blue-500/10 px-2.5 py-1 rounded">Step 01</span>
              <h4 className="text-sm font-extrabold text-white mt-4 mb-2">Upload Raw Sheet</h4>
              <p className="text-xs text-slate-400 leading-normal">
                Drop your unformatted csv or raw spreadsheet file into our browser uploader. Files never leave your local workspace storage.
              </p>
            </div>
            
            <div className="bg-[#111111]/80 border border-slate-900 rounded-xl p-6 shadow-sm">
              <span className="text-xs font-bold text-blue-500 font-mono uppercase bg-blue-500/10 px-2.5 py-1 rounded">Step 02</span>
              <h4 className="text-sm font-extrabold text-white mt-4 mb-2">Automated Sanitization</h4>
              <p className="text-xs text-slate-400 leading-normal">
                Our FastAPI engine standardizes all header columns with raw snake_case constraints, stripping blank cells and fixing whitespaces.
              </p>
            </div>

            <div className="bg-[#111111]/80 border border-slate-900 rounded-xl p-6 shadow-sm">
              <span className="text-xs font-bold text-blue-500 font-mono uppercase bg-blue-500/10 px-2.5 py-1 rounded">Step 03</span>
              <h4 className="text-sm font-extrabold text-white mt-4 mb-2">Download Formatted Work</h4>
              <p className="text-xs text-slate-400 leading-normal">
                Instantly pull down your fully structured, zero-anomaly database compatible sheet ready for standard SQL pipelines.
              </p>
            </div>
          </div>
        </section>

        {/* PRICING PLANS */}
        <section className="py-12 border-t border-slate-900" id="landing-pricing">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              Pricing Options
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans mt-4">
              Select Your Processing Capacity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Free Card */}
            <div className={`p-6 sm:p-8 rounded-2xl bg-[#0f0f0f] border flex flex-col justify-between relative transition-all duration-200 ${
              currentPlan === 'Free' 
                ? 'border-blue-500 bg-gradient-to-b from-[#111522] to-[#0f0f0f] shadow-lg shadow-blue-500/5' 
                : 'border-slate-900 hover:border-slate-800'
            }`}>
              {currentPlan === 'Free' && (
                <span className="absolute -top-3 right-6 bg-blue-600 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Active Plan
                </span>
              )}
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Free Utility</h3>
                <p className="text-xs text-slate-400 mt-2 min-h-8">Sufficient for casual spreadsheet cleanup and structural formatting.</p>
                
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">$0</span>
                  <span className="text-xs font-medium text-slate-500">/ forever</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-slate-900 pt-5 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>5 clean operations / month</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>In-memory schema parsing</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Max 20MB file limit boundary</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onUpgrade('Free')}
                  disabled={currentPlan === 'Free'}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all tracking-wider ${
                    currentPlan === 'Free' 
                      ? 'bg-slate-900 text-slate-400 border border-slate-800 cursor-not-allowed' 
                      : 'bg-slate-800 hover:bg-slate-750 text-white cursor-pointer'
                  }`}
                >
                  {currentPlan === 'Free' ? 'Current Free Tier' : 'Downgrade to Free'}
                </button>
              </div>
            </div>

            {/* Pro Card */}
            <div className={`p-6 sm:p-8 rounded-2xl bg-[#0f0f0f] border flex flex-col justify-between relative transition-all duration-200 ${
              currentPlan === 'Pro' 
                ? 'border-blue-500 bg-gradient-to-b from-[#111522] to-[#0f0f0f] shadow-lg shadow-blue-500/5' 
                : 'border-slate-900 hover:border-slate-800'
            }`}>
              {currentPlan === 'Pro' && (
                <span className="absolute -top-3 right-6 bg-blue-600 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Active Plan
                </span>
              )}
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Pro Accelerator</h3>
                <p className="text-xs text-slate-400 mt-2 min-h-8">Engineered for professionals requiring unrestricted automated document cleanup.</p>
                
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">$9</span>
                  <span className="text-xs font-medium text-slate-500">/ month</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-slate-900 pt-5 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><b className="text-white">Unlimited</b> clean operations</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Standard CSV pipeline logs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Priority task speed processing</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onUpgrade('Pro')}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all tracking-wider cursor-pointer ${
                    currentPlan === 'Pro' 
                      ? 'bg-slate-900 text-slate-400 border border-slate-800 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/10'
                  }`}
                  disabled={currentPlan === 'Pro'}
                >
                  {currentPlan === 'Pro' ? 'Your Active Plan' : 'Upgrade to Pro'}
                </button>
              </div>
            </div>

            {/* Business Card */}
            <div className={`p-6 sm:p-8 rounded-2xl bg-[#0f0f0f] border flex flex-col justify-between relative transition-all duration-200 ${
              currentPlan === 'Business' 
                ? 'border-blue-500 bg-gradient-to-b from-[#111522] to-[#0f0f0f] shadow-lg shadow-blue-500/5' 
                : 'border-slate-900 hover:border-slate-800'
            }`}>
              {currentPlan === 'Business' && (
                <span className="absolute -top-3 right-6 bg-blue-600 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Active Plan
                </span>
              )}
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Business API</h3>
                <p className="text-xs text-slate-400 mt-2 min-h-8">For organizations integrating raw telemetry webhooks with centralized API keys.</p>
                
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">$29</span>
                  <span className="text-xs font-medium text-slate-500">/ month</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-slate-900 pt-5 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>REST API & Custom webhook relays</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>HMAC authentication keys</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Underwritten uptime SLA support</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onUpgrade('Business')}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all tracking-wider cursor-pointer ${
                    currentPlan === 'Business' 
                      ? 'bg-slate-900 text-slate-400 border border-slate-800 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/10'
                  }`}
                  disabled={currentPlan === 'Business'}
                >
                  {currentPlan === 'Business' ? 'Your Active Plan' : 'Get Business API'}
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
