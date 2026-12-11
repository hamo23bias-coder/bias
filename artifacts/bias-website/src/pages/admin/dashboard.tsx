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

interface AiLeadPriority {
  leadId: number;
  clientLabel: string;
  priority: 'high' | 'medium' | 'low' | string;
  recommendedDivision: string;
  conciseSummaryAr: string;
  suggestedNextStepAr: string;
}

interface AdminAiInsights {
  generatedAt: string;
  periodDays: number;
  emptyData?: boolean;
  executiveSummary: string;
  divisionDemand: {
    biasTechCount: number;
    biasMarketingCount: number;
    aiStudioCount: number;
    aiAssistantLeadCount: number;
    insightAr: string;
  };
  topCampaignAndPageSignals: string[];
  recommendedActions: string[];
  leadPriorities: AiLeadPriority[];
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
  const [insights, setInsights] = useState<AdminAiInsights | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    api.get<AnalyticsSummary>('/admin/analytics')
      .then(setAnalytics)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const runAiInsights = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const data = await api.post<AdminAiInsights>('/admin/ai/insights', { days: 30 });
      setInsights(data);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'تعذر تشغيل تحليل الذكاء الاصطناعي حالياً.',
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <AdminLayout>
      <AdminPageHeader
        title="لوحة التحكم"
        subtitle="نظرة عامة على أداء الموقع"
        action={
          <button
            type="button"
            onClick={runAiInsights}
            disabled={aiLoading}
            className="b-btn-main"
            style={{ padding: '0.6rem 1.2rem', fontSize: '0.82rem' }}
          >
            {aiLoading ? 'جاري التحليل بـ Gemini...' : 'توليد تقرير ذكاء الأعمال (AI BI)'}
          </button>
        }
      />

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

          {/* Admin AI Business Intelligence Panel (On-Demand) */}
          {(aiError || insights) && (
            <div className="adm-card" style={{ marginBottom: '2rem', padding: '1.5rem' }} dir="rtl">
              <div className="adm-card-header" style={{ padding: '0 0 1rem', marginBottom: '1rem' }}>
                <span className="adm-card-title">تحليل ذكاء الأعمال بالذكاء الاصطناعي (Gemini BI — للقراءة والاستشارة فقط)</span>
                {insights && (
                  <span style={{ fontSize: '0.72rem', color: 'var(--muted-light)' }}>
                    آخر تحليل: {new Date(insights.generatedAt).toLocaleString('ar-SA')}
                  </span>
                )}
              </div>

              {aiError ? (
                <div style={{ color: '#fca5a5', fontSize: '0.86rem' }}>{aiError}</div>
              ) : insights && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1px solid rgba(245, 158, 11, 0.28)',
                      color: '#fde68a',
                      fontSize: '0.78rem',
                      lineHeight: 1.7,
                    }}
                  >
                    تنبيه سياسة البيانات: إذا كان مفتاح Gemini على خطة Free Tier مجانية الاستخدام، فقد تخضع المدخلات والمخرجات لمراجعة Google أو تُستخدم لتحسين خدماتها. (تم استبعاد البريد الإلكتروني ورقم الهاتف تلقائياً من التحليل، وللخصوصية التعاقدية الكاملة استخدم خطة Paid Tier).
                  </div>
                  <p style={{ color: 'var(--text-bright)', fontSize: '0.92rem', lineHeight: 1.8 }}>
                    {insights.executiveSummary}
                  </p>

                  {/* Division demand distribution */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(56,102,255,0.08)', border: '1px solid rgba(56,102,255,0.2)' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted-light)' }}>Bias Development</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--neon-blue-light)' }}>{insights.divisionDemand.biasTechCount}</div>
                    </div>
                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.25)' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted-light)' }}>Bias Marketing</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FF6B35' }}>{insights.divisionDemand.biasMarketingCount}</div>
                    </div>
                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(0,210,255,0.08)', border: '1px solid rgba(0,210,255,0.22)' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted-light)' }}>AI Studio</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--neon-cyan)' }}>{insights.divisionDemand.aiStudioCount}</div>
                    </div>
                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.22)' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted-light)' }}>طلبات عبر المساعد الذكي</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--green)' }}>{insights.divisionDemand.aiAssistantLeadCount}</div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.83rem', color: 'var(--muted-light)' }}>
                    {insights.divisionDemand.insightAr}
                  </div>

                  {insights.topCampaignAndPageSignals.length > 0 && (
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--neon-cyan)', marginBottom: '0.5rem' }}>
                        إشارات الصفحات والحملات:
                      </div>
                      <ul style={{ margin: 0, paddingInlineStart: '1.25rem', color: 'var(--text-color)', fontSize: '0.84rem', lineHeight: 1.8 }}>
                        {insights.topCampaignAndPageSignals.map((sig, idx) => (
                          <li key={idx}>{sig}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {insights.leadPriorities.length > 0 && (
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--neon-cyan)', marginBottom: '0.5rem' }}>
                        ترتيب أولوية المتابعة المقترح (توصية استشارية للفريق):
                      </div>
                      <table className="adm-table">
                        <thead>
                          <tr>
                            <th>العميل</th>
                            <th>الأولوية</th>
                            <th>القسم الأنسب</th>
                            <th>الملخص والخطوة المقترحة</th>
                          </tr>
                        </thead>
                        <tbody>
                          {insights.leadPriorities.map((lp) => (
                            <tr key={lp.leadId}>
                              <td><strong style={{ color: 'var(--text-bright)' }}>{lp.clientLabel}</strong></td>
                              <td>
                                <span className={`adm-badge ${lp.priority === 'high' ? 'adm-badge-orange' : lp.priority === 'medium' ? 'adm-badge-blue' : 'adm-badge-green'}`}>
                                  {lp.priority === 'high' ? 'عالية' : lp.priority === 'medium' ? 'متوسطة' : 'عادية'}
                                </span>
                              </td>
                              <td>{lp.recommendedDivision}</td>
                              <td style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>
                                <div>{lp.conciseSummaryAr}</div>
                                <div style={{ color: 'var(--neon-cyan-light)', marginTop: '0.2rem' }}>{lp.suggestedNextStepAr}</div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {insights.recommendedActions.length > 0 && (
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--green)', marginBottom: '0.4rem' }}>
                        توصيات تشغيلية:
                      </div>
                      <ul style={{ margin: 0, paddingInlineStart: '1.25rem', color: 'var(--text-color)', fontSize: '0.84rem', lineHeight: 1.8 }}>
                        {insights.recommendedActions.map((act, idx) => (
                          <li key={idx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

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
