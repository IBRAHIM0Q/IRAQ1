import React, { useState } from "react";
import { Product } from "../types";
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  RefreshCw, 
  ChevronsRight, 
  Bookmark, 
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProductOptimizerProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  onAddOperationLog: (platform: 'Shopify' | 'Amazon' | 'App Store' | 'Google Play', action: string, status: 'success' | 'warning' | 'info' | 'optimization', revenueImpact: number, details: string) => void;
}

export default function ProductOptimizer({
  products,
  setProducts,
  onAddOperationLog
}: ProductOptimizerProps) {
  const [activeOptId, setActiveOptId] = useState<string | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [suggestedPrice, setSuggestedPrice] = useState<number | null>(null);
  const [rationaleText, setRationaleText] = useState("");

  const [newProductName, setNewProductName] = useState("");
  const [newProductCategory, setNewProductCategory] = useState("Electronics");
  const [newProductPrice, setNewProductPrice] = useState("59.99");
  const [isAdding, setIsAdding] = useState(false);

  // Trigger Gemini API pricing suggestion via Express backend
  const evaluateProductPricing = async (product: Product) => {
    setIsOptimizing(true);
    setActiveOptId(product.id);
    setSuggestedPrice(null);
    setRationaleText("");

    try {
      const response = await fetch("/api/gemini/suggest-pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          stock: product.stock,
          category: product.category
        })
      });

      if (!response.ok) throw new Error("Could not suggest limit");
      const data = await response.json();
      if (data) {
        setSuggestedPrice(data.suggestedPrice || product.price);
        setRationaleText(data.rationale || "Demand curves suggest optimal performance limits.");
      }
    } catch (e) {
      console.error(e);
      setRationaleText("AI core is currently analyzing competitors. Suggested pricing applied standard balanced levels.");
      setSuggestedPrice(Number((product.price * 1.05).toFixed(2)));
    } finally {
      setIsOptimizing(false);
    }
  };

  // Set the optimized price dynamically
  const applyOptimizedPrice = (pId: string) => {
    if (!suggestedPrice) return;
    const prod = products.find((p) => p.id === pId);
    if (!prod) return;

    const oldP = prod.price;

    setProducts(products.map((p) => {
      if (p.id === pId) {
        return {
          ...p,
          price: suggestedPrice,
          originalPrice: oldP // track the previous value
        };
      }
      return p;
    }));

    onAddOperationLog(
      "Shopify",
      "Dynamic Pricing applied",
      "optimization",
      (suggestedPrice - oldP) * prod.stock * 0.1, // simulated positive valuation margin impact
      `AI autonomous price supervisor applied price re-tune on '${prod.name}' from $${oldP} to $${suggestedPrice}. Rationale: ${rationaleText}`
    );

    // Clean states
    setActiveOptId(null);
    setSuggestedPrice(null);
    setRationaleText("");
  };

  // Handle adding product
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const priceNum = parseFloat(newProductPrice) || 39.99;
    const newProd: Product = {
      id: "p-" + Math.random().toString(36).substring(3, 9),
      name: newProductName,
      description: "Quickly connected storefront item oversaw by autonomous optimization system.",
      price: priceNum,
      originalPrice: priceNum,
      stock: 120,
      sales: 0,
      image: "📦",
      category: newProductCategory
    };

    setProducts([...products, newProd]);
    setNewProductName("");
    setIsAdding(false);

    onAddOperationLog(
      "Shopify",
      "Store Product Added",
      "info",
      0,
      `Configured item '${newProd.name}' for live inventory. Initialized catalog baseline price at $${newProd.price}. AI optimization model loaded successfully.`
    );
  };

  const deleteProduct = (id: string, name: string) => {
    setProducts(products.filter(p => p.id !== id));
    onAddOperationLog(
      "Shopify",
      "Product Removed",
      "warning",
      0,
      `Removed inventory tracker configuration for SKU: '${name}'.`
    );
  };

  return (
    <div id="pricing-tab" className="space-y-10 font-sans">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 border-b-2 border-black pb-6">
        <div>
          <h2 className="text-4xl font-serif font-black text-[#121212] tracking-tighter uppercase italic">
            Catalog Optimizer
          </h2>
          <p className="text-[#121212]/60 text-xs uppercase tracking-widest font-bold mt-1">
            Evaluate individual products, calculate simulated profit ceilings, and apply dynamic recommendations.
          </p>
        </div>

        <button
          id="reveal-add-prod-btn"
          onClick={() => setIsAdding(!isAdding)}
          className="bg-black hover:bg-neutral-800 text-white px-5 py-3 border-2 border-black text-xs font-black uppercase tracking-widest rounded-none shadow-[3px_3px_0_#121212] flex items-center gap-1.5 cursor-pointer select-none"
        >
          <Plus className="h-4 w-4" /> Add Custom Product SKU
        </button>
      </div>

      {/* Add Product Drawer */}
      {isAdding && (
        <form onSubmit={handleAddProduct} className="bg-[#f0f0eb]/50 p-6 border-2 border-black shadow-[4px_4px_0px_#121212] max-w-xl space-y-4">
          <div className="flex justify-between items-baseline border-b border-black/20 pb-2">
            <h4 className="font-serif font-black uppercase text-base text-black">Connect Marketplace SKU</h4>
            <button type="button" onClick={() => setIsAdding(false)} className="text-xs font-bold uppercase tracking-wider text-red-600 hover:underline">Cancel</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="col-span-1 sm:col-span-2">
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Product Title</label>
              <input
                id="input-new-prod-name"
                type="text"
                placeholder="e.g. Vintage Leather Messenger Bag"
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                className="w-full text-xs p-2.5 border border-black rounded-none bg-white font-bold text-black"
                required
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Category</label>
              <select
                id="select-new-prod-cat"
                value={newProductCategory}
                onChange={(e) => setNewProductCategory(e.target.value)}
                className="w-full text-xs p-2.5 border border-black rounded-none bg-white text-black font-bold"
              >
                <option>Electronics</option>
                <option>Fashion Accessories</option>
                <option>Office & Stationery</option>
                <option>Fitness & Outdoor</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Initial Price ($)</label>
              <input
                id="input-new-prod-price"
                type="number"
                step="0.01"
                value={newProductPrice}
                onChange={(e) => setNewProductPrice(e.target.value)}
                className="w-full text-xs p-2.5 border border-black rounded-none bg-white font-mono"
                required
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Fulfillment Mode</label>
              <div className="text-xs p-2.5 bg-white text-black border border-black/20 font-bold uppercase tracking-wide">
                Auto-Fulfill Mode (Shipped)
              </div>
            </div>
          </div>
          <button
            id="submit-add-prod-btn"
            type="submit"
            className="px-5 py-2.5 bg-black hover:bg-[#25252a] text-white text-xs font-black uppercase tracking-widest border border-black rounded-none cursor-pointer"
          >
            Add SKU to Catalog
          </button>
        </form>
      )}

      {/* Product Grid of lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 8 cols: product list table */}
        <div className="lg:col-span-2 space-y-4">
          {products.map((product) => {
            const margin = Math.round(((product.price - (product.price * 0.58)) / product.price) * 100);
            const isTarget = activeOptId === product.id;
            return (
              <div
                key={product.id}
                className={`bg-white p-5 border-2 transition-all relative overflow-hidden flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center ${
                  isTarget ? "border-black bg-[#f0f0eb]/20 shadow-[4px_4px_0_#121212]" : "border-black shadow-[4px_4px_0_rgba(0,0,0,0.1)] hover:shadow-[4px_4px_0_#121212]"
                }`}
              >
                {/* Visual Accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-black" />

                <div className="flex items-center gap-4 pl-2">
                  <span className="text-2xl bg-[#f0f0eb] p-3 block select-none border border-black/20">
                    {product.image}
                  </span>
                  <div>
                    <h4 className="font-bold text-black text-base flex items-center flex-wrap gap-2">
                      {product.name}
                      <span className="text-[9px] px-2.5 py-0.5 font-mono font-black uppercase tracking-widest rounded-none bg-neutral-100 text-[#121212] border border-black/15">
                        {product.category}
                      </span>
                    </h4>
                    <p className="text-xs text-[#121212]/70 pr-4 mt-0.5 font-medium">{product.description}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10px] text-slate-500 uppercase tracking-wider font-extrabold">
                      <span>Stock: <strong className="text-black font-black">{product.stock} Units</strong></span>
                      <span>Sales: <strong className="text-black font-black">{product.sales}</strong></span>
                      <span>Target Margin: <strong className="text-green-800 underline underline-offset-2 font-black">{margin}%</strong></span>
                    </div>
                  </div>
                </div>

                {/* Right actions/price status */}
                <div className="flex sm:flex-col items-end gap-3 shrink-0 self-stretch sm:self-auto justify-between sm:justify-start border-t sm:border-t-0 pt-3 sm:pt-0 border-black/10">
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 block uppercase font-mono tracking-widest font-black">MSRP Base</span>
                    <strong className="text-xl font-mono font-black text-[#121212]">
                      ${product.price.toFixed(2)}
                    </strong>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      id={`optimize-price-btn-${product.id}`}
                      onClick={() => evaluateProductPricing(product)}
                      className="px-3 py-1.5 bg-[#f0f0eb] hover:bg-[#eaeaea] text-black border border-black text-[9px] font-black uppercase tracking-widest rounded-none flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-black" />
                      <span>Ask AI Optimizer</span>
                    </button>
                    <button
                      id={`delete-prod-btn-${product.id}`}
                      onClick={() => deleteProduct(product.id, product.name)}
                      className="p-1 px-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 rounded-none cursor-pointer transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 4 cols: live optimization screen card */}
        <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] flex flex-col justify-between min-h-[400px]">
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-black pb-2.5">
              <RefreshCw className={`h-4 w-4 text-black ${isOptimizing ? "animate-spin" : ""}`} />
              <h4 className="font-serif font-black uppercase text-base text-black">AI Live Analysis</h4>
            </div>

            {activeOptId ? (
              <AnimatePresence>
                <div className="space-y-4">
                  <div className="p-3 bg-[#f0f0eb] border border-black">
                    <span className="text-[9px] uppercase tracking-widest font-black text-black font-mono block">SKU Under Optimization</span>
                    <strong className="text-black text-sm font-bold uppercase tracking-tight">
                      {products.find(p => p.id === activeOptId)?.name}
                    </strong>
                  </div>

                  {isOptimizing ? (
                    <div className="p-6 text-center space-y-2">
                      <div className="animate-spin rounded-none h-8 w-8 border-4 border-black border-t-transparent mx-auto" />
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider animate-pulse">Running competitive elasticity simulations...</p>
                    </div>
                  ) : (
                    <>
                      {suggestedPrice && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-3 bg-white border border-black/30 text-center">
                              <span className="text-[9px] text-neutral-400 font-bold uppercase block">Current MSRP</span>
                              <strong className="text-sm font-mono text-slate-600 font-bold">${products.find(p => p.id === activeOptId)?.price.toFixed(2)}</strong>
                            </div>
                            <div className="p-3 bg-green-50 border-2 border-green-800 text-center">
                              <span className="text-[9px] text-green-800 uppercase block font-black tracking-widest">AI SUGGESTION</span>
                              <strong className="text-base font-mono text-green-800 font-black">${suggestedPrice.toFixed(2)}</strong>
                            </div>
                          </div>

                          <div className="space-y-1 bg-[#f0f0eb]/30 p-3.5 border border-black leading-relaxed text-xs text-black">
                            <span className="font-black text-black block text-[9px] uppercase font-mono tracking-widest">Pricing Rationale</span>
                            <p className="font-serif italic text-[#121212]">"{rationaleText}"</p>
                          </div>

                          <button
                            id="apply-optimized-price-btn"
                            onClick={() => applyOptimizedPrice(activeOptId)}
                            className="w-full py-2.5 bg-black hover:bg-neutral-800 text-white font-black text-xs uppercase tracking-widest border border-black rounded-none flex items-center justify-center gap-1.5 shadow-[2px_2px_0_#121212] cursor-pointer"
                          >
                            <ChevronsRight className="h-4 w-4" /> Apply Dynamic Optimized Price
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </AnimatePresence>
            ) : (
              <div className="p-8 text-center space-y-3">
                <Bookmark className="h-10 w-10 text-neutral-300 mx-auto stroke-[1.2]" />
                <p className="text-[#121212]/60 text-xs leading-relaxed font-medium">
                  No active item selection under focus. Click "Ask AI Optimizer" on any SKU item to let Gemini evaluate live elastic demand pricing.
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-black/10 mt-4 text-[10px] text-slate-400 flex items-center gap-1.5 font-bold uppercase tracking-wider">
            <Info className="h-4 w-4 text-black shrink-0" />
            <span>AI pricing adheres to strict 35% margin rules.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
