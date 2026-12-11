import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { trackPageView } from '@workspace/api-client-react';

const SESSION_STORAGE_KEY = 'bias_analytics_session_id';
const STRICT_MODE_DEDUPE_MS = 1500;

let fallbackSessionId: string | null = null;
let lastSentEntry: { path: string; at: number } | null = null;

function generateOpaqueSessionId(): string {
  if (typeof crypto !== 'undefined') {
    if (typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    if (typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    }
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export function getOrCreateAnalyticsSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY)?.trim();
    if (existing && existing.length <= 128) {
      return existing;
    }
    const created = generateOpaqueSessionId().slice(0, 128);
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    if (!fallbackSessionId) {
      fallbackSessionId = generateOpaqueSessionId().slice(0, 128);
    }
    return fallbackSessionId;
  }
}

export function normalizeTrackedPath(rawLocation: string): string {
  const pathOnly = (rawLocation || '/').split(/[?#]/)[0]?.trim() || '/';
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const collapsed = withLeadingSlash.replace(/\/{2,}/g, '/');
  const normalized = collapsed.length > 1 ? collapsed.replace(/\/+$/, '') : collapsed;
  return normalized.slice(0, 500) || '/';
}

export function isExcludedAnalyticsPath(path: string): boolean {
  const lower = path.toLowerCase();
  return (
    lower === '/admin' ||
    lower.startsWith('/admin/') ||
    lower === '/login' ||
    lower.startsWith('/login/')
  );
}

export function PageViewTracker() {
  const [location] = useLocation();
  const lastTrackedPathRef = useRef<string | null>(null);
  const hasTrackedInitialRef = useRef(false);

  useEffect(() => {
    const normalizedPath = normalizeTrackedPath(location);

    if (isExcludedAnalyticsPath(normalizedPath)) {
      lastTrackedPathRef.current = normalizedPath;
      return;
    }

    if (lastTrackedPathRef.current === normalizedPath) {
      return;
    }

    const now = Date.now();
    if (
      lastSentEntry &&
      lastSentEntry.path === normalizedPath &&
      now - lastSentEntry.at < STRICT_MODE_DEDUPE_MS
    ) {
      lastTrackedPathRef.current = normalizedPath;
      return;
    }

    lastTrackedPathRef.current = normalizedPath;
    lastSentEntry = { path: normalizedPath, at: now };

    const rawReferrer =
      !hasTrackedInitialRef.current && typeof document !== 'undefined'
        ? document.referrer.trim().slice(0, 2048)
        : '';
    hasTrackedInitialRef.current = true;

    const payload = {
      path: normalizedPath,
      referrer: rawReferrer ? rawReferrer : null,
      sessionId: getOrCreateAnalyticsSessionId(),
    };

    void trackPageView(payload, { keepalive: true }).catch(() => {
      // Never block or break UI rendering if analytics tracking fails
    });
  }, [location]);

  return null;
}
