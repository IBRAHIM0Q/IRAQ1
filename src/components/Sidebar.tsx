import React from "react";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Cpu,
  Smartphone,
  Tag,
  MessageSquare,
  Coins
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAutonomyActive: boolean;
  toggleAutonomy: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  isAutonomyActive,
  toggleAutonomy
}: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "autonomy", label: "Autonomous AI Ops", icon: Cpu, badge: "9" },
    { id: "publishing", label: "App Publisher & Builder", icon: Smartphone, badge: "New" },
    { id: "pricing", label: "AI Price Optimizer", icon: Tag },
    { id: "reviews", label: "Customer Care AI", icon: MessageSquare }
  ];

  return (
    <div id="sidebar-container" className="w-80 bg-[#fdfdfb] border-r-2 border-[#121212] text-[#121212] flex flex-col justify-between h-screen sticky top-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#121212] bg-[#f0f0eb]/30">
        <div className="flex items-center gap-3.5">
          <div className="h-10 w-10 bg-[#121212] text-[#fdfdfb] flex items-center justify-center border border-black shadow-[3px_3px_0px_rgba(0,0,0,0.15)] font-serif font-bold text-lg">
            Æ
          </div>
          <div>
            <h1 className="font-serif font-black text-xl leading-none tracking-tighter uppercase italic text-[#121212]">
              AutoCommerce
            </h1>
            <span className="font-mono text-[9px] text-[#121212]/60 uppercase tracking-widest block font-bold mt-1">
              Autonomous AI Engine
            </span>
          </div>
        </div>

        {/* Global Agent Status Trigger styled inside a hard-border coupon-like box */}
        <div className="mt-6 p-4 border border-[#121212] bg-[#fdfdfb] flex flex-col gap-3 relative shadow-[4px_4px_0px_#121212]">
          <div className="flex items-center justify-between border-b border-black/10 pb-1.5">
            <span className="text-[10px] uppercase tracking-wider font-bold opacity-60">Operations Unit</span>
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${isAutonomyActive ? "bg-emerald-600 animate-pulse" : "bg-amber-600"}`} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                {isAutonomyActive ? "Active" : "Paused"}
              </span>
            </div>
          </div>
          <button
            id="toggle-autonomy-btn"
            onClick={toggleAutonomy}
            className={`w-full py-2 px-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 border focus:outline-none ${
              isAutonomyActive
                ? "bg-[#121212] text-white hover:bg-[#252525]"
                : "bg-transparent text-[#121212] border-[#121212] hover:bg-[#121212]/5"
            }`}
          >
            {isAutonomyActive ? "Pause Autonomous Core" : "Engage AI Live Agent"}
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1.5 mt-4">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all relative ${
                isActive
                  ? "bg-black text-white"
                  : "text-[#121212]/70 hover:bg-[#f0f0eb] hover:text-[#121212] border-b border-[#121212]/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[#121212]/50"}`} />
                <span className="font-sans font-extrabold tracking-tight">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`px-2 py-0.5 text-[9px] font-mono font-bold ${
                  isActive
                    ? "bg-white text-black"
                    : "bg-black text-white"
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Branding Credit */}
      <div className="p-4 border-t-2 border-[#121212] bg-[#f0f0eb] text-center">
        <div className="flex items-center justify-center gap-1.5 text-[#121212]/60 text-[9px] uppercase tracking-widest font-extrabold">
          <Coins className="h-3 w-3 text-[#121212]" />
          <span>Profit Engine • Live Sync</span>
        </div>
      </div>
    </div>
  );
}

