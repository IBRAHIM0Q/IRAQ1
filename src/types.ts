export interface ActivityLog {
  id: string;
  timestamp: string;
  platform: 'Shopify' | 'Amazon' | 'App Store' | 'Google Play' | 'System';
  action: string;
  status: 'success' | 'warning' | 'info' | 'optimization';
  revenueImpact?: number;
  details: string;
}

export interface StoreMetadata {
  appName: string;
  shortDescription: string;
  fullDescription: string;
  keywords: string[];
  category: string;
  primaryColor: string;
  accentColor: string;
  features: string[];
}

export interface DeploymentStatus {
  ios: {
    status: 'idle' | 'building' | 'reviewing' | 'published';
    version: string;
    lastUpdated: string;
    errors?: string[];
  };
  android: {
    status: 'idle' | 'building' | 'reviewing' | 'published';
    version: string;
    lastUpdated: string;
    errors?: string[];
  };
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  stock: number;
  sales: number;
  image: string;
  category: string;
}

export interface EcomMetrics {
  totalRevenue: number;
  totalProfit: number;
  conversionRate: number;
  activeOrders: number;
  profitMargin: number;
  monthlyGrowth: number;
}

export interface StrategySettings {
  mode: 'maximize_revenue' | 'maximize_profit' | 'balanced' | 'aggressive_clearance';
  targetMargin: number;
  minStockThreshold: number;
  autoPricing: boolean;
  autoAds: boolean;
  autoReplies: boolean;
  competitorTracking: boolean;
}
