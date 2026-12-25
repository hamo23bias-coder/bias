import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Ban,
  Check,
  Copy,
  KeyRound,
  Plus,
  RefreshCw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

interface ApiKeyRecord {
  id: number;
  clientName: string;
  keyPrefix: string;
  usageCount: number;
  usageLimit: number;
  active: boolean;
  notes?: string | null;
  createdAt: string;
  lastUsedAt?: string | null;
}

interface CreatedKeyResponse {
  id: number;
  clientName: string;
  keyPrefix: string;
  key: string;
  usageLimit: number;
}

interface AiHealthResponse {
  configured: boolean;
  keyStatus?: string;
  model: string;
  modelVerified: boolean;
  displayName?: string;
  errorCode?: string;
  upstreamReason?: string;
  dailyQuota?: {
    public?: { used: number; limit: number; remaining: number };
    admin?: { used: number; limit: number; remaining: number };
  };
  cooldown?: { active: boolean; retryAfterSec?: number };
}

export default function AdminAiKeys() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [health, setHealth] = useState<AiHealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [healthLoading, setHealthLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [clientName, setClientName] = useState('');
  const [usageLimit, setUsageLimit] = useState('1000');
  const [notes, setNotes] = useState('');
  const [creating, setCreating] = useState(false);
  const [createdKey, setCreatedKey] = useState<CreatedKeyResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const loadKeys = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list = await api.get<ApiKeyRecord[]>('/admin/api-keys');
      setKeys(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'تعذّر تحميل المفاتيح' : 'Failed to load API keys');
    } finally {
      setLoading(false);
    }
  }, [isAr]);

  const checkAiHealth = useCallback(async () => {
    setHealthLoading(true);
    try {
      const res = await api.get<AiHealthResponse>('/admin/ai/health');
      setHealth(res);
    } catch {
      setHealth(null);
    } finally {
      setHealthLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadKeys();
    void checkAiHealth();
  }, [loadKeys, checkAiHealth]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError('');
    try {
      const res = await api.post<CreatedKeyResponse>('/admin/api-keys', {
        clientName: clientName.trim(),
        usageLimit: Number(usageLimit) || 1000,
        notes: notes.trim() || null,
      });
      setCreatedKey(res);
      setClientName('');
      setUsageLimit('1000');
      setNotes('');
      setShowCreate(false);
      await loadKeys();
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'فشل إنشاء المفتاح' : 'Failed to create API key');
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (id: number, name: string) => {
    if (!window.confirm(isAr ? `تعطيل مفتاح العميل "${name}"؟` : `Revoke API key for "${name}"?`)) return;
    try {
      await api.delete(`/admin/api-keys/${id}`);
      setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, active: false } : k)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Revoke failed');
    }
  };

  const copySecret = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const activeCount = keys.filter((k) => k.active).length;

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'مفاتيح AI Studio وتشخيص Gemini' : 'AI Studio Keys & Gemini Health'}
        subtitle={
          isAr
            ? `${activeCount} مفتاح نشط من أصل ${keys.length} — مرتبط مباشرة بـ /api/admin/api-keys.`
            : `${activeCount} active of ${keys.length} keys — wired directly to /api/admin/api-keys.`
        }
        action={
          <div className="bx-row-actions">
            <button type="button" className="bx-btn-secondary" onClick={() => void checkAiHealth()} disabled={healthLoading}>
              <RefreshCw size={14} className={healthLoading ? 'bx-spin' : ''} />
              <span>{isAr ? 'فحص Gemini' : 'Check Gemini'}</span>
            </button>
            <button type="button" className="bx-btn-primary" onClick={() => setShowCreate(true)}>
              <Plus size={15} />
              <span>{isAr ? 'إصدار مفتاح جديد' : 'Issue New Key'}</span>
            </button>
          </div>
        }
      />

      {/* Gemini Health Strip */}
      {health && (
        <div className="bx-kpi-grid bx-kpi-4" style={{ marginBottom: '1.25rem' }}>
          <div className="bx-kpi-card is-static">
            <span className="bx-muted-xs">{isAr ? 'حالة Gemini API' : 'Gemini Status'}</span>
            <div className="bx-cell-flex" style={{ marginTop: '0.35rem' }}>
              <Activity size={16} className={health.modelVerified ? 'bx-text-emerald' : 'bx-text-cyan'} />
              <strong style={{ color: '#F1F5F9' }}>
                {health.modelVerified
                  ? isAr ? 'متحقق ومتاح' : 'Verified'
                  : health.configured
                    ? isAr ? 'مكوّن (تعذّر التحقق)' : 'Configured (Unverified)'
                    : isAr ? 'غير مضبوط' : 'Not Configured'}
              </strong>
            </div>
            <span className="bx-muted-xs" dir="ltr">{health.model}</span>
          </div>
          <div className="bx-kpi-card is-static">
            <span className="bx-muted-xs">{isAr ? 'حصة المساعد العام (اليوم)' : 'Public AI Quota (Today)'}</span>
            <div className="bx-kpi-val" dir="ltr">
              {health.dailyQuota?.public ? `${health.dailyQuota.public.used}/${health.dailyQuota.public.limit}` : '—'}
            </div>
          </div>
          <div className="bx-kpi-card is-static">
            <span className="bx-muted-xs">{isAr ? 'حصة الإدارة (اليوم)' : 'Admin BI Quota (Today)'}</span>
            <div className="bx-kpi-val" dir="ltr">
              {health.dailyQuota?.admin ? `${health.dailyQuota.admin.used}/${health.dailyQuota.admin.limit}` : '—'}
            </div>
          </div>
          <div className="bx-kpi-card is-static">
            <span className="bx-muted-xs">{isAr ? 'حالة التبريد (Cooldown)' : 'Quota Cooldown'}</span>
            <div className="bx-cell-flex" style={{ marginTop: '0.35rem' }}>
              <span className={`bx-badge ${health.cooldown?.active ? 'is-amber' : 'is-emerald'}`}>
                {health.cooldown?.active ? `WAIT ${health.cooldown.retryAfterSec ?? 0}s` : 'READY'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* One-time Secret Key Banner */}
      {createdKey && (
        <div className="bx-panel bx-secret-box" style={{ marginBottom: '1.25rem' }}>
          <div className="bx-panel-head">
            <div className="bx-panel-title">
              <ShieldAlert size={16} className="bx-text-amber" />
              <h2>{isAr ? 'احفظ المفتاح الآن — لن يظهر مرة أخرى' : 'Save This Key Now — Shown Once Only'}</h2>
            </div>
            <button type="button" className="bx-icon-btn" onClick={() => setCreatedKey(null)}><X size={16} /></button>
          </div>
          <div className="bx-secret-row" dir="ltr">
            <code>{createdKey.key}</code>
            <button type="button" className="bx-btn-primary bx-btn-sm" onClick={() => void copySecret(createdKey.key)}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="bx-muted-xs" style={{ marginTop: '0.5rem' }}>
            {isAr ? `العميل: ${createdKey.clientName} · الحد: ${createdKey.usageLimit}` : `Client: ${createdKey.clientName} · Limit: ${createdKey.usageLimit}`}
          </p>
        </div>
      )}

      {error && <div className="bx-notice-bar is-error">{error}</div>}

      {/* Create Key Modal */}
      {showCreate && (
        <div className="bx-modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowCreate(false)}>
          <div className="bx-modal" role="dialog" aria-modal="true">
            <div className="bx-modal-head">
              <h2>{isAr ? 'إصدار مفتاح API جديد' : 'Issue New API Key'}</h2>
              <button type="button" className="bx-icon-btn" onClick={() => setShowCreate(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate} className="bx-form">
              <label className="bx-field">
                <span>{isAr ? 'اسم العميل / المشروع *' : 'Client / Project Name *'}</span>
                <input className="bx-input" value={clientName} onChange={(e) => setClientName(e.target.value)} required />
              </label>
              <label className="bx-field">
                <span>{isAr ? 'الحد الأقصى للاستخدام' : 'Usage Limit'}</span>
                <input className="bx-input" type="number" min={1} max={1000000} value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} dir="ltr" />
              </label>
              <label className="bx-field">
                <span>{isAr ? 'ملاحظات (اختياري)' : 'Notes (optional)'}</span>
                <textarea className="bx-textarea" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </label>
              <div className="bx-modal-foot">
                <button type="button" className="bx-btn-secondary" onClick={() => setShowCreate(false)}>{isAr ? 'إلغاء' : 'Cancel'}</button>
                <button type="submit" className="bx-btn-primary" disabled={creating}>
                  {creating ? (isAr ? 'جارٍ الإصدار...' : 'Creating...') : (isAr ? 'إصدار المفتاح' : 'Issue Key')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Keys Table */}
      {loading ? (
        <div className="bx-panel"><div className="bx-skeleton-chart" /></div>
      ) : keys.length === 0 ? (
        <div className="bx-panel bx-empty-box">
          <KeyRound size={26} />
          <p>{isAr ? 'لا توجد مفاتيح API صادرة بعد.' : 'No API keys issued yet.'}</p>
        </div>
      ) : (
        <div className="bx-panel bx-panel-flush">
          <div className="bx-table-scroll">
            <table className="bx-table">
              <thead>
                <tr>
                  <th>{isAr ? 'العميل' : 'Client'}</th>
                  <th>Prefix</th>
                  <th>{isAr ? 'الاستهلاك' : 'Usage'}</th>
                  <th>{isAr ? 'الحالة' : 'Status'}</th>
                  <th>{isAr ? 'آخر استخدام' : 'Last Used'}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {keys.map((k) => {
                  const pct = k.usageLimit > 0 ? Math.min(100, Math.round((k.usageCount / k.usageLimit) * 100)) : 0;
                  return (
                    <tr key={k.id}>
                      <td>
                        <strong className="bx-cell-strong">{k.clientName}</strong>
                        {k.notes && <div className="bx-muted-xs">{k.notes}</div>}
                      </td>
                      <td><code className="bx-path-code" dir="ltr">{k.keyPrefix}…</code></td>
                      <td>
                        <div className="bx-bar-cell" dir="ltr">
                          <div className="bx-bar-track"><span style={{ width: `${pct}%` }} /></div>
                          <span>{k.usageCount}/{k.usageLimit}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`bx-badge ${k.active ? 'is-emerald' : 'is-red'}`}>
                          {k.active ? (isAr ? 'نشط' : 'Active') : (isAr ? 'ملغى' : 'Revoked')}
                        </span>
                      </td>
                      <td className="bx-muted-xs" dir="ltr">
                        {k.lastUsedAt ? new Date(k.lastUsedAt).toLocaleDateString(isAr ? 'ar-SA' : 'en-US') : '—'}
                      </td>
                      <td>
                        {k.active && (
                          <button
                            type="button"
                            className="bx-btn-danger bx-btn-sm"
                            onClick={() => void handleRevoke(k.id, k.clientName)}
                          >
                            <Ban size={13} />
                            <span>{isAr ? 'تعطيل' : 'Revoke'}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
