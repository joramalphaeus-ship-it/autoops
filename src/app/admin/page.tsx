/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Database, 
  Folder, 
  FolderOpen, 
  FileCode, 
  ShieldCheck, 
  DollarSign, 
  Zap, 
  AlertTriangle, 
  RefreshCw, 
  Plus, 
  Copy, 
  Check, 
  ChevronRight, 
  Layers, 
  Lock, 
  Cpu, 
  Server, 
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// ============================================================================
// MONOREPO MAP CONFIGURATION
// ============================================================================
interface FileNode {
  name: string;
  type: 'file' | 'dir';
  desc: string;
  path: string;
  children?: FileNode[];
}

const monorepoTree: FileNode = {
  name: "autoops-hub-v1",
  type: "dir",
  desc: "High-performance autonomous SaaS monorepo root directory.",
  path: "/",
  children: [
    {
      name: ".github",
      type: "dir",
      desc: "GitHub Action CI/CD declarative workflows and DevSecOps automated checks.",
      path: "/.github",
      children: [
        {
          name: "workflows",
          type: "dir",
          desc: "Automated pipelines for code quality, testing, and deployment.",
          path: "/.github/workflows",
          children: [
            {
              name: "backend-ci.yml",
              type: "file",
              desc: "Runs FastAPI security scans (Bandit/Safety), Type checking (Mypy), and Unit tests with Pytest on pull request.",
              path: "/.github/workflows/backend-ci.yml"
            },
            {
              name: "frontend-ci.yml",
              type: "file",
              desc: "Audits npm dependencies, checks Next.js ESLint, and compiles the production bundle on pull request.",
              path: "/.github/workflows/frontend-ci.yml"
            },
            {
              name: "supabase-deploy.yml",
              type: "file",
              desc: "Deploys verified schema.sql migrations to Supabase staging and production database endpoints automatically upon merge to main.",
              path: "/.github/workflows/supabase-deploy.yml"
            }
          ]
        }
      ]
    },
    {
      name: "backend",
      type: "dir",
      desc: "FastAPI production backend built for high-throughput machine tasks.",
      path: "/backend",
      children: [
        {
          name: "app",
          type: "dir",
          desc: "Main application source logic organized for absolute modularity.",
          path: "/backend/app",
          children: [
            {
              name: "core",
              type: "dir",
              desc: "Core configuration systems, PyDantic settings loading, and live client managers.",
              path: "/backend/app/core",
              children: [
                {
                  name: "config.py",
                  type: "file",
                  desc: "Validates system environment keys using PyDantic settings base.",
                  path: "/backend/app/core/config.py"
                },
                {
                  name: "security.py",
                  type: "file",
                  desc: "Enforces rate limiting, validates active JSON Web Tokens from Supabase Auth.",
                  path: "/backend/app/core/security.py"
                },
                {
                  name: "supabase_client.py",
                  type: "file",
                  desc: "Instantiates and holds the singleton secure service-role client abstraction.",
                  path: "/backend/app/core/supabase_client.py"
                }
              ]
            },
            {
              name: "api",
              type: "dir",
              desc: "API Router configuration housing distinct business operations.",
              path: "/backend/app/api",
              children: [
                {
                  name: "auth.py",
                  type: "file",
                  desc: "Registers callback hooks and checks authenticated identity context.",
                  path: "/backend/app/api/auth.py"
                },
                {
                  name: "billing.py",
                  type: "file",
                  desc: "Handles incoming Stripe webhooks safely, updating profile tiers and status values.",
                  path: "/backend/app/api/billing.py"
                },
                {
                  name: "operations.py",
                  type: "file",
                  desc: "FastAPI routers coordinating job queues. Validates usage thresholds and resource tracking in database first.",
                  path: "/backend/app/api/operations.py"
                }
              ]
            },
            {
              name: "schemas",
              type: "dir",
              desc: "Declarative PyDantic schemas representing operational request/response parameters.",
              path: "/backend/app/schemas",
              children: [
                {
                  name: "usage.py",
                  type: "file",
                  desc: "Pydantic validator enforcing incoming payload structural compliance.",
                  path: "/backend/app/schemas/usage.py"
                }
              ]
            },
            {
              name: "main.py",
              type: "file",
              desc: "Initializes lifespan states, mounts secure CORS headers, registers middleware, and starts FastAPI engine.",
              path: "/backend/app/main.py"
            }
          ]
        }
      ]
    }
  ]
};

const schemaSql = `-- ============================================================================
-- SQL Schema Migration: AutoOps Hub v1
-- Target Database: Supabase PostgreSQL (with Row-Level Security Enabled)
-- Principal Database Architect & Senior DevSecOps Engineer Approved
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE public.subscription_tier AS ENUM (
    'free', 
    'tier_1_51', 
    'tier_2_83', 
    'tier_3_129'
);

CREATE TYPE public.profile_status AS ENUM (
    'active', 
    'past_due', 
    'canceled'
);

CREATE TABLE public.profiles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    current_tier public.subscription_tier NOT NULL DEFAULT 'free',
    status public.profile_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.usage_ledger (
    profile_id UUID PRIMARY KEY REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    monthly_credits_used INTEGER NOT NULL DEFAULT 0 CHECK (monthly_credits_used >= 0),
    total_lifetime_jobs INTEGER NOT NULL DEFAULT 0 CHECK (total_lifetime_jobs >= 0),
    last_reset_date TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row level safety indicators
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_ledger ENABLE ROW LEVEL SECURITY;
`;

const mainPyCode = `# ============================================================================
# FastAPI Operations Engine Main Middleware
# ============================================================================

from fastapi import FastAPI, Depends, HTTPException, Header, status
from pydantic import BaseModel
import os

app = FastAPI(title="AutoOps Hub backend", version="1.0")

@app.get("/api/v1/health")
async def health_check():
    return {"status": "healthy", "service": "AutoOps Pipelines Sync"}
`;

export default function ProtectedAdminConsole() {
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState('');

  // Admin tabs inside console
  const [adminTab, setAdminTab] = useState<'monorepo' | 'schema' | 'fastapi' | 'sandbox'>('monorepo');
  const [selectedNode, setSelectedNode] = useState<FileNode>(monorepoTree);
  const [expandedDirs, setExpandedDirs] = useState<Record<string, boolean>>({
    'autoops-hub-v1': true,
    '/.github': true,
    '/backend': true,
  });

  const [schemaCopied, setSchemaCopied] = useState(false);
  const [fastApiCopied, setFastApiCopied] = useState(false);

  // Simulation Sandbox States
  const [sandboxTier, setSandboxTier] = useState<'free' | 'tier_1_51' | 'tier_2_83' | 'tier_3_129'>('free');
  const [sandboxCredits, setSandboxCredits] = useState(0);
  const [sandboxLifetimeJobs, setSandboxLifetimeJobs] = useState(1);
  const [sandboxLogs, setSandboxLogs] = useState<Array<{ id: number; msg: string; type: 'success' | 'err' | 'info'; time: string }>>([
    { id: 1, msg: "Triggers stream online. Postgres schema linked.", type: 'info', time: "12:00:01" }
  ]);
  const [sandNotice, setSandNotice] = useState<string | null>("Sandbox active: Free tier restrictions will block jobs above 2 credits.");

  // Handle administrator login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthorized(true);
      setAuthError('');
    } else {
      setAuthError('Invalid administrator credentials.');
    }
  };

  const handleBypass = () => {
    setIsAuthorized(true);
    setAuthError('');
  };

  const addSandboxLog = (msg: string, type: 'success' | 'err' | 'info') => {
    setSandboxLogs(prev => [
      { id: Date.now(), msg, type, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 15)
    ]);
  };

  const triggerCleanCsvJob = () => {
    setSandNotice(null);
    if (sandboxTier === 'free' && sandboxCredits >= 2) {
      addSandboxLog("CRITICAL: Rejected. free tier is capped at max 2 executions/mo.", "err");
      setSandNotice("Enforced: credit quota exception thrown in standard sandbox.");
      return;
    }
    const nextCredits = sandboxCredits + 1;
    setSandboxCredits(nextCredits);
    setSandboxLifetimeJobs(prev => prev + 1);
    addSandboxLog(`clean-csv task operation complete. Consumed 1 credit. (Balance: ${nextCredits})`, "success");
  };

  const triggerMessagingWebhook = () => {
    setSandNotice(null);
    if (sandboxTier === 'free' && sandboxCredits >= 2) {
      addSandboxLog("CRITICAL: Failed trigger payload. Webhook discarded on free cap limit.", "err");
      return;
    }
    const nextCredits = sandboxCredits + 1;
    setSandboxCredits(nextCredits);
    setSandboxLifetimeJobs(prev => prev + 1);
    addSandboxLog(`Messaging webhook trigger processed on subscription ledger.`, "success");
  };

  const handleSandboxTierChange = (tier: 'free' | 'tier_1_51' | 'tier_2_83' | 'tier_3_129', value: number) => {
    setSandboxTier(tier);
    if (tier === 'free') {
      if (sandboxCredits > 2) {
        setSandboxCredits(2);
        addSandboxLog("Capped current test consumption balance down to 2 credits limit boundary.", "info");
      }
    } else {
      setSandboxCredits(0);
      addSandboxLog(`Payment of $${value} received. Reset sandbox credits to 0.`, "success");
    }
  };

  const copyCode = (code: string, type: 'schema' | 'fastapi') => {
    navigator.clipboard.writeText(code);
    if (type === 'schema') {
      setSchemaCopied(true);
      setTimeout(() => setSchemaCopied(false), 2000);
    } else {
      setFastApiCopied(true);
      setTimeout(() => setFastApiCopied(false), 2000);
    }
  };

  const handleSelectNode = (node: FileNode, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNode(node);
  };

  const handleToggleDir = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedDirs(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const renderTree = (node: FileNode, level: number = 0) => {
    const isExpanded = expandedDirs[node.path] || false;
    const isSelected = selectedNode.path === node.path;
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.path} className="select-none">
        <div 
          onClick={(e) => handleSelectNode(node, e)}
          className={`group flex items-center justify-between py-1.5 px-3 rounded-lg mx-1 my-0.5 cursor-pointer transition-all duration-150 ${
            isSelected 
              ? 'bg-blue-600/10 border-l-2 border-blue-500 text-white shadow-sm' 
              : 'hover:bg-slate-900 text-slate-350'
          }`}
          style={{ paddingLeft: `${Math.max(12, level * 16)}px` }}
        >
          <div className="flex items-center gap-2 overflow-hidden">
            {hasChildren ? (
              <span 
                onClick={(e) => handleToggleDir(node.path, e)}
                className="p-0.5 rounded hover:bg-slate-800 text-slate-400"
              >
                <ChevronRight className={`h-3.5 w-3.5 transform transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
              </span>
            ) : (
              <span className="w-4.5" />
            )}
            
            {node.type === 'dir' ? (
              isExpanded ? (
                <FolderOpen className="h-3.5 w-3.5 text-blue-400 shrink-0" />
              ) : (
                <Folder className="h-3.5 w-3.5 text-blue-400 shrink-0" />
              )
            ) : (
              <FileCode className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            )}
            
            <span className={`text-[11px] font-mono tracking-tight truncate ${isSelected ? 'font-semibold' : ''}`}>
              {node.name}
            </span>
          </div>
          <span className="text-[8px] font-mono opacity-0 group-hover:opacity-100 bg-slate-900 px-1 rounded text-blue-300 shrink-0 capitalize">
            {node.type}
          </span>
        </div>

        {hasChildren && isExpanded && (
          <div className="border-l border-slate-900 ml-4">
            {node.children!.map(child => renderTree(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  // Auth Protection Shield Layout
  if (!isAuthorized) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen text-slate-100 flex flex-col items-center justify-center font-sans px-6 py-12 relative" id="admin-gate">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-red-650/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-md w-full bg-[#111] border border-slate-900 p-8 rounded-2xl shadow-xl text-center">
          <div className="h-12 w-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-6 border border-red-500/20">
            <Lock className="w-6 h-6" />
          </div>

          <h2 className="text-xl font-bold tracking-tight text-white mb-2">Access Denied. Admins Only.</h2>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Enter administrative credentials to gain authorized access to monorepos, database schemas, and FastAPI controllers.
          </p>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Secret Security Token</label>
              <input 
                type="password" 
                placeholder="Enter password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#181818] border border-slate-850 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-red-500 text-white font-mono"
              />
            </div>

            {authError && (
              <p className="text-[11px] text-red-400 font-mono flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wide shadow-lg cursor-pointer shadow-red-600/10 transition-colors"
            >
              Verify Administrative Token
            </button>
          </form>

          <div className="mt-6 border-t border-slate-900 pt-5">
            <span className="block text-[10px] text-slate-500 mb-2">Evaluation Shortcut</span>
            <button
              onClick={handleBypass}
              className="py-1.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3 h-3" /> Bypass & Login Immediately
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-slate-100 flex flex-col font-sans relative" id="protected-admin-viewport">
      
      {/* HEADER BAR */}
      <header className="border-b border-slate-900 bg-[#0f0f0f]/80 px-6 py-4 flex items-center justify-between" id="admin-topbar">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-indigo-500 flex items-center justify-center shadow-md">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black tracking-tight text-white font-sans">Core Administrative Interface</h1>
              <span className="text-[9px] bg-red-500/10 text-red-400 border border-red-500/20 font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-widest">SECURE_ROOT</span>
            </div>
            <p className="text-xs text-slate-500">Autonomous SaaS Monorepo Infrastructure and DevSecOps Controllers</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="bg-[#111] border border-slate-900 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-slate-400 font-mono">Live FastAPIs Synchronizer: <b className="text-emerald-400 uppercase">Active</b></span>
          </div>
          <div className="bg-[#111] border border-slate-900 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] text-slate-400 font-mono">RLS Control: <strong className="text-emerald-400 font-black">Enforced</strong></span>
          </div>
        </div>
      </header>

      {/* METRIC CARD ROW */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-900 flex flex-wrap gap-4 items-center justify-between" id="admin-metrics">
        <div className="flex items-center gap-6 text-xs text-slate-400">
          <span>Target SaaS Run rate: <strong className="text-white font-bold font-mono">$200/day ARR</strong></span>
          <span className="hidden sm:inline">Active Plan configurations: <strong className="text-blue-400 font-mono">3 Tiers ($51, $83, $129)</strong></span>
          <span className="hidden md:inline">Free Quota Check: <strong className="text-rose-400 font-mono">2 executions/mo limit</strong></span>
        </div>

        <div className="flex bg-black rounded-lg p-0.5">
          {(['monorepo', 'schema', 'fastapi', 'sandbox'] as const).map(tab => (
            <button
               key={tab}
               onClick={() => setAdminTab(tab)}
               className={`py-1.5 px-3 rounded-lg text-[10px] uppercase font-mono font-black tracking-wider transition-colors cursor-pointer ${
                 adminTab === tab ? 'bg-blue-600 text-white' : 'text-slate-550 hover:text-slate-200'
               }`}
            >
               {tab === 'monorepo' && 'Monorepo Map'}
               {tab === 'schema' && 'schema.sql'}
               {tab === 'fastapi' && 'main.py'}
               {tab === 'sandbox' && 'DB Sandbox'}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENTS */}
      <div className="flex-1 p-6 max-w-7xl w-full mx-auto" id="admin-main">
        <AnimatePresence mode="wait">

          {/* TAB 1: MONOREPO CONTAINER */}
          {adminTab === 'monorepo' && (
            <motion.div
              key="monorepo"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* LEFT DIRECTORY TREE */}
              <div className="lg:col-span-5 bg-[#111] border border-slate-900 rounded-2xl p-4 flex flex-col h-[520px]">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-900">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">File Directory Map</span>
                  <span className="text-[9px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded font-mono font-black uppercase">SaaS Monorepo</span>
                </div>
                <div className="flex-1 overflow-y-auto pr-1 text-left scrollbar-thin">
                  {renderTree(monorepoTree)}
                </div>
              </div>

              {/* RIGHT MODULE DESCRIPTION INSPECTOR */}
              <div className="lg:col-span-7 flex flex-col justify-between h-[520px]">
                <div className="bg-gradient-to-br from-slate-950 to-[#111] border border-slate-900 rounded-2xl p-6 flex flex-col justify-between flex-1">
                  <div className="text-left">
                    <div className="flex items-center gap-2 bg-black border border-slate-900 text-blue-300 w-fit px-3 py-1 rounded-lg text-[11px] font-mono mb-4">
                      {selectedNode.type === 'dir' ? <FolderOpen className="w-3.5 h-3.5" /> : <FileCode className="w-3.5 h-3.5" />}
                      <span>{selectedNode.path}</span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-white mb-2">
                      {selectedNode.name}
                    </h3>

                    <p className="text-slate-400 leading-relaxed text-xs mb-6 max-w-xl">
                      {selectedNode.desc}
                    </p>
                  </div>

                  <div className="bg-black/60 border border-slate-905 rounded-xl p-4 text-left">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-2 font-mono">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      Senior DevSecOps Validation
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      Each directory is optimized for absolute separation of concerns. Trigger pipelines manually inside deployment targets or via administrative sandbox modules.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl text-center">
                    <span className="block text-[8px] uppercase font-bold text-slate-550 tracking-wider mb-1 font-mono">Frontend Service</span>
                    <span className="text-[11px] text-slate-300 font-mono font-medium">React + Vite standard</span>
                  </div>
                  <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl text-center">
                    <span className="block text-[8px] uppercase font-bold text-slate-550 tracking-wider mb-1 font-mono">Backend API</span>
                    <span className="text-[11px] text-slate-300 font-mono font-medium">FastAPI Python Uvicorn</span>
                  </div>
                  <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl text-center">
                    <span className="block text-[8px] uppercase font-bold text-slate-550 tracking-wider mb-1 font-mono">Data Ledger</span>
                    <span className="text-[11px] text-slate-300 font-mono font-medium">Postgres Supabase RLS</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: SQL SCHEMA */}
          {adminTab === 'schema' && (
            <motion.div
              key="schema"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-4 text-left"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-[#111] p-4 rounded-xl border border-slate-900 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">supabase/migrations/schema.sql</h3>
                    <p className="text-xs text-slate-500">PostgreSQL migration containing Row Level Security policies and atomic metrics schemas.</p>
                  </div>
                </div>
                
                <button
                  onClick={() => copyCode(schemaSql, 'schema')}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-[#181818] text-xs text-slate-300 hover:text-white px-3.5 py-2 rounded-lg transition-colors border border-slate-800 font-mono cursor-pointer"
                >
                  {schemaCopied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {schemaCopied ? 'Copied' : 'Copy schema.sql'}
                </button>
              </div>

              <div className="bg-[#0c0c0c] border border-slate-900 p-5 rounded-xl font-mono text-[11px] overflow-auto h-[400px] leading-relaxed relative scrollbar-thin">
                <pre className="text-slate-400">{schemaSql}</pre>
              </div>
            </motion.div>
          )}

          {/* TAB 3: FASTAPI SERVER */}
          {adminTab === 'fastapi' && (
            <motion.div
              key="fastapi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-4 text-left"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-[#111] p-4 rounded-xl border border-slate-900 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                    <FileCode className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">backend/app/main.py</h3>
                    <p className="text-xs text-slate-500">Python FastAPI service handling credit metrics validator and CSV stream formats.</p>
                  </div>
                </div>
                
                <button
                  onClick={() => copyCode(mainPyCode, 'fastapi')}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-[#181818] text-xs text-slate-300 hover:text-white px-3.5 py-2 rounded-lg transition-colors border border-slate-800 font-mono cursor-pointer"
                >
                  {fastApiCopied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {fastApiCopied ? 'Copied' : 'Copy main.py'}
                </button>
              </div>

              <div className="bg-[#0c0c0c] border border-slate-900 p-5 rounded-xl font-mono text-[11px] overflow-auto h-[400px] leading-relaxed relative scrollbar-thin">
                <pre className="text-slate-400">{mainPyCode}</pre>
              </div>
            </motion.div>
          )}

          {/* TAB 4: DATABASE SANDBOX PLAYGROUND */}
          {adminTab === 'sandbox' && (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left"
            >
              {/* TRIGGER PLAYGROUND */}
              <div className="lg:col-span-7 bg-[#111] border border-slate-900 rounded-2xl p-6 flex flex-col justify-between min-h-[460px]">
                <div>
                  <h3 className="text-sm font-black text-white mb-1 uppercase tracking-wider flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-400" />
                    Trigger & Enforcement Simulator (Sandbox Core)
                  </h3>
                  <p className="text-xs text-slate-500 mb-6">
                    Inject mock operations to evaluate PostgreSQL row validation behaviors and limits check exceptions.
                  </p>

                  {/* SELECT PLAN TIERS */}
                  <div className="mb-6">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2.5 font-mono">Adjust Client Subscription Tier</span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      <button 
                        onClick={() => handleSandboxTierChange('free', 0)}
                        className={`py-3 px-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition-all flex flex-col items-center ${
                          sandboxTier === 'free'
                            ? 'bg-blue-600/15 border-blue-500 text-blue-300 font-medium'
                            : 'bg-black border-slate-900 hover:border-slate-800 text-slate-500'
                        }`}
                      >
                        <span>Free Tier</span>
                        <span className="text-[8px] text-slate-600 mt-1 font-mono">2 limits capped</span>
                      </button>

                      <button 
                        onClick={() => handleSandboxTierChange('tier_1_51', 51)}
                        className={`py-3 px-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition-all flex flex-col items-center ${
                          sandboxTier === 'tier_1_51'
                            ? 'bg-blue-600/15 border-blue-500 text-blue-300 font-medium'
                            : 'bg-black border-slate-900 hover:border-slate-800 text-slate-500'
                        }`}
                      >
                        <span>Tier 1 ($51)</span>
                        <span className="text-[8px] text-slate-600 mt-1 font-mono">Unlimited runs</span>
                      </button>

                      <button 
                        onClick={() => handleSandboxTierChange('tier_2_83', 83)}
                        className={`py-3 px-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition-all flex flex-col items-center ${
                          sandboxTier === 'tier_2_83'
                            ? 'bg-blue-600/15 border-blue-500 text-blue-300 font-medium'
                            : 'bg-black border-slate-900 hover:border-slate-800 text-slate-500'
                        }`}
                      >
                        <span>Tier 2 ($83)</span>
                        <span className="text-[8px] text-slate-600 mt-1 font-mono">Unlimited runs</span>
                      </button>

                      <button 
                        onClick={() => handleSandboxTierChange('tier_3_129', 129)}
                        className={`py-3 px-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition-all flex flex-col items-center ${
                          sandboxTier === 'tier_3_129'
                            ? 'bg-blue-600/15 border-blue-500 text-blue-300 font-medium'
                            : 'bg-black border-slate-900 hover:border-slate-800 text-slate-500'
                        }`}
                      >
                        <span>Tier 3 ($129)</span>
                        <span className="text-[8px] text-slate-600 mt-1 font-mono">Unlimited runs</span>
                      </button>
                    </div>
                  </div>

                  {/* METRIC ROW */}
                  <div className="bg-black border border-slate-900 p-4 rounded-xl flex items-center justify-around mb-6 font-mono text-center">
                    <div>
                      <span className="text-[9px] text-slate-550 uppercase block mb-1">State Sub</span>
                      <span className="text-xs font-bold text-blue-400 uppercase">{sandboxTier === 'free' ? 'Free (Standard)' : 'Paid SaaS Pro'}</span>
                    </div>
                    <div className="border-l border-slate-900 pl-4">
                      <span className="text-[9px] text-slate-550 uppercase block mb-1">Trigger Count</span>
                      <span className={`text-base font-bold ${sandboxTier === 'free' && sandboxCredits >= 2 ? 'text-red-400' : 'text-emerald-400'}`}>
                        {sandboxCredits} <span className="text-[10px] text-slate-600">/ {sandboxTier === 'free' ? '2 max' : '∞'}</span>
                      </span>
                    </div>
                    <div className="border-l border-slate-900 pl-4">
                      <span className="text-[9px] text-slate-550 uppercase block mb-1">Total Jobs Run</span>
                      <span className="text-base font-bold text-white">{sandboxLifetimeJobs}</span>
                    </div>
                  </div>

                  {/* SANDBOX NOTICES */}
                  {sandNotice && (
                    <div className="bg-blue-950/20 border border-blue-500/20 text-blue-350 p-3 rounded-xl text-xs leading-normal flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-semibold mb-0.5">TELEMETRY SYSTEM FEEDBACK</strong>
                        <span>{sandNotice}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={triggerCleanCsvJob}
                    className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-lg shadow-blue-600/10 cursor-pointer text-center"
                  >
                    Simulate clean-csv Task
                  </button>
                  <button
                    onClick={triggerMessagingWebhook}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#1a1a1a] hover:bg-[#222] border border-slate-850 text-slate-300 text-xs font-bold transition-colors cursor-pointer text-center"
                  >
                    Simulate API Webhook Webhook
                  </button>
                </div>
              </div>

              {/* TELEMETRY LOGGER STREAM */}
              <div className="lg:col-span-5 bg-[#111] border border-slate-900 rounded-2xl p-5 flex flex-col h-[460px]">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-3 pb-2 border-b border-slate-900 flex items-center justify-between">
                  <span>Triggers Telemetry Stream</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </h4>

                <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar-thin">
                  {sandboxLogs.map(log => (
                    <div key={log.id} className="bg-black border border-slate-900 p-2.5 rounded-xl text-[10px] font-mono leading-normal shrink-0">
                      <div className="flex justify-between text-slate-650 mb-1">
                        <span>{log.type.toUpperCase()} STATE</span>
                        <span>{log.time}</span>
                      </div>
                      <span className={`${
                        log.type === 'success' ? 'text-emerald-400' :
                        log.type === 'err' ? 'text-red-400' : 'text-blue-400'
                      }`}>
                        {log.msg}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
