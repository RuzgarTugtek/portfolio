export type Lang = 'tr' | 'en';
export type RouteView = 'home' | 'demo-restaurant' | 'demo-automation' | 'demo-video' | 'demo-appointments' | 'demo-shop' | 'demo-company';

export interface BilingualText {
  tr: string;
  en: string;
}

export interface DemoSpec {
  id: 'restaurant' | 'automation' | 'video';
  route: Exclude<RouteView, 'home'>;
  hashPath: string;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  problem: BilingualText;
  sectors: BilingualText[];
  customization: BilingualText;
  tech: string[];
}

export interface MenuDish {
  id: string;
  category: 'starters' | 'mains' | 'desserts';
  dietary: ('gf' | 'veg' | 'signature')[];
  price: number;
  prepTime: string;
  image: string;
  name: BilingualText;
  shortDesc: BilingualText;
  ingredients: BilingualText;
  pairing: BilingualText;
  allergens: BilingualText;
}

export interface DemoReservation {
  id: string;
  name: string;
  guests: number;
  date: string;
  time: string;
  seating: 'dining' | 'terrace' | 'private';
  note: string;
  createdAt: string;
}

export interface AutomationTask {
  id: string;
  name: string;
  type: 'csv-dedupe' | 'domain-extract' | 'rule-filter' | 'shopify-webhook';
  schedule: string;
  status: 'active' | 'paused';
  lastRun: string;
  processedCount: number;
}

export interface ExecutionLog {
  id: string;
  timestamp: string;
  taskName: string;
  status: 'SUCCESS' | 'WARNING' | 'ERROR';
  durationMs: number;
  summary: string;
}

export interface VideoScene {
  id: string;
  title: string;
  subtitle: string;
  metricBadge: string;
  durationSec: number;
  bgColor: string;
  accentColor: string;
  animation: 'zoom-in' | 'slide-up' | 'pulse' | 'pan-left';
  imageDataUrl?: string;
}

export interface VideoProject {
  id: string;
  name: string;
  ratio: '9:16' | '16:9' | '1:1';
  scenes: VideoScene[];
}
