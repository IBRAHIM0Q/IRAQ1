import React, { useState } from "react";
import { 
  Apple, 
  Play, 
  Sparkles, 
  RefreshCw,
  Eye,
  AlertTriangle
} from "lucide-react";
import { StoreMetadata, DeploymentStatus } from "../types";

interface AppPublisherProps {
  deployment: DeploymentStatus;
  setDeployment: React.Dispatch<React.SetStateAction<DeploymentStatus>>;
  onAddOperationLog: (platform: 'App Store' | 'Google Play', action: string, status: 'success' | 'warning' | 'info' | 'optimization', revenueImpact: number, details: string) => void;
}

export default function AppPublisher({
  deployment,
  setDeployment,
  onAddOperationLog
}: AppPublisherProps) {
  // Store App Listing State
  const [storeMeta, setStoreMeta] = useState<StoreMetadata>({
    appName: "AutoGrip Express Store",
    shortDescription: "Order wireless mobile gaming accessories, console controller gadgets, and ergonomic tools.",
    fullDescription: "AutoGrip Express is your autonomous destination for ultimate gaming. Elevate your controller configuration with low-latency Bluetooth grips, premium haptic gaming triggers, tactical back paddings and protective travel cases.\n\nBrowse carefully authenticated electronics with secure one-click checkout, express global courier fulfillment, and live parcel delivery mapping. Over 10,000 satisfied mobile console players globally.",
    keywords: ["Gaming accessories", "Mobile controller", "Wireless gamepad", "Haptic triggers", "PlayStation Xbox grips"],
    category: "Shopping & E-Commerce",
    primaryColor: "#121212",
    accentColor: "#121212",
    features: ["Interactive Device Configurator", "Self-Optimizing Smart checkout", "Daily Live Flash Coupons"]
  });

  // App listing Inputs
  const [appNameInput, setAppNameInput] = useState("AutoGrip Console");
  const [nicheInput, setNicheInput] = useState("Wireless Console Controllers and Gaming Tech");
  const [accentColorInput, setAccentColorInput] = useState("#121212");
  const [featuresInput, setFeaturesInput] = useState("Dynamic discounts, Fast Apple Pay, Real-time stock status");

  const [isGeneratingMeta, setIsGeneratingMeta] = useState(false);
  const [isDeploying, setIsDeploying] = useState<"none" | "ios" | "android" | "both">("none");
  const [deployStep, setDeployStep] = useState("");
  const [isAppleConnected, setIsAppleConnected] = useState(false);
  const [isGoogleConnected, setIsGoogleConnected] = useState(false);

  // Call backend to generate store metadata using Gemini AI
  const handleGenerateAppListing = async () => {
    setIsGeneratingMeta(true);
    try {
      const response = await fetch("/api/gemini/generate-app", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appName: appNameInput,
          niche: nicheInput,
          primaryColor: accentColorInput,
          features: featuresInput.split(",").map(f => f.trim())
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate metadata");
      }

      const data = await response.json();
      if (data) {
        setStoreMeta({
          appName: data.appName || appNameInput,
          shortDescription: data.shortDescription || "",
          fullDescription: data.fullDescription || "",
          keywords: data.keywords || [],
          category: data.category || "Shopping",
          primaryColor: accentColorInput,
          accentColor: "#121212",
          features: data.features || ["Fast Shopping Checkout"]
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingMeta(false);
    }
  };

  // Launch Simulated App compilation and AppStore/PlayStore deployment
  const triggerDeploy = (platform: "ios" | "android" | "both") => {
    setIsDeploying(platform);
    setDeployStep("Compiling React Native code bundles...");

    setTimeout(() => {
      setDeployStep("Injecting AutoCommerce SDK client keys...");
      setTimeout(() => {
        setDeployStep(platform === "ios" ? "Uploading build to TestFlight / App Store Connect..." : "Uploading APK & Proguard files to Google Play Console...");
        setTimeout(() => {
          setDeployStep("Running automated lint & layout compliance test suite...");
          setTimeout(() => {
            setDeployStep("Submitting for review with human compliance officers...");
            setTimeout(() => {
              setIsDeploying("none");
              // Update state
              const updatedStatus = { ...deployment };
              const logDate = "Just now";

              if (platform === "both" || platform === "ios") {
                updatedStatus.ios = {
                  status: "reviewing",
                  version: incrementVersion(deployment.ios.version),
                  lastUpdated: logDate
                };
                onAddOperationLog(
                  "App Store",
                  "iOS Build Submitted",
                  "info",
                  0,
                  `Submitted ${storeMeta.appName} version ${updatedStatus.ios.version} to App Store Connect. Initial build passed automated pre-checks; now pending review.`
                );
              }

              if (platform === "both" || platform === "android") {
                updatedStatus.android = {
                  status: "published",
                  version: incrementVersion(deployment.android.version),
                  lastUpdated: logDate
                };
                onAddOperationLog(
                  "Google Play",
                  "Android App Live",
                  "success",
                  85.00,
                  `${storeMeta.appName} version ${updatedStatus.android.version} is fully approved and live on Google Play! Simulated visitors already interacting with automated app store pricing.`
                );
              }

              setDeployment(updatedStatus);
            }, 2000);
          }, 1500);
        }, 1500);
      }, 1500);
    }, 1500);
  };

  const incrementVersion = (current: string) => {
    const parts = current.split(".").map(Number);
    parts[2] += 1;
    if (parts[2] >= 10) {
      parts[2] = 0;
      parts[1] += 1;
    }
    return parts.join(".");
  };

  return (
    <div id="publishing-tab" className="space-y-10 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 border-b-2 border-black pb-6">
        <div>
          <h2 className="text-4xl font-serif font-black text-[#121212] tracking-tighter uppercase italic">
            App Publisher
          </h2>
          <p className="text-[#121212]/60 text-xs uppercase tracking-widest font-bold mt-1">
            Generate keyword-optimized app instances, inspect live store preview mockups, and deploy directly.
          </p>
        </div>
      </div>

      {/* Connection & Auth Setup */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Apple Connect Credentials Card */}
        <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] space-y-4">
          <div className="flex items-center justify-between border-b border-black/10 pb-2">
            <div className="flex items-center gap-2.5">
              <Apple className="h-5 w-5 text-black" />
              <h4 className="font-serif font-black text-base uppercase">Apple Connect</h4>
            </div>
            <span className={`px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest font-bold ${isAppleConnected ? "bg-black text-white" : "bg-neutral-100 text-slate-500 border border-neutral-300"}`}>
              {isAppleConnected ? "Connected" : "Pending"}
            </span>
          </div>
          <p className="text-[#121212]/70 text-xs leading-relaxed font-medium">
            Link account via Apple Store App-Specific Private Key file to configure automated releases and analytics syncing.
          </p>
          {!isAppleConnected ? (
            <div className="space-y-3 pt-1">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Issuer ID (e.g., 60533c3a)"
                  className="p-2 border border-black text-xs font-mono rounded-none"
                />
                <input
                  type="password"
                  placeholder="Key ID (e.g., P8KEY66)"
                  className="p-2 border border-black text-xs font-mono rounded-none"
                />
              </div>
              <button
                id="connect-apple-btn"
                onClick={() => setIsAppleConnected(true)}
                className="w-full bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-widest py-2 px-3 border border-black rounded-none cursor-pointer transition-colors duration-200"
              >
                Authenticate Connection
              </button>
            </div>
          ) : (
            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-green-800 font-bold uppercase font-sans tracking-wider text-[10px]">✓ Secure Tunnel Active</span>
              <button
                id="disconnect-apple-btn"
                onClick={() => setIsAppleConnected(false)}
                className="text-red-600 hover:underline uppercase text-[10px] tracking-wider font-extrabold"
              >
                Revoke auth
              </button>
            </div>
          )}
        </div>

        {/* Google Play Credentials Card */}
        <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] space-y-4">
          <div className="flex items-center justify-between border-b border-black/10 pb-2">
            <div className="flex items-center gap-2.5">
              <Play className="h-5 w-5 text-black grayscale" />
              <h4 className="font-serif font-black text-base uppercase">Google Play Sync</h4>
            </div>
            <span className={`px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest font-bold ${isGoogleConnected ? "bg-black text-white" : "bg-neutral-100 text-slate-500 border border-neutral-300"}`}>
              {isGoogleConnected ? "Connected" : "Pending"}
            </span>
          </div>
          <p className="text-[#121212]/70 text-xs leading-relaxed font-medium">
            Configure authorization using a Google Cloud Service Account JSON key mapped with Play Store publishing access.
          </p>
          {!isGoogleConnected ? (
            <div className="space-y-3 pt-1">
              <input
                type="text"
                placeholder="Developer Account Service Email"
                className="w-full p-2 border border-black text-xs font-mono rounded-none"
              />
              <button
                id="connect-google-btn"
                onClick={() => setIsGoogleConnected(true)}
                className="w-full bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-widest py-2 px-3 border border-black rounded-none cursor-pointer transition-colors duration-200"
              >
                Upload JSON Token Key
              </button>
            </div>
          ) : (
            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-green-800 font-bold uppercase font-sans tracking-wider text-[10px]">✓ Secure Tunnel Active</span>
              <button
                id="disconnect-google-btn"
                onClick={() => setIsGoogleConnected(false)}
                className="text-red-600 hover:underline uppercase text-[10px] tracking-wider font-extrabold"
              >
                Revoke auth
              </button>
            </div>
          )}
        </div>
      </div>

      {/* AI Listing Builder & Mockup Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 5 cols: AI Controls Form */}
        <div className="lg:col-span-5 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] space-y-6">
          <div className="flex items-baseline gap-2 border-b border-black pb-3">
            <Sparkles className="h-4.5 w-4.5 text-black" />
            <h4 className="font-serif font-black text-lg text-black uppercase">App Meta Copywrite</h4>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Target App Title</label>
              <input
                id="input-appname"
                type="text"
                value={appNameInput}
                onChange={(e) => setAppNameInput(e.target.value)}
                className="w-full p-2.5 border border-black rounded-none text-xs font-bold text-black"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Store Niche Tone</label>
              <textarea
                id="textarea-niche"
                rows={2}
                value={nicheInput}
                onChange={(e) => setNicheInput(e.target.value)}
                className="w-full p-2.5 border border-black rounded-none text-xs text-black font-semibold"
                placeholder="e.g. Handmade vegan leather wallets"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Mock Accent Color</label>
                <div className="flex items-center gap-2">
                  <input
                    id="input-color-accent"
                    type="color"
                    value={accentColorInput}
                    onChange={(e) => setAccentColorInput(e.target.value)}
                    className="w-9 h-9 border border-black cursor-pointer rounded-none"
                  />
                  <span className="text-xs font-mono">{accentColorInput}</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Key Features</label>
                <input
                  id="input-features"
                  type="text"
                  value={featuresInput}
                  onChange={(e) => setFeaturesInput(e.target.value)}
                  className="w-full p-2.5 border border-black text-xs font-semibold rounded-none"
                  placeholder="Fast shipping"
                />
              </div>
            </div>

            {/* Submit generator btn */}
            <button
              id="generate-meta-btn"
              onClick={handleGenerateAppListing}
              disabled={isGeneratingMeta}
              className="w-full py-3 px-4 bg-black hover:bg-neutral-800 text-white font-black text-xs uppercase tracking-widest border-2 border-black rounded-none flex items-center justify-center gap-2 transition-all duration-300 shadow-[2px_2px_0_#121212] cursor-pointer"
            >
              {isGeneratingMeta ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-white" />
                  <span>Gemini drafting copywriter resources...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-emerald-300" />
                  <span>Write Copy with Gemini AI</span>
                </>
              )}
            </button>
          </div>

          {/* Compilation and Deployment Console */}
          <div className="pt-6 border-t border-black/10 space-y-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Active App Distribution</span>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#f0f0eb]/50 border border-black space-y-1">
                <span className="text-slate-500 font-bold block text-[9px]">App Store Review v.{deployment.ios.version}</span>
                <strong className={`uppercase text-[9px] font-extrabold ${deployment.ios.status === "published" ? "text-green-700" : "text-amber-700"}`}>
                  Status: {deployment.ios.status}
                </strong>
                <span className="text-[9px] font-mono text-slate-400 block pt-0.5">Updated: {deployment.ios.lastUpdated}</span>
              </div>

              <div className="p-3 bg-[#f0f0eb]/50 border border-black space-y-1">
                <span className="text-slate-500 font-bold block text-[9px]">Google Play v.{deployment.android.version}</span>
                <strong className={`uppercase text-[9px] font-extrabold ${deployment.android.status === "published" ? "text-green-700" : "text-amber-700"}`}>
                  Status: {deployment.android.status}
                </strong>
                <span className="text-[9px] font-mono text-slate-400 block pt-0.5">Updated: {deployment.android.lastUpdated}</span>
              </div>
            </div>

            {isDeploying !== "none" ? (
              <div className="p-4 bg-black text-white rounded-none font-mono text-xs space-y-2 border border-black">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5 mb-1.5 font-sans">
                  <span className="text-[#f0f0eb]/70 uppercase tracking-widest text-[9px] font-bold">Autonomous SDK Bundler</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <div className="flex items-center gap-2 text-slate-200 animate-pulse">
                  <RefreshCw className="h-3 w-3 animate-spin text-emerald-400" />
                  <span>{deployStep}</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  id="deploy-ios-btn"
                  onClick={() => triggerDeploy("ios")}
                  disabled={!isAppleConnected}
                  className={`py-2 px-3 text-[10px] font-black uppercase tracking-widest border border-black flex items-center justify-center gap-1.5 rounded-none cursor-pointer ${isAppleConnected ? "bg-black text-white hover:bg-neutral-800" : "bg-white text-slate-400 cursor-not-allowed border-black/10"}`}
                >
                  <Apple className="h-3.5 w-3.5 fill-current" />
                  <span>Deploy iOS Build</span>
                </button>
                <button
                  id="deploy-android-btn"
                  onClick={() => triggerDeploy("android")}
                  disabled={!isGoogleConnected}
                  className={`py-2 px-3 text-[10px] font-black uppercase tracking-widest border border-black flex items-center justify-center gap-1.5 rounded-none cursor-pointer ${isGoogleConnected ? "bg-black text-white hover:bg-neutral-800" : "bg-white text-slate-400 cursor-not-allowed border-black/10"}`}
                >
                  <Play className="h-3.5 w-3.5 fill-current grayscale" />
                  <span>Deploy Android</span>
                </button>
              </div>
            )}
            {!isAppleConnected && !isGoogleConnected && (
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-700 flex items-center gap-1">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Authentication key recommended prior to deploying.
              </span>
            )}
          </div>
        </div>

        {/* Right 7 cols: Side-by-Side Mobile Previews */}
        <div className="lg:col-span-12 xl:col-span-7 bg-[#f0f0eb]/30 p-6 border-2 border-black shadow-[4px_4px_0px_#121212] space-y-6">
          <div className="flex justify-between items-baseline border-b-2 border-black pb-4">
            <div>
              <h5 className="font-serif font-black text-xl text-black uppercase">Adaptive Device Rendering</h5>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Active listing mockup visualization</p>
            </div>
            <div className="flex bg-white px-2.5 py-1 text-black font-black border border-black text-[9px] uppercase tracking-widest gap-1 shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
              <Eye className="h-3 w-3 mt-0.5" /> Preview Mapped
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center">
            
            {/* Device 1: iPhone App Store Device Container */}
            <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0_#121212] max-w-[280px] w-full mx-auto flex flex-col">
              <div className="flex justify-between items-center text-[8px] font-mono text-neutral-500 pb-2 font-bold select-none uppercase tracking-widest">
                <span>9:41 AM</span>
                <span className="h-1.5 w-12 bg-black/40 rounded-full" />
                <span>5G LTE</span>
              </div>

              {/* iOS View */}
              <div className="bg-[#fcfcf9] border border-black flex flex-col p-3 text-[#121212] flex-1 min-h-[440px] relative overflow-hidden font-sans">
                {/* iOS Header App Store App listing preview */}
                <div className="flex gap-2.5 pt-2 pb-3 border-b border-[#121212]/10">
                  <div className="h-12 w-12 flex items-center justify-center text-xl font-bold bg-[#121212] text-white">
                    🛒
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <h6 className="text-[13px] font-extrabold tracking-tight text-black leading-tight truncate">{storeMeta.appName}</h6>
                    <span className="text-[9px] text-neutral-500 font-black block uppercase tracking-wider">{storeMeta.category}</span>
                    <button className="px-3.5 py-0.5 mt-1 bg-black text-white font-black text-[8px] uppercase tracking-wider">
                      GET
                    </button>
                  </div>
                </div>

                {/* Subtitle / Dev Stats */}
                <div className="grid grid-cols-3 gap-1 py-1 px-1 border-b border-[#121212]/10 text-center text-[7px] font-bold uppercase tracking-widest">
                  <div className="border-r border-[#121212]/10">
                    <span className="text-[6px] text-slate-400 block">Rating</span>
                    <strong className="text-[9px] text-black">4.9 ★</strong>
                  </div>
                  <div className="border-r border-[#121212]/10">
                    <span className="text-[6px] text-slate-400 block">Age</span>
                    <strong className="text-[9px] text-black">4+</strong>
                  </div>
                  <div>
                    <span className="text-[6px] text-slate-400 block">Developer</span>
                    <strong className="text-[9px] text-black truncate block">AutoInc</strong>
                  </div>
                </div>

                {/* Simulated Screen Body */}
                <div className="flex-1 py-2.5 space-y-3 overflow-y-auto pr-1">
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">Tagline Description</span>
                    <p className="text-[11px] text-[#121212] font-serif italic leading-relaxed">{storeMeta.shortDescription}</p>
                  </div>

                  {/* App Screenshots Previews */}
                  <div className="space-y-1.5">
                    <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">Display Layout Mockup</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="bg-[#f0f0eb] p-2 border border-black text-[9px] space-y-1">
                        <div className="h-1.5 w-10 bg-black/30" />
                        <div className="h-4 flex items-center justify-center font-bold text-black border border-black text-[7px] uppercase tracking-widest bg-white">
                          PR-COUPON
                        </div>
                        <div className="h-1 w-full bg-black/10" />
                      </div>
                      <div className="bg-[#f0f0eb] p-2 border border-black text-[9px] space-y-1">
                        <div className="h-1.5 w-8 bg-black/30" />
                        <div className="h-4 flex items-center justify-center font-black text-white uppercase text-[5px] bg-black">
                          AI CHECKOUT
                        </div>
                        <div className="h-1 w-full bg-black/10" />
                      </div>
                    </div>
                  </div>

                  {/* Full Description preview */}
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase tracking-wider font-extrabold text-neutral-400">Full Store Description</span>
                    <p className="text-[10px] text-slate-600 leading-normal line-clamp-4 font-serif">{storeMeta.fullDescription}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Device 2: Google Play Android Container */}
            <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0_#121212] max-w-[280px] w-full mx-auto flex flex-col">
              <div className="flex justify-between items-center text-[8px] font-mono text-neutral-500 pb-2 font-bold select-none uppercase tracking-widest">
                <span>9:41 AM LTE</span>
                <span className="h-1 w-1 bg-black rounded-full" />
                <span>84%</span>
              </div>

              {/* Android View */}
              <div className="bg-[#fcfcf9] border border-black flex flex-col p-3 text-slate-950 flex-1 min-h-[440px] relative overflow-hidden font-sans">
                {/* Google Play App header */}
                <div className="flex gap-2.5 pt-2 pb-3 border-b border-[#121212]/10">
                  <div className="h-12 w-12 flex items-center justify-center text-xl font-bold bg-[#121212] text-white">
                    🛍️
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <h6 className="text-[13px] font-extrabold text-[#121212] truncate leading-none">{storeMeta.appName}</h6>
                    <span className="text-[9px] text-[#121212]/60 font-bold block uppercase tracking-wide">eSim Smart Shopping</span>
                    <span className="text-[7px] text-slate-400 block font-bold uppercase tracking-wider">CONTAINS ADS • IN-APP</span>
                  </div>
                </div>

                {/* Play Install Action */}
                <div className="py-2">
                  <button className="w-full py-1.5 bg-black text-white font-black text-[10px] uppercase tracking-widest border border-black hover:bg-neutral-800">
                    Install App
                  </button>
                </div>

                {/* Subtitle / Rating scroll */}
                <div className="flex gap-3 justify-between py-1 border-t border-b border-black/10 text-center text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                  <div>
                    <strong>4.9 ★</strong>
                    <span className="block text-[6px]">84 reviews</span>
                  </div>
                  <div className="border-l border-r border-[#121212]/10 px-2 flex-1">
                    <strong>10K+</strong>
                    <span className="block text-[6px]">Downloads</span>
                  </div>
                  <div>
                    <strong>Rated E</strong>
                    <span className="block text-[6px]">Everyone</span>
                  </div>
                </div>

                {/* Screen Body */}
                <div className="flex-1 py-2.5 space-y-3 overflow-y-auto pr-1">
                  <div className="space-y-1">
                    <strong className="text-[8px] uppercase tracking-widest font-black text-black block">About this app</strong>
                    <p className="text-[11px] text-[#121212]/80 leading-relaxed font-serif">{storeMeta.shortDescription}</p>
                  </div>

                  {/* Highlights section */}
                  <div className="space-y-1.5">
                    <strong className="text-[8px] uppercase tracking-widest font-black text-black block">Highlights Map</strong>
                    <div className="flex flex-wrap gap-1">
                      {storeMeta.features.slice(0, 3).map((f, i) => (
                        <span key={i} className="text-[8px] font-bold uppercase p-1 bg-white border border-black text-black">
                          ✓ {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Android Description */}
                  <div className="space-y-1">
                    <strong className="text-[8px] uppercase tracking-widest font-black text-black block">Keywords & tags</strong>
                    <div className="flex flex-wrap gap-1.5">
                      {storeMeta.keywords.map((kw, i) => (
                        <span key={i} className="text-[8px] bg-[#f0f0eb] text-black px-1.5 py-0.5 border border-black/10 font-mono font-bold uppercase">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
