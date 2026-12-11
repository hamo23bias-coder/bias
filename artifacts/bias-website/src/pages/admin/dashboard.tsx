import { useEffect, useState } from 'react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { api } from '@/lib/admin-api';

interface AnalyticsSummary {
  totalViews: number;
  uniquePaths: number;
  uniqueVisitors?: number;
  leadsCount: number;
  recentLeads: number;
  conversionRate: number;
  topPages: { path: string; count: number }[];
}

function KpiCard({ icon, value, label, trend, trendUp }: {
  icon: React.ReactNode; value: string | number; label: string; trend?: string; trendUp?: boolean;
}) {
  return (
    <div className="b-kpi-card">
      <div className="adm-kpi-top">
        <div className="b-kpi-icon">{icon}</div>
        {trend && (
          <span className={`b-kpi-trend ${trendUp ? 'up' : 'neutral'}`}>
            {trendUp ? '▲' : '→'} {trend}
          </span>
        )}
      </div>
      <div className="b-kpi-value">{value}</div>
      <div className="b-kpi-label">{label}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<AnalyticsSummary>('/admin/analytics')
      .then(setAnalytics)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <AdminPageHeader title="لوحة التحكم" subtitle="نظرة عامة على أداء الموقع" />

      {loading ? (
        <div className="adm-spinner-wrap"><div className="adm-loading-spinner" /></div>
      ) : (
        <>
          {/* KPI Grid */}
          <div className="b-kpi-bar" style={{ marginBottom: '2rem' }}>
            <KpiCard
              icon={<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
              value={analytics?.totalViews ?? 0}
              label="إجمالي مشاهدات الصفحات"
              trend="آخر 30 يوماً"
              trendUp
            />
            <KpiCard
              icon={<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>}
              value={analytics?.uniquePaths ?? 0}
              label="المسارات الفريدة"
              trend="صفحات مُزارة"
              trendUp
            />
            <KpiCard
              icon={<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.1-.45c.91.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/></svg>}
              value={analytics?.leadsCount ?? 0}
              label="إجمالي الطلبات"
              trend="كل الوقت"
            />
            <KpiCard
              icon={<svg viewBox="0 0 24 24"><path d="M3 3h18v18H3z"/><path d="M3 9h18M9 21V9"/></svg>}
              value={analytics?.recentLeads ?? 0}
              label="طلبات جديدة"
              trend="آخر 7 أيام"
              trendUp={(analytics?.recentLeads ?? 0) > 0}
            />
          </div>

          {/* Top Pages */}
          {analytics?.topPages && analytics.topPages.length > 0 && (
            <div className="adm-card">
              <div className="adm-card-header">
                <span className="adm-card-title">أكثر الصفحات زيارةً</span>
                {typeof analytics?.uniqueVisitors === 'number' && (
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted-light)' }}>
                    جلسات فريدة (30 يوماً): <strong style={{ color: 'var(--text-bright)' }}>{analytics.uniqueVisitors}</strong>
                  </span>
                )}
              </div>
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>الصفحة</th>
                    <th>المشاهدات</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.topPages.map((p, i) => (
                    <tr key={p.path}>
                      <td><span className="adm-rank">{i + 1}</span></td>
                      <td><code className="adm-path">{p.path}</code></td>
                      <td>
                        <div className="adm-bar-wrap">
                          <div
                            className="adm-bar-fill"
                            style={{ width: `${Math.round((p.count / (analytics.topPages[0]?.count || 1)) * 100)}%` }}
                          />
                          <span className="adm-bar-val">{p.count}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {analytics?.topPages?.length === 0 && (
            <div className="adm-empty">
              <p>لا توجد بيانات تحليلية بعد — ستظهر هنا عند بدء الزوار.</p>
            </div>
          )}
        </>
      )}
    </AdminLayout>
  );
}
