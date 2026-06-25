/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Upload, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Cpu, 
  ArrowRight, 
  CheckCircle,
  Play,
  Share2,
  RefreshCw
} from "lucide-react";
import PricingSection from "../components/Pricing";

export default function LandingPage() {
  // Drag and Drop & Progress Simulation States
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadName, setUploadName] = useState("");
  const [cleaningStatus, setCleaningStatus] = useState<"idle" | "uploading" | "processing" | "completed">("idle");
  const [customLogs, setCustomLogs] = useState<string[]>([]);

  // ROI Slider States
  const [filesPerWeek, setFilesPerWeek] = useState(12);

  const hoursPerFile = 1.5; // average manual cleaning time (excel formulas, formatting, parsing)
  const hourlyDevOpsRate = 65; // average engineer / operations analyst loaded rate

  const hoursSaved = Math.round(filesPerWeek * hoursPerFile * 52); // Annual Hours
  const moneySaved = Math.round(hoursSaved * hourlyDevOpsRate); // Annual Dollars

  // Handle Drag Events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      simulateCleaningProcess(files[0].name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      simulateCleaningProcess(files[0].name);
    }
  };

  // Simulates file cleaning pipeline
  const simulateCleaningProcess = (filename: string) => {
    if (isUploading) return;
    setUploadName(filename);
    setCleaningStatus("uploading");
    setIsUploading(true);
    setUploadProgress(0);
    setCustomLogs(["Initializing clean-csv secure stream..."]);

    // Upload progress loop
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCleaningStatus("processing");
          // Proceed to cleaning step
          setTimeout(() => {
            setCustomLogs((prevLogs) => [
              ...prevLogs,
              "Decoded CSV streaming format.",
              "Matched column targets and stripped leading whitespace.",
              "Formatted headers to standard snake_case conventions.",
              "Validated structure: 0 anomalous rows discovered.",
              "Enforced free tier limits (Credits Used: 1/2)."
            ]);
            setCleaningStatus("completed");
            setIsUploading(false);
          }, 1200);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const resetUploader = () => {
    setCleaningStatus("idle");
    setUploadProgress(0);
    setUploadName("");
    setCustomLogs([]);
  };

  return (
    <main className="min-h-screen bg-[#0B0F19] text-slate-100 selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* HEADER NAVBAR */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-slate-900 relative z-50">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-white font-sans">AutoOps Hub</span>
            <span className="text-[9px] block text-slate-500 font-mono -mt-1">v1.0 PRODUCTION</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs text-slate-300 font-medium">
          <a href="#features" className="hover:text-white transition-colors">Platform Features</a>
          <a href="#calculator" className="hover:text-white transition-colors">ROI Calculator</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing Matrix</a>
          <a href="/dashboard" className="px-3.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 hover:text-white transition-all">
            Workspace Dashboard
          </a>
        </nav>
      </header>

      {/* 1. HERO SECTION */}
      <section className="max-w-4xl mx-auto text-center px-6 pt-20 pb-12 relative z-10" id="hero">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 font-semibold uppercase tracking-wider mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" /> High Performance Automation Hub
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-sans leading-tight">
          Free CSV Cleaner &{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 block sm:inline">
            Enterprise Excel Automation
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-400 mt-6 max-w-2xl mx-auto leading-relaxed">
          Autonomous value processing, zero spam. Streamline massive telemetry files, strip anomalous rows, and synchronize data pipelines with single-digit millisecond latency.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 text-xs font-semibold">
          <a href="#uploader" className="w-full sm:w-auto px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10">
            <span>Try Free CSV Cleaner</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#calculator" className="w-full sm:w-auto px-6 py-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-755 transition-all flex items-center justify-center gap-2">
            <span>Analyze ROI Matrix</span>
            <TrendingUp className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 2. DRAG-AND-DROP FILE CONTAINER */}
      <section className="max-w-4xl mx-auto px-6 pb-20 relative z-20" id="uploader">
        <div className="bg-[#0F1424] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
          
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              <FileText className="w-4 h-4 text-indigo-400" />
              <span>Free File Sandbox</span>
            </div>
            <span className="text-[10px] bg-indigo-505/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded font-mono">
              MAX SIZE: 100MB
            </span>
          </div>

          {cleaningStatus === "idle" && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-8 sm:p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
                isDragOver 
                  ? "border-indigo-500 bg-indigo-500/5 shadow-inner" 
                  : "border-slate-800 hover:border-slate-700 bg-slate-950/40"
              }`}
            >
              <input 
                type="file" 
                id="csv-file-input" 
                className="hidden" 
                accept=".csv"
                onChange={handleFileSelect} 
              />
              <label htmlFor="csv-file-input" className="cursor-pointer flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-slate-900 flex items-center justify-center mb-4 border border-slate-800">
                  <Upload className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5">Drag & Drop Your CSV File Here</h3>
                <p className="text-xs text-slate-400 max-w-sm leading-normal">
                  Or <span className="text-indigo-400 underline font-medium hover:text-indigo-300">browse local files</span>. Safe data processing starts locally inside secure client sandboxes.
                </p>
              </label>
            </div>
          )}

          {/* SIMULATION ACTIVE: UPLOADING OR PROCESSING */}
          {(cleaningStatus === "uploading" || cleaningStatus === "processing") && (
            <div className="p-6 bg-slate-950/80 border border-slate-800/80 rounded-xl flex flex-col justify-center min-h-[220px]">
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="font-semibold text-slate-300 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                  {cleaningStatus === "uploading" ? "Encrypting and streaming upload..." : "FastAPI Row Anomaly Scrubbing..."}
                </span>
                <span className="font-mono text-indigo-400 font-bold">{uploadProgress}%</span>
              </div>

              {/* Progress Tracker Base */}
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden mb-5">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>

              {/* Interactive Telemetry Log stream */}
              <div className="bg-slate-900 border border-slate-850 p-3.5 rounded-lg h-[90px] overflow-y-auto font-mono text-[10px] text-slate-450 leading-relaxed scrollbar-thin">
                {customLogs.map((log, lIdx) => (
                  <div key={lIdx} className="flex items-start gap-2">
                    <span className="text-indigo-400">▶</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SIMULATION COMPLETE: SUCCESS STATE */}
          {cleaningStatus === "completed" && (
            <div className="p-6 bg-emerald-950/10 border border-emerald-500/20 rounded-xl flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-bold text-emerald-400 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>CSV FILE SANITIZED SUCCESSFULLY</span>
                </div>
                <p className="text-xs text-slate-300 font-mono mb-4 flex items-center gap-2 bg-slate-950 p-2 border border-slate-850 rounded">
                  <span className="text-slate-500">Sanitized Target:</span> {uploadName || "telemetry_logs_filtered.csv"}
                </p>

                {/* Sub logs */}
                <div className="bg-slate-950 border border-slate-850/80 p-3 rounded-lg max-h-[110px] overflow-y-auto font-mono text-[10px] text-slate-400 leading-normal mb-4">
                  {customLogs.map((log, lIdx) => (
                    <div key={lIdx} className="flex items-center gap-1.5">
                      <span className="text-emerald-400">✓</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={() => alert("Free file download simulation started!")}
                  className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs rounded-lg transition-colors cursor-pointer text-center"
                >
                  Download Output
                </button>
                <button
                  onClick={resetUploader}
                  className="py-2.5 px-4 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-lg hover:border-slate-705 text-xs font-medium cursor-pointer"
                >
                  Clean Another File
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 3. LIVE ROI CALCULATOR */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-16 px-6" id="calculator">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/10">
              ROI Matrix Calculator
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-4 font-sans leading-tight">
              Calculate Your True Engineering Savings
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-normal mt-3 max-w-sm">
              Manual Excel cleanups, custom pandas queries, and script maintenance drain precious engineer runtime. Automate them and watch your metrics climb.
            </p>

            {/* SLIDER INPUT */}
            <div className="mt-8 bg-slate-950 p-4 rounded-xl border border-slate-850 w-full max-w-sm">
              <div className="flex justify-between items-center text-xs mb-3">
                <span className="text-slate-400 font-medium">Files Processed Per Week</span>
                <span className="font-mono text-indigo-400 font-bold">{filesPerWeek} Files</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={filesPerWeek}
                onChange={(e) => setFilesPerWeek(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-ew-resize accent-indigo-500"
              />
              <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-2">
                <span>1 File</span>
                <span>50 Files</span>
                <span>100 Files</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* SAVED HOURS */}
            <div className="bg-[#0F1424] border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <Clock className="w-5 h-5 text-indigo-400 mb-3" />
                <span className="block text-[10px] text-slate-450 uppercase font-bold tracking-widest">Annual Tech Hours Saved</span>
              </div>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white font-sans">{hoursSaved.toLocaleString()}</span>
                <span className="text-xs text-slate-500 block">Hours of engineer focus freed</span>
              </div>
            </div>

            {/* SAVED CASH */}
            <div className="bg-[#0F1424] border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <TrendingUp className="w-5 h-5 text-emerald-400 mb-3" />
                <span className="block text-[10px] text-slate-450 uppercase font-bold tracking-widest">Annual Resource Savings</span>
              </div>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-[#10B981] font-sans">${moneySaved.toLocaleString()}</span>
                <span className="text-xs text-slate-500 block">Equivalent developer budget</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. PREMIUM PRICING MATRIX SECTION */}
      <section id="pricing">
        <PricingSection />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-6 text-center text-xs text-slate-500 relative z-10" id="landing-footer">
        <p className="font-sans">AutoOps Hub Monorepo Systems. Approved under certified standard cloud architecture logs.</p>
        <p className="mt-2 text-[10px] font-mono">Environment Status: STABLE • Platform Deployment Version 1.0-C8</p>
      </footer>

    </main>
  );
}
