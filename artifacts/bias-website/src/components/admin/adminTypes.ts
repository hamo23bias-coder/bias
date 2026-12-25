export type OverviewRangeKey = 'today' | '7d' | '30d' | '90d' | 'custom';

export interface OverviewQueryState {
  range: OverviewRangeKey;
  from: string;
  to: string;
}

export interface SystemSnapshot {
  apiStatus: 'ok';
  db: {
    ok: boolean;
    mode: 'postgres' | 'mock';
    latencyMs: number;
    error?: string;
  };
  runtime: {
    nodeEnv: string;
    region: string | null;
    deploymentId: string | null;
    gitCommitSha: string | null;
    gitBranch: string | null;
    isVercel: boolean;
    uptimeSec: number;
  };
  integrations: {
    geminiConfigured: boolean;
    openaiConfigured: boolean;
    emailConfigured: boolean;
    cronConfigured: boolean;
  };
  checkedAt: string;
}

export interface AdminOverviewData {
  range: {
    key: OverviewRangeKey;
    start: string;
    end: string;
    prevStart: string;
    prevEnd: string;
    granularity: 'hour' | 'day';
    daysCount: number;
    truncated: boolean;
  };
  trackingMethodology: {
    uniqueMetric: string;
    supportsReturningVisitors: boolean;
    note: string;
  };
  kpis: {
    totalViews: number;
    prevTotalViews: number;
    viewsDeltaPct: number | null;
    uniqueSessions: number;
    prevUniqueSessions: number;
    sessionsDeltaPct: number | null;
    uniquePaths: number;
    leadsInRange: number;
    prevLeadsInRange: number;
    leadsDeltaPct: number | null;
    conversionRate: number;
  };
  divisionViews: {
    marketing: number;
    ai: number;
    tech: number;
    core: number;
  };
  timeSeries: Array<{
    date: string;
    label: string;
    views: number;
    sessions: number;
    leads: number;
  }>;
  topPages: Array<{
    path: string;
    count: number;
    sharePct: number;
    division: 'marketing' | 'ai' | 'tech' | 'core';
  }>;
  pathViewMap: Array<{ path: string; count: number }>;
  trafficSources: Array<{
    source: string;
    count: number;
    sharePct: number;
  }>;
  devices: Array<{
    device: string;
    count: number;
    sharePct: number;
  }>;
  serviceInterest: Array<{ name: string; count: number }>;
  leads: {
    inRange: {
      total: number;
      new: number;
      contacted: number;
      closed: number;
      byDivision: {
        tech: number;
        marketing: number;
        ai: number;
        aiAssistant: number;
      };
    };
    allTime: {
      total: number;
      new: number;
      contacted: number;
      closed: number;
    };
    recent: Array<{
      id: number;
      name: string;
      projectType: string;
      industry: string;
      budget: string | null;
      status: 'new' | 'contacted' | 'closed' | string;
      createdAt: string;
    }>;
  };
  content: {
    portfolio: {
      total: number;
      featured: number;
      byCategory: Array<{ category: string; count: number }>;
    };
    blog: {
      total: number;
      published: number;
      drafts: number;
    };
    apiKeys: {
      total: number;
      active: number;
      totalUsage: number;
      totalLimit: number;
    };
    admins: {
      total: number;
      active: number;
    };
  };
  activity: Array<{
    id: string;
    type: 'lead' | 'blog' | 'portfolio' | 'api_key' | 'admin';
    action: string;
    title: string;
    meta?: string;
    timestamp: string;
    href: string;
  }>;
  system: SystemSnapshot;
}

export interface AdminUserRecord {
  id: number;
  email: string;
  name: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export function buildOverviewQueryString(q: OverviewQueryState): string {
  const params = new URLSearchParams({ range: q.range });
  if (q.range === 'custom' && q.from && q.to) {
    params.set('from', q.from);
    params.set('to', q.to);
  }
  return params.toString();
}

export function defaultDateInputs(): { from: string; to: string } {
  const now = new Date();
  const to = now.toISOString().slice(0, 10);
  const fromDate = new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000);
  const from = fromDate.toISOString().slice(0, 10);
  return { from, to };
}

export function formatRelativeTime(iso: string, lang: 'ar' | 'en'): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  const diffSec = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return lang === 'ar' ? 'الآن' : 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return lang === 'ar' ? `منذ ${diffMin} د` : `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return lang === 'ar' ? `منذ ${diffHr} س` : `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return lang === 'ar' ? `منذ ${diffDay} ي` : `${diffDay}d ago`;
  return date.toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US');
}

export function formatCompactNumber(n: number): string {
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('en-US');
}

export function csvEscape(value: string | number | null | undefined): string {
  const str = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export const STATIC_MEDIA_ASSETS: Array<{
  path: string;
  label: string;
  group: 'brand' | 'tech' | 'marketing';
  note: string;
}> = [
  { path: '/brand/wbias-lockup.webp', label: 'WBIAS Official Lockup', group: 'brand', note: 'Full Logo (WebP)' },
  { path: '/brand/wbias-mark.webp', label: 'WB Monogram Mark', group: 'brand', note: 'Header & App Mark' },
  { path: '/brand/wbias-lockup.png', label: 'WBIAS Lockup Master', group: 'brand', note: '1024px Lossless PNG' },
  { path: '/brand/wbias-mark.png', label: 'WB Monogram Master', group: 'brand', note: '512px Lossless PNG' },
  { path: '/og-image.jpg', label: 'OpenGraph Cover', group: 'brand', note: 'Social Share' },
  { path: '/hero-platform.webp', label: 'Hero 3D Platform', group: 'tech', note: 'Home Hero' },
  { path: '/dashboard.webp', label: 'Analytics Preview', group: 'tech', note: 'Home Showcase' },
  { path: '/marketing/hero-studio.webp', label: 'Marketing Studio', group: 'marketing', note: 'Bias Marketing' },
  { path: '/marketing/social-studio.webp', label: 'Social Studio', group: 'marketing', note: 'Social Media' },
  { path: '/marketing/paid-ads.webp', label: 'Paid Ads Console', group: 'marketing', note: 'Paid Ads' },
  { path: '/marketing/seo-growth.webp', label: 'SEO Growth', group: 'marketing', note: 'SEO' },
  { path: '/marketing/brand-identity.webp', label: 'Brand Identity', group: 'marketing', note: 'Branding' },
  { path: '/marketing/video-podcast.webp', label: 'Video & Podcast', group: 'marketing', note: 'Media Production' },
  { path: '/marketing/ugc-studio.webp', label: 'UGC Studio', group: 'marketing', note: 'Influencer / UGC' },
  { path: '/marketing/ai-growth-lab.webp', label: 'AI Growth Lab', group: 'marketing', note: 'AI Marketing' },
];
