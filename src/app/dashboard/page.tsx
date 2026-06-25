/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  Trash2, 
  Download, 
  Zap, 
  User, 
  CheckCircle2, 
  AlertCircle,
  PlusCircle,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardHistoryRow {
  id: string;
  name: string;
  timestamp: string;
  size: string;
  status: 'Sanitized' | 'Irregular Format' | 'Quota Exceeded';
  creditsUsed: number;
}

interface UserDashboardProps {
  currentPlan: 'Free' | 'Pro' | 'Business';
  filesUsed: number;
  openUpgradeModal: () => void;
}

export default function UserDashboard({
  currentPlan,
  filesUsed,
  openUpgradeModal
}: UserDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Sanitized' | 'Irregular Format'>('All');

  const historyRows: DashboardHistoryRow[] = [
    {
      id: "LOG_995",
      name: "financial_transactions_raw.csv",
      timestamp: "2026-06-22 03:00",
      size: "2.4 MB",
      status: "Sanitized",
      creditsUsed: 1
    },
    {
      id: "LOG_912",
      name: "user_latency_metrics_dump.csv",
      timestamp: "2026-06-21 16:45",
      size: "840 KB",
      status: "Sanitized",
      creditsUsed: 1
    },
    {
      id: "LOG_884",
      name: "corrupted_spreadsheet_nulls.csv",
      timestamp: "2026-06-20 11:20",
      size: "1.2 MB",
      status: "Irregular Format",
      creditsUsed: 0
    },
    {
      id: "LOG_855",
      name: "weekly_telemetry_report_main.csv",
      timestamp: "2026-06-18 09:12",
      size: "5.6 MB",
      status: "Sanitized",
      creditsUsed: 1
    }
  ];

  const filteredRows = historyRows.filter(row => {
    const matchesSearch = row.name.toLowerCase().includes(searchQuery.toLowerCase()) || row.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'All' || row.status === filterType;
    return matchesSearch && matchesFilter;
  });

  const quotaLimit = currentPlan === 'Free' ? 5 : Infinity;
  const progressPercent = currentPlan === 'Free' ? Math.min(100, (filesUsed / 5) * 100) : 0;

  const handleDownloadDemo = (filename: string) => {
    const element = document.createElement("a");
    const file = new Blob([`cleaned_record_1,cleaned_record_2,cleaned_record_3\nrecovered_cell_a,recovered_cell_b,recovered_cell_c`], {type: 'text/csv'});
    element.href = URL.createObjectURL(file);
    element.download = `optimized_${filename}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-slate-100 font-sans" id="user-dashboard">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-900 pb-8 mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Welcome back</h1>
            <p className="text-xs text-slate-500 mt-1">Manage, clean, and download your secured CSV spreadsheets.</p>
          </div>

          <div className="flex items-center gap-3 bg-[#111] border border-slate-900 p-2.5 rounded-2xl pr-4">
            <div className="h-9 w-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-xs font-bold text-white block">Operator API</span>
              <span className="text-[10px] text-blue-400 font-mono font-bold uppercase tracking-wider">
                {currentPlan} Subscription
              </span>
            </div>
          </div>
        </div>

        {/* METRICS & CTAs BENTO ROW */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10">
          
          {/* USAGE RADIAL PATH LIMIT CARD */}
          <div className="bg-[#111] border border-slate-900 rounded-2xl p-6 md:col-span-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Zap className="w-4 h-4 text-blue-400" />
            </div>

            <div>
              <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest block mb-1">Monthly Files Allocated</span>
              <h2 className="text-lg font-black text-white">Usage Credit Meter</h2>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-xl">
                {currentPlan === 'Free' 
                  ? 'Free tier quotas provide 5 automated spreadsheet processes clean executions per month. Upgrade to eliminate limits completely.'
                  : `Your Pro / Business subscription level offers unlimited standard operations. Clean whatever volumes you need instantly without friction.`
                }
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-6 bg-black/40 border border-slate-900/50 rounded-xl p-4">
              <div className="relative h-16 w-16 flex items-center justify-center shrink-0">
                <svg className="absolute transform -rotate-90 w-full h-full">
                  <circle cx="32" cy="32" r="26" className="stroke-[#1a1a1a]" strokeWidth="5" fill="transparent" />
                  <circle 
                    cx="32" 
                    cy="32" 
                    r="26" 
                    className={filesUsed >= 5 && currentPlan === 'Free' ? "stroke-rose-500" : "stroke-blue-500"}
                    strokeWidth="5" 
                    fill="transparent" 
                    strokeDasharray={2 * Math.PI * 26}
                    strokeDashoffset={currentPlan === 'Free' ? (2 * Math.PI * 26) * (1 - filesUsed / 5) : 0}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-center font-mono">
                  <span className="text-base font-black text-white block">{filesUsed}</span>
                  <span className="text-[9px] text-slate-550 block">/ {currentPlan === 'Free' ? '5' : '∞'}</span>
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="text-xs text-slate-400 leading-normal block">
                  {currentPlan === 'Free' 
                    ? `You have consumed ${filesUsed} out of your 5 monthly file clean allocations.` 
                    : `You are on an active, premium plan tier. Free restriction logs bypass is active.`
                  }
                </span>
                {currentPlan === 'Free' && (
                  <div className="h-1.5 w-full bg-slate-900 rounded-full mt-2.5 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${filesUsed >= 5 ? 'bg-rose-500' : 'bg-blue-500'}`} 
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ACTIVE CALL TO ACTION BANNER */}
          <div className="bg-gradient-to-br from-blue-950/20 via-[#111] to-[#111] border border-blue-900/20 rounded-2xl p-6 md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block mb-1">Upgrade Package</span>
              <h3 className="text-base font-extrabold text-white mt-1">Unlock Pro Power</h3>
              <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                Unlock automated multi-column filters, faster streaming queues, and unlimited CSV formatting.
              </p>
            </div>

            <button
              onClick={openUpgradeModal}
              className="w-full mt-8 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide shadow-lg shadow-blue-600/10 transition-all duration-200 cursor-pointer text-center"
            >
              Upgrade to Pro — $9/mo
            </button>
          </div>
        </div>

        {/* OPERATIONS RECENT FILES WORKFLOW SECTION */}
        <section className="bg-[#111] border border-slate-900 rounded-2xl p-6" id="dashboard-history">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <h3 className="text-base font-black text-white">Spreadsheet Optimization Logs</h3>
            
            {/* Live Actions Search & Category filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search file name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-black/40 border border-slate-900 placeholder:text-slate-600 text-xs text-slate-300 pl-9 py-2 rounded-xl focus:outline-none focus:border-blue-700 w-full sm:w-48 font-sans transition-all"
                />
              </div>

              <div className="flex bg-black/40 border border-slate-900 rounded-xl p-0.5">
                {(['All', 'Sanitized', 'Irregular Format'] as const).map(tab => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterType(tab)}
                    className={`py-1.5 px-3.5 text-[10px] font-bold rounded-lg cursor-pointer transition-all ${
                      filterType === tab ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* TABLE LOG LIST */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-900 text-slate-500 font-mono text-[10px] uppercase font-bold">
                  <th className="pb-3 px-3">Transaction ID</th>
                  <th className="pb-3 px-3">File Name</th>
                  <th className="pb-3 px-3">Processed On</th>
                  <th className="pb-3 px-3">Size</th>
                  <th className="pb-3 px-3">Optimization State</th>
                  <th className="pb-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/50">
                {filteredRows.length > 0 ? (
                  filteredRows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-950/40 transition-colors">
                      <td className="py-4 px-3 font-mono font-bold text-slate-500">{row.id}</td>
                      <td className="py-4 px-3 font-bold text-slate-200">{row.name}</td>
                      <td className="py-4 px-3 text-slate-400 font-mono text-[11px]">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-slate-650" />
                          {row.timestamp}
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-400 font-mono text-[11px]">{row.size}</td>
                      <td className="py-4 px-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          row.status === 'Sanitized' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${row.status === 'Sanitized' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDownloadDemo(row.name)}
                          className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white cursor-pointer inline-flex items-center gap-1.5 transition-colors font-semibold pl-3 pr-3 text-[11px]"
                          title="Redownload clean file"
                        >
                          <Download className="w-3.5 h-3.5 text-blue-400" />
                          <span>Download</span>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-500 font-sans">
                      <AlertCircle className="w-8 h-8 text-slate-650 mx-auto mb-3" />
                      No matching csv sanitization histories found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
}
