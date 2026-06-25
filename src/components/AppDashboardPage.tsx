/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Database, 
  Trash2, 
  Search, 
  Check, 
  RefreshCw,
  FolderOpen,
  ArrowRight,
  User,
  Zap,
  Layers,
  FileSpreadsheet,
  Download,
  Filter
} from "lucide-react";

interface AutomationLog {
  id: string;
  name: string;
  date: string;
  size: string;
  status: "Optimized" | "Verification Failed" | "Pending Reset";
  creditsUsed: number;
}

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Optimized" | "Verification Failed" | "Pending Reset">("All");
  const [userCreditsUsed, setUserCreditsUsed] = useState(1);
  const userCreditLimit = 2; // free tier limit

  const recentHistory: AutomationLog[] = [
    {
      id: "LOG_8953",
      name: "system_telemetry_jan_v2.csv",
      date: "2026-06-13 18:42",
      size: "4.2 MB",
      status: "Optimized",
      creditsUsed: 1,
    },
    {
      id: "LOG_5512",
      name: "financial_transactions_q1_raw.csv",
      date: "2026-06-11 10:15",
      size: "18.3 MB",
      status: "Optimized",
      creditsUsed: 1,
    },
    {
      id: "LOG_2041",
      name: "server_latency_audit_schema.csv",
      date: "2026-06-09 23:05",
      size: "820 KB",
      status: "Verification Failed",
      creditsUsed: 0,
    },
    {
      id: "LOG_1102",
      name: "user_metrics_sandbox_test.csv",
      date: "2026-06-05 08:33",
      size: "2.1 MB",
      status: "Optimized",
      creditsUsed: 1,
    }
  ];

  // Filter list based on search term & status category
  const filteredLogs = recentHistory.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchTerm.toLowerCase()) || log.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || log.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans relative overflow-x-hidden rounded-2xl border border-slate-900 shadow-2xl">
      
      {/* BACKGROUND FLOATING GRADIENT */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* SECURE WORKSPACE NAVBAR */}
      <header className="border-b border-slate-900 bg-slate-900/50 backdrop-blur px-6 py-4 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center shadow-md">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-white font-sans">Workspace Console</span>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-300 font-bold px-2 py-0.5 rounded uppercase">DEV_PROD</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* User profile details badge layout */}
          <div className="bg-slate-950 border border-slate-850 p-2 rounded-xl flex items-center gap-3.5 pr-4">
            <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-xs font-bold text-white block -mb-0.5">Admin Developer</span>
              <span className="text-[9px] text-indigo-400 font-mono font-semibold uppercase tracking-wide">Free Tier Standard</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: VISUAL DASHBOARD SUMMARY METRICS */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* PROGRESS CARD LIMIT */}
          <div className="bg-[#0F1424] border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-3">
              <Zap className="w-4 h-4 text-indigo-400" />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider">Plan Credit Limit Control</span>
              <h3 className="text-lg font-bold text-white mt-1">Resource Consumption</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Free tier sandbox accounts are capped at 2 CSV automation executions. Upgrade to unlock limitless horizontal computing power.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-center gap-8 bg-slate-950 border border-slate-900 rounded-xl p-5">
              {/* Radial Progress Animation representation */}
              <div className="relative h-20 w-20 flex items-center justify-center">
                <svg className="absolute transform -rotate-90 w-full h-full">
                  <circle 
                    cx="40" 
                    cy="40" 
                    r="34" 
                    className="stroke-[#1E293B]" 
                    strokeWidth="6" 
                    fill="transparent" 
                  />
                  <circle 
                    cx="40" 
                    cy="40" 
                    r="34" 
                    className="stroke-indigo-500" 
                    strokeWidth="6" 
                    fill="transparent" 
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={(2 * Math.PI * 34) * (1 - userCreditsUsed / userCreditLimit)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-center font-mono">
                  <span className="text-xl font-bold text-white block -mb-1">{userCreditsUsed}</span>
                  <span className="text-[10px] text-slate-400">/ {userCreditLimit}</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-indigo-400 block">50% Meter Exceeded</span>
                <span className="text-[10px] text-slate-500 block font-sans">Resets in 16 days</span>
                <button
                  onClick={() => alert("Forwarded directly to pricing module!")}
                  className="mt-2 text-[10px] text-indigo-300 font-bold hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span className="font-sans">Request Full Upgrade</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* CLOUD STORAGE CONNECTIONS */}
          <div className="bg-[#0F1424] border border-slate-800 rounded-2xl p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider font-sans">Storage Sync Engines</span>
              </div>
              <h3 className="text-sm font-bold text-white">Configured Cloud Integrations</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">
                Seamlessly pipe automated, cleaned schemas directly into primary backend targets automatically upon job completion.
              </p>
            </div>

            <div className="space-y-3 mt-6">
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Supabase RLS Database</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono uppercase tracking-wider">Connected</span>
              </div>
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">FastAPI Pipeline Uploader</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono uppercase tracking-wider">Connected</span>
              </div>
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 flex items-center justify-between text-xs opacity-50">
                <span className="font-semibold text-slate-300">Google Cloud BigQuery</span>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono uppercase tracking-wider font-sans">No Sync</span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: RICH RECORD HISTORY TABLE LAYOUT */}
        <div className="lg:col-span-8 bg-[#0F1424] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[500px]">
          
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80 mb-6">
              <div>
                <h2 className="text-base font-bold text-white font-sans">Recent File Optimization History</h2>
                <p className="text-xs text-slate-400">Complete tracking list of all script executions, metrics sizes, and optimization triggers.</p>
              </div>

              {/* SEARCH & FILTERS CONTROLS */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-lg flex items-center gap-2 text-xs w-full sm:w-48">
                  <Search className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-0 outline-none text-slate-200 w-full focus:ring-0 text-[11px]"
                  />
                </div>

                <div className="bg-slate-950 border border-slate-850 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 text-xs">
                  <Filter className="w-3.5 h-3.5 text-slate-500" />
                  <select
                    value={filterStatus}
                    onChange={(e: any) => setFilterStatus(e.target.value)}
                    className="bg-transparent border-0 outline-none text-[11px] text-slate-300 font-medium cursor-pointer"
                  >
                    <option value="All" className="bg-[#0B0F19] text-slate-300">All</option>
                    <option value="Optimized" className="bg-[#0B0F19] text-slate-300">Optimized</option>
                    <option value="Verification Failed" className="bg-[#0B0F19] text-slate-300">Failed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* TABLE DESIGN FRAMEWORK */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 font-mono text-[10px] uppercase">
                    <th className="pb-3 font-semibold">Log ID</th>
                    <th className="pb-3 font-semibold">File Name</th>
                    <th className="pb-3 font-semibold">Upload Date</th>
                    <th className="pb-3 font-semibold text-center">Size</th>
                    <th className="pb-3 font-semibold text-center">Status</th>
                    <th className="pb-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <tr key={log.id} className="group hover:bg-slate-950/20 transition-all">
                        <td className="py-3.5 font-mono text-indigo-400 font-medium">{log.id}</td>
                        <td className="py-3.5">
                          <div className="flex items-center gap-2">
                            <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="font-semibold text-slate-200 truncate max-w-[120px] sm:max-w-[180px]" title={log.name}>
                              {log.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 text-slate-400 font-mono text-[11px]">{log.date}</td>
                        <td className="py-3.5 text-center text-slate-300 font-mono text-[11px]">{log.size}</td>
                        <td className="py-3.5 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                              log.status === "Optimized"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                                : "bg-rose-500/10 text-rose-400 border border-rose-500/10"
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${log.status === "Optimized" ? "bg-emerald-400" : "bg-rose-400"}`} />
                            {log.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            onClick={() => alert(`Simulating downloaded schema file: ${log.name}`)}
                            className="p-1 px-2 rounded bg-slate-900 border border-slate-850 hover:bg-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline text-[10px] font-mono leading-none">Get File</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-500 font-mono">
                        No automation logs discovered matching criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

          <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-450">
            <span>Displaying {filteredLogs.length} of {recentHistory.length} total records</span>
            <span className="font-mono">Security Check: SECURE CLIENT SUB-NET ACTIVATED</span>
          </div>

        </div>

      </div>

    </div>
  );
}
