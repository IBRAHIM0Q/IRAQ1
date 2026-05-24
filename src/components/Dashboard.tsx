import React, { useState } from "react";
import { 
  TrendingUp, 
  DollarSign, 
  Percent, 
  CheckCircle2, 
  XCircle, 
  Sliders, 
  ShieldAlert, 
  Zap,
  RefreshCw,
  ExternalLink,
  Lock,
  Eye,
  Settings
} from "lucide-react";
import { EcomMetrics, StrategySettings } from "../types";
import { activeChannels } from "../data";
import { motion } from "motion/react";

interface DashboardProps {
  metrics: EcomMetrics;
  strategy: StrategySettings;
  setStrategy: (s: StrategySettings) => void;
  channels: typeof activeChannels;
  toggleChannel: (id: string) => void;
  recentLogsCount: number;
}

export default function Dashboard({
  metrics,
  strategy,
  setStrategy,
  channels,
  toggleChannel,
  recentLogsCount
}: DashboardProps) {
  const [showConfigId, setShowConfigId] = useState<string | null>(null);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [apiSecretInput, setApiSecretInput] = useState("");

  const handleModeChange = (mode: StrategySettings["mode"]) => {
    let targetM = 40;
    if (mode === "maximize_profit") targetM = 55;
    if (mode === "maximize_revenue") targetM = 30;
    if (mode === "aggressive_clearance") targetM = 15;

    setStrategy({
      ...strategy,
      mode,
      targetMargin: targetM
    });
  };

  const handleUpdateSlider = (val: number) => {
    setStrategy({
      ...strategy,
      targetMargin: val
    });
  };

  const submitChannelSettings = (id: string) => {
    toggleChannel(id);
    setShowConfigId(null);
    setApiKeyInput("");
    setApiSecretInput("");
  };

  return (
    <div id="dashboard-tab" className="space-y-10">
      {/* Top Welcome Action Bar / Editorial Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 border-b-2 border-[#121212] pb-6">
        <div>
          <h2 className="text-4xl font-serif font-black text-[#121212] tracking-tighter uppercase italic">
            Operations Control Desk
          </h2>
          <p className="text-[#121212]/60 text-xs uppercase tracking-widest font-bold mt-1">
            Real-time performance metrics and AI agent alignment rules.
          </p>
        </div>
        <div className="flex items-center gap-2 self-end">
          <div className="bg-black text-white px-3 py-1 text-[10px] font-mono tracking-widest uppercase font-bold flex items-center gap-2 border border-black shadow-[3px_3px_0px_rgba(0,0,0,0.15)]">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-ping" />
            Auto-Pilot Active
          </div>
        </div>
      </div>

      {/* Metrics Grid / Stark Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Revenue */}
        <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] flex items-center justify-between group hover:bg-[#fcfbf7] transition-all">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50 block">Total Revenue</span>
            <h3 className="text-4xl font-serif font-black text-[#121212] tracking-tight">
              ${metrics.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
            <span className="text-xs text-[#121212] font-extrabold underline decoration-2 flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5 text-green-600" /> +18.4% FROM 30D
            </span>
          </div>
          <div className="p-3 bg-[#f0f0eb] text-[#121212] border border-[#121212]">
            <DollarSign className="h-6 w-6 stroke-[2]" />
          </div>
        </div>

        {/* Card 2: Profit Margin */}
        <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] flex items-center justify-between group hover:bg-[#fcfbf7] transition-all">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50 block">AI Margin Target</span>
            <h3 className="text-4xl font-serif font-black text-[#121212] tracking-tight">
              {metrics.profitMargin}%
            </h3>
            <span className="text-xs text-[#121212] font-extrabold flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-amber-500 animate-pulse" /> OPTIMIZED LIVE
            </span>
          </div>
          <div className="p-3 bg-[#f0f0eb] text-[#121212] border border-[#121212]">
            <Percent className="h-6 w-6 stroke-[2]" />
          </div>
        </div>

        {/* Card 3: Net Profit */}
        <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] flex items-center justify-between group hover:bg-[#fcfbf7] transition-all">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50 block">Net Profit Driven</span>
            <h3 className="text-4xl font-serif font-black text-[#121212] tracking-tight">
              ${metrics.totalProfit.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
            <span className="text-xs text-green-600 font-bold uppercase tracking-wider">
              42.4% net efficiency
            </span>
          </div>
          <div className="p-3 bg-[#f0f0eb] text-[#121212] border border-[#121212]">
            <DollarSign className="h-6 w-6 stroke-[2]" />
          </div>
        </div>

        {/* Card 4: Conversion Rate */}
        <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] flex items-center justify-between group hover:bg-[#fcfbf7] transition-all">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#121212]/50 block">Conversion Rate</span>
            <h3 className="text-4xl font-serif font-black text-[#121212] tracking-tight">
              {metrics.conversionRate}%
            </h3>
            <span className="text-xs text-[#121212]/60 font-medium">
              +0.82% VS PREV WEEK
            </span>
          </div>
          <div className="p-3 bg-[#f0f0eb] text-[#121212] border border-[#121212]">
            <TrendingUp className="h-6 w-6 stroke-[2]" />
          </div>
        </div>
      </div>

      {/* Main Graph & Channels SidebySide */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Interactive Earnings and Operations Trend */}
        <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] lg:col-span-2 space-y-6">
          <div className="flex justify-between items-baseline pb-4 border-b border-[#121212]/20">
            <div>
              <h4 className="font-serif font-bold text-lg text-[#121212] uppercase tracking-tight">Trajectory Curve</h4>
              <p className="text-[10px] text-[#121212]/60 uppercase tracking-wider font-semibold">Profit margin & Revenue optimization milestones</p>
            </div>
            <div className="flex gap-4 text-[10px] uppercase font-bold tracking-widest">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 bg-black border border-black" /> Revenue </span>
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 bg-black/40" /> Margin %</span>
            </div>
          </div>

          {/* Stark Line Graph */}
          <div className="relative h-64 w-full pt-4">
            <svg id="dynamic-graph" className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="#121212" strokeWidth="1" strokeOpacity="0.1" strokeDasharray="2 2" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#121212" strokeWidth="1" strokeOpacity="0.1" strokeDasharray="2 2" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#121212" strokeWidth="1" strokeOpacity="0.1" strokeDasharray="2 2" />

              {/* Area under the revenue path */}
              <path
                d="M 10 170 L 80 140 L 150 155 L 220 110 L 290 95 L 360 120 L 430 70 L 490 55 L 490 200 L 10 200 Z"
                fill="#121212"
                opacity="0.05"
              />

              {/* Revenue Path */}
              <path
                d="M 10 170 L 80 140 L 150 155 L 220 110 L 290 95 L 360 120 L 430 70 L 490 55"
                fill="none"
                stroke="#121212"
                strokeWidth="4"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />

              {/* Profit Margin Path */}
              <path
                d="M 10 130 L 80 122 L 150 110 L 220 85 L 290 70 L 360 80 L 430 45 L 490 35"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="square"
              />

              {/* Data Node Points (Elegant squares instead of standard circles) */}
              <rect x="6" y="166" width="8" height="8" fill="#121212" />
              <rect x="146" y="151" width="8" height="8" fill="#121212" />
              <rect x="286" y="91" width="8" height="8" fill="#121212" />
              <rect x="426" y="66" width="8" height="8" fill="#121212" />
              <rect x="486" y="51" width="8" height="8" fill="#121212" stroke="#ffffff" strokeWidth="1.5" />

              <line x1="490" y1="55" x2="490" y2="190" stroke="#121212" strokeWidth="1" strokeDasharray="3" strokeOpacity="0.4" />
            </svg>

            {/* Timestamps */}
            <div className="flex justify-between text-[10px] font-mono text-[#121212]/40 mt-3 font-semibold uppercase tracking-wider">
              <span>08:00 AM (Cycle 1)</span>
              <span>11:00 AM (Cycle 2)</span>
              <span>02:00 PM (Cycle 3)</span>
              <span>05:00 PM (Active Core)</span>
            </div>
          </div>

          {/* Quick Stats Explainer */}
          <div className="grid grid-cols-3 gap-0 border border-[#121212] bg-[#f0f0eb]/30 text-center text-xs divide-x divide-[#121212]">
            <div className="p-4">
              <span className="text-[#121212]/50 block mb-1 text-[9px] uppercase font-bold tracking-wider">Market Dominator</span>
              <strong className="text-black font-extrabold font-serif italic text-sm">Shopify (62.5%)</strong>
            </div>
            <div className="p-4">
              <span className="text-[#121212]/50 block mb-1 text-[9px] uppercase font-bold tracking-wider">AI Yield Metric</span>
              <strong className="text-black font-extrabold font-serif italic text-sm">8.24x RoAS</strong>
            </div>
            <div className="p-4">
              <span className="text-[#121212]/50 block mb-1 text-[9px] uppercase font-bold tracking-wider">Active Safeguards</span>
              <strong className="text-black font-extrabold font-serif italic text-sm">6 Engaged</strong>
            </div>
          </div>
        </div>

        {/* Channels Connectivity Panel */}
        <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-baseline border-b-2 border-black pb-3">
              <h4 className="font-serif font-black text-lg text-black uppercase tracking-tight">Sync Channels</h4>
              <span className="text-[10px] bg-black text-white px-2 py-0.5 font-bold uppercase tracking-widest leading-none">
                Storefronts
              </span>
            </div>

            <div className="space-y-4 pt-2">
              {channels.map((ch) => (
                <div key={ch.id} className="p-4 border-b border-[#121212]/10 last:border-0 hover:bg-[#f0f0eb]/20 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl filter grayscale">{ch.icon}</span>
                      <div>
                        <span className="text-xs font-bold text-black uppercase tracking-wider block">{ch.name}</span>
                        <span className="text-[10px] font-mono text-slate-500 block font-semibold">{ch.stats}</span>
                      </div>
                    </div>
                    <div>
                      {ch.connected ? (
                        <button
                          id={`disconnect-channel-${ch.id}`}
                          onClick={() => toggleChannel(ch.id)}
                          className="px-2 py-1 text-[9px] font-extrabold tracking-widest uppercase text-white bg-black hover:bg-neutral-800 transition-colors border border-black"
                        >
                          Connected
                        </button>
                      ) : (
                        <button
                          id={`connect-channel-${ch.id}`}
                          onClick={() => setShowConfigId(ch.id)}
                          className="px-2 py-1 text-[9px] font-black tracking-widest uppercase border-2 border-black text-[#121212] hover:bg-black hover:text-white transition-all shadow-sm"
                        >
                          Configure
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Drawer for entering API keys */}
                  {showConfigId === ch.id && (
                    <div className="mt-4 p-4 border border-black bg-[#fcfcf9] space-y-3 shadow-[2px_2px_0_#121212]">
                      <label className="text-[9px] font-mono uppercase tracking-widest text-[#121212]/60 block font-bold">
                        API Credentials for {ch.name}
                      </label>
                      <input
                        type="password"
                        placeholder="Client ID / Access Key"
                        value={apiKeyInput}
                        onChange={(e) => setApiKeyInput(e.target.value)}
                        className="w-full text-xs p-2 border border-black bg-white text-[#121212] font-mono rounded-none"
                      />
                      <input
                        type="password"
                        placeholder="Secret Token"
                        value={apiSecretInput}
                        onChange={(e) => setApiSecretInput(e.target.value)}
                        className="w-full text-xs p-2 border border-black bg-white text-[#121212] font-mono rounded-none"
                      />
                      <div className="flex justify-end gap-2 text-[10px] font-bold uppercase tracking-wider">
                        <button
                          onClick={() => setShowConfigId(null)}
                          className="px-2.5 py-1.5 border border-black bg-white text-slate-600 hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => submitChannelSettings(ch.id)}
                          className="px-2.5 py-1.5 bg-black text-white hover:bg-neutral-800"
                        >
                          Authorize Sync
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 mt-4 text-[10px] font-bold uppercase text-[#121212]/50 tracking-wider text-center">
            SYSTEM VERSION: 4.1.0-STABLE
          </div>
        </div>
      </div>

      {/* Strategic Rules & Objectives Control (AI Tuning) */}
      <div className="bg-white p-6 border-2 border-[#121212] shadow-[4px_4px_0px_#121212] space-y-6">
        <div className="flex items-baseline gap-2.5 border-b border-[#121212] pb-4">
          <Sliders className="h-4.5 w-4.5 text-[#121212]" />
          <h4 className="font-serif font-black text-xl text-[#121212] uppercase tracking-tight">AI Strategy Matrix</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Preset Objective selectors */}
          <div className="space-y-4">
            <span className="text-[10px] font-extrabold text-[#121212]/50 uppercase tracking-widest block">Primary Business Objective</span>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: "balanced", label: "Balanced Scale & Profit", desc: "Builds premium brand equity with solid 40% margin floor" },
                { id: "maximize_profit", label: "EBITDA Autonomy", desc: "Maximizes EBITDA. Adjusts price limits instantly" },
                { id: "maximize_revenue", label: "Volume Capture", desc: "Lowers pricing to dominate sales ranking scores" },
                { id: "aggressive_clearance", label: "Slow Inventory Squeeze", desc: "Slashes slow inventory while running bulk campaigns" }
              ].map((obj) => (
                <button
                  id={`strategy-preset-${obj.id}`}
                  key={obj.id}
                  onClick={() => handleModeChange(obj.id as any)}
                  className={`p-4 text-left border-2 transition-all duration-300 rounded-none cursor-pointer ${
                    strategy.mode === obj.id
                      ? "bg-black border-black text-white shadow-[3px_3px_0_rgba(0,0,0,0.15)]"
                      : "bg-[#fcfbf7] hover:bg-[#f0f0eb] border-[#121212] text-black"
                  }`}
                >
                  <span className="text-xs font-black block mb-1 uppercase tracking-wider font-sans">{obj.label}</span>
                  <span className={`text-[10px] block leading-tight font-medium ${strategy.mode === obj.id ? "text-neutral-300" : "text-neutral-500"}`}>
                    {obj.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Dynamic target adjust and automated flag options */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-[#121212]">Global Net Margin Target</span>
                <span className="text-black font-mono font-black text-base italic underline underline-offset-4">{strategy.targetMargin}%</span>
              </div>
              <input
                id="target-margin-slider"
                type="range"
                min="5"
                max="80"
                value={strategy.targetMargin}
                onChange={(e) => handleUpdateSlider(Number(e.target.value))}
                className="w-full accent-black h-1 bg-black/20 font-serif cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#121212]/50 font-mono uppercase tracking-widest font-bold">
                <span>5% (Clearout)</span>
                <span>Balanced: 35-45%</span>
                <span>80% (Premium yield)</span>
              </div>
            </div>

            <div className="border-t border-black/10 pt-5 grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <span className="text-[10px] font-extrabold text-[#121212]/50 uppercase tracking-widest block">Retail Automation</span>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-xs text-black font-semibold cursor-pointer">
                    <input
                      id="checkbox-autopricing"
                      type="checkbox"
                      checked={strategy.autoPricing}
                      onChange={(e) => setStrategy({ ...strategy, autoPricing: e.target.checked })}
                      className="rounded-none accent-black border-black h-4 w-4"
                    />
                    <span className="uppercase tracking-widest text-[10px]">Auto-Pricing Engine</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-black font-semibold cursor-pointer">
                    <input
                      id="checkbox-autoresponders"
                      type="checkbox"
                      checked={strategy.autoReplies}
                      onChange={(e) => setStrategy({ ...strategy, autoReplies: e.target.checked })}
                      className="rounded-none accent-black border-black h-4 w-4"
                    />
                    <span className="uppercase tracking-widest text-[10px]">AI Auto-Responses</span>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-extrabold text-[#121212]/50 uppercase tracking-widest block">Promos & Intelligence</span>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-xs text-black font-semibold cursor-pointer">
                    <input
                      id="checkbox-auto-ads"
                      type="checkbox"
                      checked={strategy.autoAds}
                      onChange={(e) => setStrategy({ ...strategy, autoAds: e.target.checked })}
                      className="rounded-none accent-black border-black h-4 w-4"
                    />
                    <span className="uppercase tracking-widest text-[10px]">Auto Ad campaigns</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-black font-semibold cursor-pointer">
                    <input
                      id="checkbox-competitor"
                      type="checkbox"
                      checked={strategy.competitorTracking}
                      onChange={(e) => setStrategy({ ...strategy, competitorTracking: e.target.checked })}
                      className="rounded-none accent-black border-black h-4 w-4"
                    />
                    <span className="uppercase tracking-widest text-[10px]">Competitor Tracking</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
