"use client";

import { Database, GitBranch, Cpu, Zap } from "lucide-react";

export function HeroBlueprintDiagram() {
  return (
    <div className="relative w-full min-h-[340px] sm:min-h-[380px] lg:min-h-[410px] select-none">
      {/* Subtle blueprint dimension lines & crosshairs */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 560 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer faint dimension guides */}
        <line x1="28" y1="36" x2="270" y2="36" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="28" y1="30" x2="28" y2="42" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="270" y1="30" x2="270" y2="42" stroke="#CBD5E1" strokeWidth="1" />

        <line x1="20" y1="54" x2="20" y2="152" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="15" y1="54" x2="25" y2="54" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="15" y1="152" x2="25" y2="152" stroke="#CBD5E1" strokeWidth="1" />

        <line x1="542" y1="154" x2="542" y2="250" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="537" y1="154" x2="547" y2="154" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="537" y1="250" x2="547" y2="250" stroke="#CBD5E1" strokeWidth="1" />

        {/* Technical callout leader lines */}
        <path d="M 380 96 L 402 74 L 424 74" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="380" cy="96" r="2.5" fill="#94A3B8" />
        <text
          x="430"
          y="78"
          fill="#64748B"
          fontSize="11"
          fontFamily="var(--font-jetbrains), monospace"
        >
          n8n automation
        </text>

        <path d="M 378 312 L 402 336 L 424 336" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="378" cy="312" r="2.5" fill="#94A3B8" />
        <text
          x="430"
          y="340"
          fill="#64748B"
          fontSize="11"
          fontFamily="var(--font-jetbrains), monospace"
        >
          vector embedding
        </text>

        {/* Primary Cobalt Blue blueprint connectors */}
        {/* Card 1 right -> Card 2 top */}
        <path
          d="M 272 96 L 400 96 Q 416 96 416 112 L 416 150"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <circle cx="272" cy="96" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="416" cy="150" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Card 1 bottom -> Card 2 left & Card 3 top */}
        <path
          d="M 150 156 L 150 202 Q 150 218 166 218 L 284 218"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <path
          d="M 186 218 L 186 270"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <circle cx="150" cy="156" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="284" cy="218" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="186" cy="270" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Card 2 bottom -> Card 3 right */}
        <path
          d="M 416 254 L 416 298 Q 416 312 400 312 L 320 312"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <circle cx="416" cy="254" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="320" cy="312" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>

      {/* Card 1: Box Genfarmer · Active */}
      <div className="animate-float-slow absolute left-4 sm:left-7 top-10 w-[238px] sm:w-[252px] rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold tracking-tight text-slate-900">
            Box Genfarmer
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active
          </span>
        </div>

        <div className="mt-3.5 flex items-center gap-1.5 text-[11px] text-slate-500">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/60">
            <Zap className="h-3.5 w-3.5" />
          </span>
          <span className="h-px w-2.5 bg-slate-300" />
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-rose-600 ring-1 ring-rose-200/60">
            <GitBranch className="h-3.5 w-3.5" />
          </span>
          <span className="h-px w-2.5 bg-slate-300" />
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-200/60">
            <Database className="h-3.5 w-3.5" />
          </span>
          <span className="ml-1 truncate font-mono text-[10.5px] text-slate-500">
            Webhook Trigger
          </span>
        </div>
      </div>

      {/* Card 2: AI RAG Agent · 99.8% uptime */}
      <div className="animate-float-delayed absolute right-2 sm:right-4 top-[148px] w-[240px] sm:w-[258px] rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold tracking-tight text-slate-900">
            AI RAG Agent
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 ring-1 ring-blue-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            99.8% uptime
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <svg
            className="h-8 w-28"
            viewBox="0 0 112 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 26 C 14 25, 18 14, 28 18 C 38 22, 46 10, 58 14 C 70 18, 78 6, 90 10 C 98 13, 104 4, 110 6"
              stroke="#2563EB"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M2 26 C 14 25, 18 14, 28 18 C 38 22, 46 10, 58 14 C 70 18, 78 6, 90 10 C 98 13, 104 4, 110 6 L 110 32 L 2 32 Z"
              fill="url(#sparkFill)"
            />
            <defs>
              <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
            <Cpu className="h-3.5 w-3.5 text-indigo-600" />
            <span className="font-mono">LLM + RAG</span>
          </div>
        </div>
      </div>

      {/* Card 3: Next.js Core Web Vitals · 98 */}
      <div className="animate-float-slow absolute left-8 sm:left-14 bottom-6 w-[258px] sm:w-[276px] rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.12)]">
        <div className="flex items-center gap-3.5">
          {/* Score donut */}
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="19"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="4"
              />
              <circle
                cx="24"
                cy="24"
                r="19"
                fill="none"
                stroke="url(#cwvGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="119.38"
                strokeDashoffset="4.5"
              />
              <defs>
                <linearGradient id="cwvGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute font-mono text-sm font-bold text-slate-900">
              98
            </span>
          </div>

          <div className="min-w-0">
            <div className="text-[13px] font-bold tracking-tight text-slate-900">
              Next.js Core Web Vitals
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              LCP 0.8s · INP 12ms · CLS 0.01
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
