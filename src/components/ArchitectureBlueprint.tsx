"use client";

import type { ArchitectureStep } from "@/data/profile";

interface ArchitectureBlueprintProps {
  steps: ArchitectureStep[];
}

export function ArchitectureBlueprint({ steps }: ArchitectureBlueprintProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-4 blueprint-grid-dense">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {steps.map((step, index) => (
          <div key={step.layer} className="relative flex flex-col">
            <div className="flex-1 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                  0{index + 1} · {step.layer}
                </span>
                <span className="h-2 w-2 rounded-full bg-blue-600/80" />
              </div>
              <div className="mt-2 space-y-1.5">
                {step.nodes.map((node) => (
                  <div
                    key={node}
                    className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                  >
                    {node}
                  </div>
                ))}
              </div>
            </div>

            {index < steps.length - 1 && (
              <div
                className="hidden sm:flex pointer-events-none absolute -right-3 top-1/2 z-10 -translate-y-1/2 items-center justify-center"
                aria-hidden="true"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-blue-200 bg-white text-[10px] font-bold text-blue-600 shadow-xs">
                  →
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
