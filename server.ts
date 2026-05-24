import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client strictly using the Node SDK guidelines
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Endpoint: Generate App Store Listing and Configs using Gemini
app.post("/api/gemini/generate-app", async (req, res) => {
  try {
    const { appName, niche, features, primaryColor } = req.body;
    if (!appName || !niche) {
      return res.status(400).json({ error: "appName and niche are required parameters." });
    }

    const featureList = features && features.length > 0 ? features.join(", ") : "general-purpose shopping";

    const prompt = `You are an expert mobile e-commerce designer and SaaS copywriter. Create highly converting and polished Google Play Store and Apple App Store listing descriptions for an app called "${appName}".
Niche of the Store: ${niche}
Core Features to highlight: ${featureList}
Primary UI Theme Accent: ${primaryColor || "#3b82f6"}

Please return JSON matching this schema precisely:
{
  "appName": "The optimized, catchy title for the app (max 30 chars)",
  "shortDescription": "High-impact short tagline or subtitle (max 80 chars)",
  "fullDescription": "Persuasive product description listing capabilities, value proposition, and user-friendly experience",
  "keywords": ["array", "of", "5-8", "highly", "relevant", "search", "keywords"],
  "category": "E-commerce or Shopping category suggestion",
  "marketingCampaignName": "Suggested name of the initial launch campaign overseen by AI",
  "features": ["3 to 5 key visual app sections to generate in the mobile mockup"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            appName: { type: Type.STRING },
            shortDescription: { type: Type.STRING },
            fullDescription: { type: Type.STRING },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            category: { type: Type.STRING },
            marketingCampaignName: { type: Type.STRING },
            features: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["appName", "shortDescription", "fullDescription", "keywords", "category", "marketingCampaignName", "features"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text?.trim() || "{}");
    return res.json(parsedResponse);
  } catch (error: any) {
    console.error("Error generating app listing in backend:", error);
    return res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Endpoint: Autonomous Manager Actions Generator
app.post("/api/gemini/generate-operations", async (req, res) => {
  try {
    const { strategy, metrics, activeProducts } = req.body;

    const prompt = `You are an autonomous AI e-commerce operator. Evaluate the current metrics and product list, then simulate/generate 3 highly strategic auto-actions or campaign tweaks with real-time feedback.
Strategy Mode: ${strategy?.mode || "Balanced"}
Current E-commerce Metrics: Total Profit Margin: ${metrics?.profitMargin || 42}%, Conversion Rate: ${metrics?.conversionRate || 3.2}%
Recent Products: ${JSON.stringify(activeProducts || [])}

Generate exactly 3 actionable operational moves. Return JSON matching this schema:
{
  "operations": [
    {
      "platform": "Shopify" | "Amazon" | "App Store" | "Google Play",
      "action": "A concise title of the action done e.g. 'Dynamic Discount Matching' or 'ASO Keyword Tuning'",
      "status": "success" | "warning" | "optimization" | "info",
      "revenueImpact": 125.50 (estimated positive numeric impact in dollars),
      "details": "Explanation of what the AI bot did completely autonomously without humans (e.g. 'Reduced price of Leather Wallet by 8% to match competitor on Amazon and capture 12 more sales')"
    }
  ],
  "marketAnalysis": "A short, professional e-commerce insight regarding pricing or inventory layout"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            operations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  action: { type: Type.STRING },
                  status: { type: Type.STRING },
                  revenueImpact: { type: Type.NUMBER },
                  details: { type: Type.STRING }
                },
                required: ["platform", "action", "status", "revenueImpact", "details"]
              }
            },
            marketAnalysis: { type: Type.STRING }
          },
          required: ["operations", "marketAnalysis"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text?.trim() || "{}");
    return res.json(parsedResponse);
  } catch (error: any) {
    console.error("Error generating autonomy metrics:", error);
    return res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Endpoint: Get AI Pricing Suggestion for specific products
app.post("/api/gemini/suggest-pricing", async (req, res) => {
  try {
    const { productName, price, originalPrice, stock, category } = req.body;

    const prompt = `You are an AI Dynamic Pricing Optimizer. Suggest an adjusted optimal pricing model for:
Product Name: ${productName}
Current Price: $${price}
Original Price: $${originalPrice}
Inventory/Stock remaining: ${stock} items
Category: ${category}

Return JSON with adjusted price and clear autonomous reasoning (e.g. high consumer interest, low remaining stock triggering scarcity price hike, etc):
{
  "suggestedPrice": 49.99 (number),
  "discountPercentage": 10 (number),
  "rationale": "Why this specific price was adjusted"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedPrice: { type: Type.NUMBER },
            discountPercentage: { type: Type.NUMBER },
            rationale: { type: Type.STRING }
          },
          required: ["suggestedPrice", "discountPercentage", "rationale"]
        }
      }
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("Error dynamic pricing:", error);
    return res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Endpoint: AI-assisted Customer Care (respond to simulated App/Store comments and store reviews)
app.post("/api/gemini/reply-review", async (req, res) => {
  try {
    const { name, review, rating, replyPolicy } = req.body;

    const prompt = `You are an AI customer support bot managing a multi-channel store. Write a professional, polite, and brand-building answer to this customer review:
Customer Name: ${name || "Anonymous"}
Rating: ${rating || 4} Stars
Review content: "${review || "No product text provided"}"
Replying Policy requirement: ${replyPolicy || "Empathetic, and offer a discount coupon if they express frustration"}

Return a JSON with this structure:
{
  "replyText": "The actual draft response",
  "sentiment": "positive" | "negative" | "neutral"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyText: { type: Type.STRING },
            sentiment: { type: Type.STRING }
          },
          required: ["replyText", "sentiment"]
        }
      }
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("Error replying to review:", error);
    return res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Integrate Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AutoCommerce platform running on http://localhost:${PORT}`);
  });
}

startServer();
