import React, { useState } from "react";
import { CustomerReview } from "../data";
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  Settings, 
  RefreshCw, 
  Clock,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SupportAgentProps {
  reviews: CustomerReview[];
  setReviews: React.Dispatch<React.SetStateAction<CustomerReview[]>>;
  onAddOperationLog: (platform: 'Shopify' | 'Amazon' | 'App Store' | 'Google Play', action: string, status: 'success' | 'warning' | 'info' | 'optimization', revenueImpact: number, details: string) => void;
}

export default function SupportAgent({
  reviews,
  setReviews,
  onAddOperationLog
}: SupportAgentProps) {
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null);
  const [draftReplyPolicy, setDraftReplyPolicy] = useState("Empathetic, brand-focused, and offer a discount coupon if they express frustration.");
  const [isDrafting, setIsDrafting] = useState(false);
  
  // Dynamic Reply draft states
  const [generatedReply, setGeneratedReply] = useState("");
  const [sentimentResult, setSentimentResult] = useState("");

  const triggerDraftingReply = async (review: CustomerReview) => {
    setIsDrafting(true);
    setActiveReviewId(review.id);
    setGeneratedReply("");
    setSentimentResult("");

    try {
      const response = await fetch("/api/gemini/reply-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: review.reviewer,
          review: review.comment,
          rating: review.rating,
          replyPolicy: draftReplyPolicy
        })
      });

      if (!response.ok) throw new Error("Could not draft review reply");
      const data = await response.json();
      if (data) {
        setGeneratedReply(data.replyText || "");
        setSentimentResult(data.sentiment || "positive");
      }
    } catch (e) {
      console.error(e);
      setGeneratedReply(`Hi ${review.reviewer}, thank you for reaching out. We apologize for any layout confusion you faced. Please check our updated release v1.1.2 or contact live human support!`);
      setSentimentResult("neutral");
    } finally {
      setIsDrafting(false);
    }
  };

  const submitReplyToStore = (rId: string) => {
    if (!generatedReply.trim()) return;

    const rObj = reviews.find((rv) => rv.id === rId);
    if (!rObj) return;

    setReviews(reviews.map((rv) => {
      if (rv.id === rId) {
        return {
          ...rv,
          status: "replied",
          replyText: generatedReply
        };
      }
      return rv;
    }));

    onAddOperationLog(
      rObj.source === "Shopify" ? "Shopify" : (rObj.source === "App Store" ? "App Store" : "Google Play"),
      "AI Review Responded",
      "success",
      0,
      `AI Customer Response Bot submitted verified reply draft to customer '${rObj.reviewer}' on storefront review stream.`
    );

    setActiveReviewId(null);
    setGeneratedReply("");
    setSentimentResult("");
  };

  return (
    <div id="reviews-tab" className="space-y-10 font-sans">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 border-b-2 border-black pb-6">
        <div>
          <h2 className="text-4xl font-serif font-black text-[#121212] tracking-tighter uppercase italic">
            Customer Care AI
          </h2>
          <p className="text-[#121212]/60 text-xs uppercase tracking-widest font-bold mt-1">
            Autonomous responses to user comments, storefront ratings, and Shopify feed threads.
          </p>
        </div>
      </div>

      {/* Grid splits comments & policy setup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column 4 cols: Customer Policy setup */}
        <div className="lg:col-span-4 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] space-y-6 self-start">
          <div className="flex items-center gap-2 border-b border-black pb-3">
            <Settings className="h-4.5 w-4.5 text-black" />
            <h4 className="font-serif font-black uppercase text-base text-black">Responder Rules</h4>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] uppercase font-bold text-slate-500 block">AI Personality & Tone</label>
            <textarea
              id="textarea-policy"
              rows={4}
              value={draftReplyPolicy}
              onChange={(e) => setDraftReplyPolicy(e.target.value)}
              className="w-full text-xs p-2.5 border border-black rounded-none text-black font-semibold leading-relaxed"
              placeholder="e.g. Friendly, apologetic, dynamic promo code, offer free gift card"
            />
            <span className="text-[10px] text-slate-400 block leading-normal">
              Edit guidelines above to dynamically direct how Gemini reacts to frustrated ratings.
            </span>
          </div>

          <div className="p-4 bg-[#f0f0eb]/50 border border-black space-y-2 text-xs">
            <span className="font-bold uppercase tracking-wider block text-black">Autonomy Policy:</span>
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold font-sans">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse shrink-0" />
              <span className="uppercase text-[9px] tracking-widest">Auto-Publish Enabled (Rating &gt; 4)</span>
            </div>
            <p className="text-[10.5px] leading-relaxed text-[#121212]/75 pt-1">
              Low rating complaints are put on holds for visual review prior to transmitting back to Shopify.
            </p>
          </div>
        </div>

        {/* Middle Column 8 cols: Reviews table stream */}
        <div className="lg:col-span-8 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#121212] space-y-6">
          <div className="flex items-center justify-between border-b border-black pb-3">
            <div className="flex items-center gap-1.5">
              <MessageSquare className="h-4.5 w-4.5 text-black" />
              <h4 className="font-serif font-black uppercase text-lg text-black">Live Customer Feedback Streams</h4>
            </div>
            <span className="text-[10px] text-[#121212]/50 font-mono font-black uppercase tracking-widest">3 Items Logged</span>
          </div>

          <div className="space-y-6">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className={`p-5 border transition-all relative rounded-none ${
                  activeReviewId === rev.id ? "bg-[#f0f0eb]/25 border-black/80 shadow-[3px_3px_0_#121212]" : "bg-white border-black/20 hover:border-black/55"
                }`}
              >
                {/* Visual side bar line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-black" />

                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-black text-white flex items-center justify-center font-black text-xs">
                      {rev.reviewer.charAt(0)}
                    </div>
                    <div>
                      <strong className="text-sm text-black font-extrabold uppercase tracking-tight block">{rev.reviewer}</strong>
                      <span className="text-[9px] text-[#121212]/50 font-mono font-black uppercase tracking-widest">{rev.date} via {rev.source}</span>
                    </div>
                  </div>

                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={`text-sm tracking-tighter ${i < rev.rating ? "text-amber-500" : "text-slate-200"}`}>★</span>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-black font-serif italic leading-relaxed pt-3 pl-4 border-l-2 border-black/25 mt-2">
                  "{rev.comment}"
                </p>

                {/* Published reply showcase */}
                {rev.status === "replied" && rev.replyText && (
                  <div className="mt-4 p-4 bg-green-50 border border-green-700 text-xs">
                    <span className="font-black text-green-950 text-[9px] uppercase font-mono tracking-widest block mb-1">✓ Live Reply Published</span>
                    <p className="text-green-900 italic font-serif">"{rev.replyText}"</p>
                  </div>
                )}

                {/* Review action tools buttons */}
                {rev.status === "pending" && (
                  <div className="mt-4 pt-3 border-t border-black/10 flex flex-col sm:flex-row justify-between gap-3 items-start sm:items-center">
                    {activeReviewId === rev.id && isDrafting ? (
                      <span className="text-[9px] uppercase tracking-widest font-black text-black font-mono flex items-center gap-1.5 py-1">
                        <RefreshCw className="h-3 w-3 animate-spin text-black" /> Drafting response via Gemini...
                      </span>
                    ) : (
                      <span className="text-[9.5px] uppercase tracking-widest text-amber-700 font-extrabold flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> Pending Autonomous Review
                      </span>
                    )}

                    <div className="flex items-center gap-2 self-end">
                      <button
                        id={`draft-reply-btn-${rev.id}`}
                        onClick={() => triggerDraftingReply(rev)}
                        className="px-4 py-2 bg-black hover:bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest border border-black rounded-none cursor-pointer flex items-center gap-1"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                        <span>AI Response Draft</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Internal reply form drawers */}
                {activeReviewId === rev.id && !isDrafting && generatedReply && (
                  <div className="mt-4 p-4 bg-[#f0f0eb]/50 border-2 border-black rounded-none space-y-3">
                    <div className="flex justify-between items-center text-[9px] font-mono leading-none border-b border-black pb-2">
                      <span className="text-black uppercase font-black tracking-widest">Interactive Reviewer Assist</span>
                      {sentimentResult && (
                        <span className="px-2 py-0.5 rounded-none bg-black text-white font-black tracking-widest uppercase text-[8px]">
                          Sentiment: {sentimentResult}
                        </span>
                      )}
                    </div>

                    <textarea
                      id="reply-sandbox-textarea"
                      rows={3}
                      value={generatedReply}
                      onChange={(e) => setGeneratedReply(e.target.value)}
                      className="w-full text-xs p-2.5 border border-black bg-white rounded-none text-black font-semibold font-sans leading-relaxed"
                    />

                    <div className="flex justify-end gap-2 text-[10px] font-bold uppercase tracking-wider pt-1">
                      <button
                        onClick={() => { setActiveReviewId(null); setGeneratedReply(""); }}
                        className="px-3 py-1.5 bg-white border border-black rounded-none text-black cursor-pointer hover:bg-neutral-50"
                      >
                        Dismiss
                      </button>
                      <button
                        id="submit-reply-store-btn"
                        onClick={() => submitReplyToStore(rev.id)}
                        className="px-3 py-1.5 bg-black text-white border border-black rounded-none flex items-center gap-1 hover:bg-neutral-800 cursor-pointer"
                      >
                        <Send className="h-3 w-3 text-white" /> Publish Response
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
