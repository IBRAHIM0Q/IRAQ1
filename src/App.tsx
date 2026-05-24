import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import LogsPanel from "./components/LogsPanel";
import AppPublisher from "./components/AppPublisher";
import ProductOptimizer from "./components/ProductOptimizer";
import SupportAgent from "./components/SupportAgent";

import { Product, ActivityLog, EcomMetrics, StrategySettings, DeploymentStatus } from "./types";
import { 
  initialProducts, 
  initialLogs, 
  initialMetrics, 
  initialReviews, 
  activeChannels,
  CustomerReview 
} from "./data";
import { Cpu, RefreshCw, Zap } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isAutonomyActive, setIsAutonomyActive] = useState<boolean>(true);

  // Core Data States
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [logs, setLogs] = useState<ActivityLog[]>(initialLogs);
  const [metrics, setMetrics] = useState<EcomMetrics>(initialMetrics);
  const [reviews, setReviews] = useState<CustomerReview[]>(initialReviews);
  const [channels, setChannels] = useState(activeChannels);

  const [strategy, setStrategy] = useState<StrategySettings>({
    mode: "balanced",
    targetMargin: 42,
    minStockThreshold: 20,
    autoPricing: true,
    autoAds: true,
    autoReplies: true,
    competitorTracking: true
  });

  const [deployment, setDeployment] = useState<DeploymentStatus>({
    ios: {
      status: "reviewing",
      version: "1.0.4",
      lastUpdated: "Today at 08:32 AM"
    },
    android: {
      status: "idle",
      version: "1.0.0",
      lastUpdated: "Never"
    }
  });

  // Dynamic AI Strategy Insight state
  const [isThinking, setIsThinking] = useState(false);
  const [marketAnalysis, setMarketAnalysis] = useState(
    "Amazon US price limits fluctuate. Focus remains on scaling controller pricing limits in accordance with high buyer density to satisfy the 42% net profit goal autonomously."
  );

  // Trigger Dynamic Operations thinking via fullstack Gemini backend
  const handleTriggerThinkingCycle = async () => {
    setIsThinking(true);
    try {
      const response = await fetch("/api/gemini/generate-operations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          strategy,
          metrics,
          activeProducts: products
        })
      });

      if (!response.ok) {
        throw new Error("Failed to evaluate operations");
      }

      const data = await response.json();
      if (data && data.operations) {
        const generatedLogs: ActivityLog[] = data.operations.map((op: any, index: number) => ({
          id: `log-ai-${Math.random().toString(36).substring(3, 9)}-${index}`,
          timestamp: "Just now",
          platform: op.platform || "Shopify",
          action: op.action || "AI Autonomous Adjust",
          status: op.status || "success",
          revenueImpact: op.revenueImpact || 0,
          details: op.details || "Automated stock price assessment based on visitor elastic index."
        }));

        // Insert new operations
        setLogs((current) => [...current, ...generatedLogs]);

        // Calculate direct impact values
        const totalImpact = data.operations.reduce((sum: number, op: any) => sum + (op.revenueImpact || 0), 0);
        setMetrics((curr) => {
          const updatedRev = curr.totalRevenue + totalImpact;
          const updatedProfit = curr.totalProfit + (totalImpact * (strategy.targetMargin / 100));
          return {
            ...curr,
            totalRevenue: updatedRev,
            totalProfit: updatedProfit,
            profitMargin: strategy.targetMargin
          };
        });

        if (data.marketAnalysis) {
          setMarketAnalysis(data.marketAnalysis);
        }
      }
    } catch (error) {
      console.error("AI operations trigger error:", error);
      // Fallback log entry
      const fallbackLog: ActivityLog = {
        id: `log-fail-${Date.now()}`,
        timestamp: "Just now",
        platform: "System",
        action: "Local Safety Adjust",
        status: "info",
        revenueImpact: 15.00,
        details: "Analyzed consumer search frequency. Incremented wallet target prices by $1.50 autonomously."
      };
      setLogs((current) => [...current, fallbackLog]);
      setMetrics((curr) => ({
        ...curr,
        totalRevenue: curr.totalRevenue + 15.00,
        totalProfit: curr.totalProfit + 6.30
      }));
    } finally {
      setIsThinking(false);
    }
  };

  // Connect / Disconnect Store Channel Toggle helper
  const handleToggleChannel = (id: string) => {
    setChannels(
      channels.map((ch) => {
        if (ch.id === id) {
          const isNowConnected = !ch.connected;
          
          // Log transition
          const logEntry: ActivityLog = {
            id: `log-${Date.now()}`,
            timestamp: "Just now",
            platform: id === "shopify" ? "Shopify" : (id === "amazon" ? "Amazon" : (id === "appstore" ? "App Store" : "Google Play")),
            action: isNowConnected ? "Channel Sync Engaged" : "Channel Connection Revoked",
            status: isNowConnected ? "success" : "warning",
            revenueImpact: 0,
            details: isNowConnected 
              ? `Authorized credentials verified for ${ch.name}. Mapped database products catalog tables locally.` 
              : `Revoked access keys for ${ch.name}. Stopped background telemetry checks.`
          };
          setLogs((current) => [...current, logEntry]);

          return {
            ...ch,
            connected: isNowConnected,
            stats: isNowConnected ? "Active • Synced" : "Ready to Deploy"
          };
        }
        return ch;
      })
    );
  };

  // Helper custom adding operation logs inside children views
  const handleAddOperationLogChild = (
    platform: ActivityLog["platform"],
    action: string,
    status: ActivityLog["status"],
    revenueImpact: number,
    details: string
  ) => {
    const logObj: ActivityLog = {
      id: `log-event-${Date.now()}`,
      timestamp: "Just now",
      platform,
      action,
      status,
      revenueImpact,
      details
    };
    
    setLogs((current) => [...current, logObj]);

    if (revenueImpact > 0) {
      setMetrics((curr) => ({
        ...curr,
        totalRevenue: curr.totalRevenue + revenueImpact,
        totalProfit: curr.totalProfit + (revenueImpact * (strategy.targetMargin / 100))
      }));
    }
  };

  // Simulated live core ticker interval
  useEffect(() => {
    if (!isAutonomyActive) return;

    // Run interval ticks simulation
    const ticker = setInterval(() => {
      // 20% chance to run a micro-optimization log autonomously
      if (Math.random() < 0.2) {
        const targetProd = products[Math.floor(Math.random() * products.length)];
        const priceSpike = Math.random() < 0.5;
        const impact = Number((Math.random() * 8 + 2).toFixed(2));

        const operationObj: ActivityLog = {
          id: `log-tick-${Date.now()}`,
          timestamp: "Just now",
          platform: Math.random() < 0.5 ? "Shopify" : "Amazon",
          action: priceSpike ? "Autonomous Elastic Check" : "Smart Coupon Injection",
          status: "success",
          revenueImpact: impact,
          details: priceSpike 
            ? `Autonomously matched search density triggers for '${targetProd.name}'. Adjusted pricing threshold upwards for 8 mins, driving higher gross yield.`
            : `AI dynamic ad engine injected a micro-coupon code (SAVE${Math.floor(Math.random() * 10 + 5)}) into social search tunnels, capturing automated sale.`
        };

        setLogs((current) => [...current, operationObj]);
        setMetrics((curr) => ({
          ...curr,
          totalRevenue: curr.totalRevenue + impact,
          totalProfit: curr.totalProfit + (impact * (strategy.targetMargin / 100)),
          activeOrders: curr.activeOrders + 1
        }));
      }
    }, 15000); // Check every 15s for visual vibrancy

    return () => clearInterval(ticker);
  }, [isAutonomyActive, products, strategy]);

  return (
    <div id="autocommerce-main-viewport" className="min-h-screen bg-[#fdfdfb] flex text-[#121212] antialiased overflow-x-hidden">
      {/* Side Navigation Control Bar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAutonomyActive={isAutonomyActive}
        toggleAutonomy={() => setIsAutonomyActive(!isAutonomyActive)}
      />

      {/* Main Screen Panel View Body */}
      <main id="main-scroller" className="flex-1 p-6 sm:p-12 overflow-y-auto max-w-7xl mx-auto space-y-10">
        {/* Core View Router Switcher */}
        {activeTab === "dashboard" && (
          <Dashboard
            metrics={metrics}
            strategy={strategy}
            setStrategy={setStrategy}
            channels={channels}
            toggleChannel={handleToggleChannel}
            recentLogsCount={logs.length}
          />
        )}

        {activeTab === "autonomy" && (
          <LogsPanel
            logs={logs}
            onTriggerThinkingCycle={handleTriggerThinkingCycle}
            isThinking={isThinking}
            marketAnalysis={marketAnalysis}
          />
        )}

        {activeTab === "publishing" && (
          <AppPublisher
            deployment={deployment}
            setDeployment={setDeployment}
            onAddOperationLog={handleAddOperationLogChild}
          />
        )}

        {activeTab === "pricing" && (
          <ProductOptimizer
            products={products}
            setProducts={setProducts}
            onAddOperationLog={handleAddOperationLogChild}
          />
        )}

        {activeTab === "reviews" && (
          <SupportAgent
            reviews={reviews}
            setReviews={setReviews}
            onAddOperationLog={handleAddOperationLogChild}
          />
        )}
      </main>
    </div>
  );
}
