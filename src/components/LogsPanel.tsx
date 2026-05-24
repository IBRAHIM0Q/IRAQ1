import React, { useState } from "react";
import { ActivityLog } from "../types";
import { 
  Search, 
  Sparkles, 
  Cpu,
  Info,
  RotateCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LogsPanelProps {
  logs: ActivityLog[];
  onTriggerThinkingCycle: () => Promise<void>;
  isThinking: boolean;
  marketAnalysis: string;
}

export default function LogsPanel({
  logs,
  onTriggerThinkingCycle,
  isThinking,
  marketAnalysis
}: LogsPanelProps) {
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredLogs = logs.filter((log) => {
    const matchesFilter = filter === "all" || log.platform.toLowerCase() === filter.toLowerCase();
    const matchesSearch = log.action.toLowerCase().includes(search.toLowerCase()) || 
                          log.details.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalValueDriven = logs.reduce((sum, log) => sum + (log.revenueImpact || 0), 0);

  return (
    <div id="logs-tab" className="space-y-10">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 border-b-2 border-black pb-6 font-sans">
        <div>
          <h2 className="text-4xl font-serif font-black text-[#121212] tracking-tighter uppercase italic flex items-center gap-2">
            Decision Registry
          </h2>
          <p className="text-[#121212]/60 text-xs uppercase tracking-widest font-bold mt-1">
            Auditable live record of active optimizations, campaigns and store updates.
          </p>
        </div>

        <button
          id="trigger-ai-cycle-btn"
          onClick={onTriggerThinkingCycle}
          disabled={isThinking}
          className={`px-5 py-3 border-2 border-black text-xs font-black uppercase tracking-widest transition-all duration-300 rounded-none cursor-pointer ${
            isThinking
              ? "bg-[#f0f0eb] text-[#121212]/45 border-neutral-400 cursor-not-allowed"
              : "bg-black text-white hover:bg-neutral-800 shadow-[3px_3px_0_#121212]"
          }`}
        >
          {isThinking ? (
            <span className="flex items-center gap-2">
              <RotateCw className="h-4 w-4 animate-spin text-neutral-500" />
              <span>AI Agent Analyzing...</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              <span>Force AI Optimization Cycle</span>
            </span>
          )}
        </button>
      </div>

      {/* Dynamic Summary Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cumulative Gains Card */}
        <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[#121212]/50 font-mono text-[10px] uppercase font-black tracking-widest block">
              Yield Accumulator
            </span>
            <h4 className="text-xs uppercase font-extrabold text-black font-sans">Accumulated Autonomous Value</h4>
            <div className="text-4xl font-serif font-black py-2 text-[#121212] tracking-tight flex items-baseline">
              ${totalValueDriven.toFixed(2)}
              <span className="text-xs text-green-700 ml-2 font-mono font-bold">
                +2.1x Standard
              </span>
            </div>
          </div>
          <div className="text-[10px] uppercase font-bold text-[#121212]/60 pt-4 border-t border-black/10 flex items-center justify-between font-sans">
            <span>Confidence index:</span>
            <strong className="text-black underline underline-offset-2">98.4% Accuracy</strong>
          </div>
        </div>

        {/* Live Market Analysis Quote from Gemini */}
        <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] md:col-span-2 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-black font-mono text-[10px] uppercase font-black tracking-widest block">
              AI Market Advisory
            </span>
            <h4 className="text-xs uppercase font-extrabold text-black font-sans">Current Operational Intelligence</h4>
            <p className="text-base text-black font-serif italic leading-relaxed pt-1 pl-4 border-l-4 border-black bg-[#f0f0eb]/30 py-2">
              "{marketAnalysis || "Awaiting initial optimization cycle validation... Click 'Force AI Optimization Cycle' at the top right to analyze stock prices and trigger AI insights."}"
            </p>
          </div>
          <div className="text-[10px] font-extrabold uppercase text-[#121212]/60 tracking-wider flex items-center gap-1.5 pt-1 font-sans">
            <Info className="h-3.5 w-3.5 text-black" />
            <span>Target margins & system guidelines apply unconditionally.</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#f0f0eb]/50 p-4 border border-black flex flex-col md:flex-row md:items-center justify-between gap-4 font-sans">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-black text-black uppercase tracking-widest mr-2">Source:</span>
          {["all", "Shopify", "Amazon", "App Store", "Google Play", "System"].map((source) => (
            <button
              id={`filter-log-${source.toLowerCase()}`}
              key={source}
              onClick={() => setFilter(source.toLowerCase())}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all rounded-none cursor-pointer border ${
                filter === source.toLowerCase()
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-black hover:bg-[#f0f0eb]"
              }`}
            >
              {source}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <input
            id="log-search-input"
            type="text"
            placeholder="Search operational logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-3 pr-3 py-2 bg-white border border-black text-xs font-semibold rounded-none text-[#121212] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>
      </div>

      {/* Active Table list of logs */}
      <div className="bg-white border-2 border-black shadow-[4px_4px_0_#121212] overflow-hidden font-sans">
        <div className="p-4 bg-[#f0f0eb] border-b-2 border-black grid grid-cols-12 text-[10px] font-black text-black uppercase tracking-widest">
          <div className="col-span-2">Timestamp & Source</div>
          <div className="col-span-3">Operational Decision</div>
          <div className="col-span-5">Continuous Optimization Impact</div>
          <div className="col-span-2 text-right">Added Value</div>
        </div>

        {isThinking && (
          <div className="p-12 text-center space-y-4 bg-white/50">
            <div className="flex justify-center">
              <div className="animate-spin rounded-none h-8 w-8 border-4 border-black border-t-transparent" />
            </div>
            <p className="text-xs uppercase tracking-widest font-black text-black animate-pulse">
              Gemini AI is parsing competitor storefront pricing and generating autonomous strategies...
            </p>
          </div>
        )}

        {!isThinking && filteredLogs.length === 0 && (
          <div className="p-12 text-center text-slate-500 uppercase tracking-widest text-xs font-bold leading-relaxed bg-white/50">
            No matching autonomous operations logged for this filter query.
          </div>
        )}

        {!isThinking && (
          <div className="divide-y divide-[#121212]/10 bg-white">
            <AnimatePresence>
              {filteredLogs.map((log) => {
                let statusBadgeColor = "";
                if (log.status === "success") statusBadgeColor = "bg-green-100 text-green-900 border border-green-300";
                else if (log.status === "warning") statusBadgeColor = "bg-amber-100 text-amber-900 border border-amber-300";
                else if (log.status === "optimization") statusBadgeColor = "bg-neutral-100 text-black border border-neutral-300";
                else statusBadgeColor = "bg-[#f0f0eb] text-black border border-neutral-300";

                return (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 grid grid-cols-12 text-xs items-center hover:bg-[#fcfbf7]"
                  >
                    {/* Timestamp & Source */}
                    <div className="col-span-2 space-y-1">
                      <span className="font-mono text-[9px] text-slate-400 block font-bold">{log.timestamp}</span>
                      <span className="px-2 py-0.5 font-mono text-[9px] font-black tracking-widest uppercase rounded-none bg-black text-white">
                        {log.platform}
                      </span>
                    </div>

                    {/* Operational Decision */}
                    <div className="col-span-3">
                      <strong className="text-black block text-sm font-bold uppercase tracking-tight">{log.action || "AI Autonomous Adjust"}</strong>
                      <span className={`px-1.5 py-0.5 text-[8px] rounded-none uppercase font-black tracking-widest ${statusBadgeColor}`}>
                        {log.status}
                      </span>
                    </div>

                    {/* Continuous Optimization Details */}
                    <div className="col-span-5 text-[#121212]/80 pr-5 leading-relaxed font-sans font-medium text-xs">
                      {log.details}
                    </div>

                    {/* Value impact */}
                    <div className="col-span-2 text-right font-mono font-black text-sm">
                      {log.revenueImpact && log.revenueImpact > 0 ? (
                        <span className="text-green-700 text-md font-bold">
                          +${log.revenueImpact.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
