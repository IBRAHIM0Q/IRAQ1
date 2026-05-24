import { Product, ActivityLog, EcomMetrics, StrategySettings } from "./types";

export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "AeroGrip Wireless Gaming Controller",
    description: "Premium ergonomic mobile & PC wireless gamepad with adjustable haptic triggers and 20h battery life.",
    price: 69.99,
    originalPrice: 79.99,
    stock: 142,
    sales: 380,
    image: "🎮",
    category: "Electronics"
  },
  {
    id: "p2",
    name: "UltraLight 4K Travel Projector",
    description: "Portable smart projector with Android builtin, auto keystone correction, and deep stereo sound.",
    price: 249.00,
    originalPrice: 299.00,
    stock: 28,
    sales: 110,
    image: "📽️",
    category: "Electronics"
  },
  {
    id: "p3",
    name: "Nordic Eco-Leather Minimalist Wallet",
    description: "Double fold sleek wallet with RFID blocking layer and premium raw vegan cactus hide structure.",
    price: 34.50,
    originalPrice: 34.50,
    stock: 310,
    sales: 520,
    image: "💼",
    category: "Fashion Accessories"
  },
  {
    id: "p4",
    name: "LumbarGuard Ergonomic Desk Companion",
    description: "Aesthetic memoryfoam support cushion designed by Swiss orthopedics to maximize lower back comfort.",
    price: 49.00,
    originalPrice: 59.00,
    stock: 15,
    sales: 240,
    image: "🛋️",
    category: "Office & Stationery"
  },
  {
    id: "p5",
    name: "PureHydrate Smart Thermal Bottle",
    description: "Vacuum insulated water bottle with built-in UV-C self purification filter cap and temperature sensor.",
    price: 55.00,
    originalPrice: 65.00,
    stock: 84,
    sales: 195,
    image: "🧪",
    category: "Fitness & Outdoor"
  }
];

export const initialLogs: ActivityLog[] = [
  {
    id: "log-1",
    timestamp: "10 mins ago",
    platform: "Amazon",
    action: "Dynamic Pricing Adjust",
    status: "success",
    revenueImpact: 45.90,
    details: "Detected high interest spike for AeroGrip Controller. Autonomously adjusted listing price from $69.99 to $73.50. Conversion remained constant, increasing daily margin projection."
  },
  {
    id: "log-2",
    timestamp: "45 mins ago",
    platform: "Shopify",
    action: "Cart Abandonment Campaign",
    status: "optimization",
    revenueImpact: 110.00,
    details: "AI bot executed high-conversion automated coupon email (8% off checkout) to 15 abandoned carts. 2 clients checked out within 20 mins."
  },
  {
    id: "log-3",
    timestamp: "2 hours ago",
    platform: "Google Play",
    action: "ASO Keyword Re-tuning",
    status: "success",
    revenueImpact: 19.50,
    details: "Automated Search Optimization update went live. Changed description to match trending 'ultra light gaming controller console' queries. Search impressions grew 15%."
  },
  {
    id: "log-4",
    timestamp: "4 hours ago",
    platform: "System",
    action: "Stock Replenishment Warning",
    status: "warning",
    revenueImpact: 0,
    details: "LumbarGuard Ergonomic Cushion is down to 15 items in warehouse. Autonomous agent submitted a raw draft PO quote request to supplier for validation."
  },
  {
    id: "log-5",
    timestamp: "5 hours ago",
    platform: "App Store",
    action: "Automated Resubmission Preparation",
    status: "info",
    revenueImpact: 0,
    details: "Compiled production build version 1.1.2. Self-checked for Apple Store human reviewer layout consistency metrics before pushing."
  }
];

export const initialMetrics: EcomMetrics = {
  totalRevenue: 54930.00,
  totalProfit: 23070.00,
  conversionRate: 3.48,
  activeOrders: 42,
  profitMargin: 42.0,
  monthlyGrowth: 18.4
};

export interface CustomerReview {
  id: string;
  source: 'Shopify' | 'App Store' | 'Google Play';
  reviewer: string;
  rating: number;
  date: string;
  comment: string;
  replyText?: string;
  status: 'pending' | 'replied';
}

export const initialReviews: CustomerReview[] = [
  {
    id: "rev-1",
    source: "Shopify",
    reviewer: "Marcus Vance",
    rating: 5,
    date: "1 hour ago",
    comment: "This projector is surprisingly bright even in daylight. Best home improvement I've bought all year! Seamless delivery too.",
    status: "pending"
  },
  {
    id: "rev-2",
    source: "App Store",
    reviewer: "Jessica K.",
    rating: 2,
    date: "A day ago",
    comment: "The new app update is really clean but I can't find how to easily select previous orders. Please fix the layout configuration interface.",
    status: "pending"
  },
  {
    id: "rev-3",
    source: "Google Play",
    reviewer: "Dave Peterson",
    rating: 5,
    date: "2 days ago",
    comment: "Autonomous tracking widget on my phone works exceptionally well. Checked on my store orders while camping. Outstanding setup.",
    status: "replied",
    replyText: "Hi Dave! We are incredibly thrilled that our autonomous store updates widget keeps you in the loop even off-the-grid. Safe camping!"
  }
];

export const activeChannels = [
  { id: "shopify", name: "Shopify Store", type: "ecom", connected: true, icon: "🛍️", stats: "Active • Synced" },
  { id: "amazon", name: "Amazon US Professional", type: "ecom", connected: true, icon: "📦", stats: "Active • Synced" },
  { id: "appstore", name: "Apple App Store Connect", type: "appstore", connected: false, icon: "🍎", stats: "Ready to Deploy" },
  { id: "playstore", name: "Google Play Console", type: "playstore", connected: false, icon: "🤖", stats: "Ready to Deploy" },
];
