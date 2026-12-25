import { useCallback, useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  Activity,
  Database,
  ExternalLink,
  GitBranch,
  Globe,
  RefreshCw,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { formatRelativeTime, type AdminOverviewData } from '@/components/admin/adminTypes';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

export default function AdminSystem() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const res = await api.get<AdminOverviewData>('/admin/overview?range=30d');
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'تعذّر فحص حالة النظام' : 'Failed to load system status');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAr]);

  useEffect(() => {
    void load(false);
  }, [load]);

  const sys = data?.system;

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'السجل وSEO وحالة النظام' : 'Activity Logs, SEO & System Health'}
        subtitle={
          isAr
            ? 'فحص مباشر للاتصال بقاعدة البيانات والتكاملات وأحدث العمليات الحقيقية وملفات SEO.'
            : 'Live DB ping, integration flags, timestamped DB activity, and static SEO assets.'
        }
        action={
          <button type="button" className="bx-btn-secondary" onClick={() => void load(true)} disabled={refreshing}>
            <RefreshCw size={14} className={refreshing ? 'bx-spin' : ''} />
            <span>{isAr ? 'إعادة الفحص' : 'Re-check'}</span>
          </button>
        }
      />

      {error && <div className="bx-notice-bar is-error">{error}</div>}

      {loading ? (
        <div className="bx-panel"><div className="bx-skeleton-chart" /></div>
      ) : (
        <div className="bx-stack">
          {/* Health Grid */}
          <div className="bx-kpi-grid bx-kpi-4">
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs"><Server size={13} style={{ display: 'inline', marginInlineEnd: 4 }} /> API Server</span>
              <div className="bx-kpi-val" style={{ color: '#34D399' }}>OK</div>
              <span className="bx-muted-xs" dir="ltr">Uptime: {sys?.runtime.uptimeSec ?? 0}s</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs"><Database size={13} style={{ display: 'inline', marginInlineEnd: 4 }} /> Database ({sys?.db.mode})</span>
              <div className="bx-kpi-val" style={{ color: sys?.db.ok ? '#34D399' : '#F87171' }}>
                {sys?.db.ok ? 'OK' : 'ERR'}
              </div>
              <span className="bx-muted-xs" dir="ltr">Latency: {sys?.db.latencyMs ?? 0}ms</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs"><GitBranch size={13} style={{ display: 'inline', marginInlineEnd: 4 }} /> Deployment</span>
              <div className="bx-kpi-val" style={{ fontSize: '1.15rem' }} dir="ltr">
                {sys?.runtime.gitCommitSha ? sys.runtime.gitCommitSha.slice(0, 7) : 'Local'}
              </div>
              <span className="bx-muted-xs" dir="ltr">
                {sys?.runtime.gitBranch ?? sys?.runtime.nodeEnv}
                {sys?.runtime.region ? ` · ${sys.runtime.region}` : ''}
              </span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs"><ShieldCheck size={13} style={{ display: 'inline', marginInlineEnd: 4 }} /> Admin Accounts</span>
              <div className="bx-kpi-val" dir="ltr">{data?.content.admins.active ?? 0}</div>
              <span className="bx-muted-xs" dir="ltr">Total: {data?.content.admins.total ?? 0}</span>
            </div>
          </div>

          <div className="bx-grid-half">
            {/* Integrations */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'حالة التكاملات (بدون كشف مفاتيح)' : 'Integrations Status (Boolean Only)'}</h2>
                </div>
              </div>
              <div className="bx-health-list">
                <div className="bx-health-row">
                  <span>Gemini API Key</span>
                  <span className={`bx-badge ${sys?.integrations.geminiConfigured ? 'is-emerald' : 'is-amber'}`}>
                    {sys?.integrations.geminiConfigured ? 'CONFIGURED' : 'MISSING'}
                  </span>
                </div>
                <div className="bx-health-row">
                  <span>OpenAI API Key (AI Studio Chat)</span>
                  <span className={`bx-badge ${sys?.integrations.openaiConfigured ? 'is-emerald' : 'is-amber'}`}>
                    {sys?.integrations.openaiConfigured ? 'CONFIGURED' : 'DEMO MODE'}
                  </span>
                </div>
                <div className="bx-health-row">
                  <span>Email / SMTP / Resend</span>
                  <span className={`bx-badge ${sys?.integrations.emailConfigured ? 'is-emerald' : 'is-amber'}`}>
                    {sys?.integrations.emailConfigured ? 'CONFIGURED' : 'MISSING'}
                  </span>
                </div>
                <div className="bx-health-row">
                  <span>Cron Follow-Up Secret</span>
                  <span className={`bx-badge ${sys?.integrations.cronConfigured ? 'is-emerald' : 'is-amber'}`}>
                    {sys?.integrations.cronConfigured ? 'CONFIGURED' : 'NOT SET'}
                  </span>
                </div>
              </div>
            </div>

            {/* SEO Files */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Globe size={15} className="bx-text-cyan" />
                  <h2>{isAr ? 'ملفات وإعدادات SEO' : 'SEO Files & Quick Audit'}</h2>
                </div>
              </div>
              <div className="bx-health-list">
                <div className="bx-health-row">
                  <code className="bx-path-code" dir="ltr">/sitemap.xml</code>
                  <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="bx-link-sm">
                    {isAr ? 'فتح' : 'Open'} <ExternalLink size={12} />
                  </a>
                </div>
                <div className="bx-health-row">
                  <code className="bx-path-code" dir="ltr">/robots.txt</code>
                  <a href="/robots.txt" target="_blank" rel="noreferrer" className="bx-link-sm">
                    {isAr ? 'فتح' : 'Open'} <ExternalLink size={12} />
                  </a>
                </div>
                <div className="bx-health-row">
                  <code className="bx-path-code" dir="ltr">/og-image.jpg</code>
                  <a href="/og-image.jpg" target="_blank" rel="noreferrer" className="bx-link-sm">
                    {isAr ? 'معاينة' : 'Preview'} <ExternalLink size={12} />
                  </a>
                </div>
                <div className="bx-health-row">
                  <span>{isAr ? 'تبديل lang/dir ديناميكياً (AR/EN)' : 'Dynamic lang/dir & meta sync'}</span>
                  <span className="bx-badge is-emerald">ACTIVE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bx-panel bx-panel-flush">
            <div className="bx-panel-head bx-panel-pad">
              <div className="bx-panel-title">
                <Activity size={15} className="bx-text-cyan" />
                <h2>{isAr ? 'سجل الأنشطة المستمد من قاعدة البيانات' : 'Timestamped Activity Feed (From DB)'}</h2>
              </div>
            </div>
            {(data?.activity.length ?? 0) === 0 ? (
              <div className="bx-empty-box"><p>{isAr ? 'لا توجد أنشطة مسجلة.' : 'No activity found.'}</p></div>
            ) : (
              <div className="bx-table-scroll">
                <table className="bx-table">
                  <thead>
                    <tr>
                      <th>{isAr ? 'النوع' : 'Type'}</th>
                      <th>{isAr ? 'الحدث' : 'Action'}</th>
                      <th>{isAr ? 'العنصر' : 'Item'}</th>
                      <th>{isAr ? 'الوقت' : 'Time'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.activity.map((ev) => (
                      <tr key={ev.id}>
                        <td><span className={`bx-div-pill is-${ev.type === 'lead' ? 'marketing' : ev.type === 'api_key' ? 'ai' : 'tech'}`}>{ev.type}</span></td>
                        <td><code className="bx-path-code" dir="ltr">{ev.action}</code></td>
                        <td>
                          <Link href={ev.href} className="bx-link-sm">
                            <strong>{ev.title}</strong>
                          </Link>
                          {ev.meta && <span className="bx-muted-xs" style={{ marginInlineStart: 8 }}>{ev.meta}</span>}
                        </td>
                        <td className="bx-muted-xs">{formatRelativeTime(ev.timestamp, lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
