import { useCallback, useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Database,
  Eye,
  GitBranch,
  Globe,
  Inbox,
  Info,
  KeyRound,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
  Tablet,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { DateRangeBar } from '@/components/admin/DateRangeBar';
import {
  buildOverviewQueryString,
  defaultDateInputs,
  formatCompactNumber,
  formatRelativeTime,
  type AdminOverviewData,
  type OverviewQueryState,
} from '@/components/admin/adminTypes';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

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

const DIVISION_COLORS: Record<string, string> = {
  tech: '#3B82F6',
  marketing: '#FF6B35',
  ai: '#00D2FF',
  aiAssistant: '#34D399',
  core: '#818CF8',
};

const SOURCE_COLORS = ['#00D2FF', '#3B82F6', '#FF6B35', '#34D399', '#A78BFA', '#F59E0B'];

function DeltaBadge({ delta, ar }: { delta: number | null; ar: boolean }) {
  if (delta === null) {
    return (
      <span className="bx-delta is-neutral" title={ar ? 'لا توجد بيانات كافية في الفترة السابقة' : 'No prior period baseline'}>
        {ar ? 'بدون مقارنة' : 'No baseline'}
      </span>
    );
  }
  const up = delta > 0;
  const down = delta < 0;
  return (
    <span className={`bx-delta ${up ? 'is-up' : down ? 'is-down' : 'is-neutral'}`} dir="ltr">
      {up ? <TrendingUp size={12} /> : down ? <TrendingDown size={12} /> : null}
      {up ? `+${delta}%` : `${delta}%`}
    </span>
  );
}

function DeviceIcon({ name }: { name: string }) {
  const n = name.toLowerCase();
  if (n.includes('mobile')) return <Smartphone size={14} />;
  if (n.includes('tablet')) return <Tablet size={14} />;
  return <Monitor size={14} />;
}

export default function AdminDashboard() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState<OverviewQueryState>(() => ({
    range: '30d',
    ...defaultDateInputs(),
  }));
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [chartMetric, setChartMetric] = useState<'traffic' | 'leads'>('traffic');

  const [insights, setInsights] = useState<AdminAiInsights | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const loadOverview = useCallback(async (q: OverviewQueryState, isRefresh = false) => {
    if (q.range === 'custom' && (!q.from || !q.to)) return;
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const qs = buildOverviewQueryString(q);
      const res = await api.get<AdminOverviewData>(`/admin/overview?${qs}`);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'تعذّر تحميل البيانات' : 'Failed to load overview');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAr]);

  useEffect(() => {
    void loadOverview(query, Boolean(data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.range, query.from, query.to]);

  const runAiInsights = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const rawDays = data?.range.daysCount ?? 30;
      const boundedDays = Math.min(90, Math.max(7, rawDays));
      const res = await api.post<AdminAiInsights>('/admin/ai/insights', { days: boundedDays });
      setInsights(res);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذّر تشغيل تحليل الذكاء الاصطناعي حالياً.'
            : 'Unable to run AI insights right now.',
      );
    } finally {
      setAiLoading(false);
    }
  };

  const leadDivisionChart = data
    ? [
        { name: 'WBIAS Development', value: data.leads.inRange.byDivision.tech, color: DIVISION_COLORS.tech },
        { name: 'WBIAS Digital', value: data.leads.inRange.byDivision.marketing, color: DIVISION_COLORS.marketing },
        { name: 'AI Studio', value: data.leads.inRange.byDivision.ai, color: DIVISION_COLORS.ai },
        { name: isAr ? 'المساعد الذكي' : 'AI Assistant', value: data.leads.inRange.byDivision.aiAssistant, color: DIVISION_COLORS.aiAssistant },
      ].filter((d) => d.value > 0)
    : [];

  const statusLabel = (s: string) => {
    if (s === 'new') return isAr ? 'جديد' : 'New';
    if (s === 'contacted') return isAr ? 'قيد المتابعة' : 'Contacted';
    if (s === 'closed') return isAr ? 'مكتمل' : 'Closed';
    return s;
  };

  const divisionLabel = (d: string) => {
    if (d === 'marketing') return 'Marketing';
    if (d === 'ai') return 'AI Studio';
    if (d === 'tech') return 'WBIAS Development';
    return isAr ? 'عام' : 'Core';
  };

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'مركز القيادة الرئيسي' : 'Command Center'}
        subtitle={
          isAr
            ? 'رؤية شاملة وحقيقية لأداء الموقع وطلبات العملاء والمحتوى وحالة النظام.'
            : 'Real-time overview of traffic, leads, content, and platform health.'
        }
        badge={
          data?.system && (
            <span className={`bx-status-chip ${data.system.db.ok ? 'is-ok' : 'is-warn'}`}>
              <span className="bx-pulse-dot" aria-hidden="true" />
              {data.system.db.ok
                ? isAr ? 'النظام متصل' : 'Operational'
                : isAr ? 'تنبيه قاعدة البيانات' : 'DB Attention'}
            </span>
          )
        }
        action={
          <button
            type="button"
            className="bx-btn-primary"
            onClick={runAiInsights}
            disabled={aiLoading}
          >
            <Sparkles size={15} aria-hidden="true" />
            <span>
              {aiLoading
                ? isAr ? 'جارٍ التحليل...' : 'Analyzing...'
                : isAr ? 'تحليل ذكاء الأعمال (AI BI)' : 'Generate AI BI'}
            </span>
          </button>
        }
      />

      <DateRangeBar
        value={query}
        onChange={setQuery}
        onRefresh={() => void loadOverview(query, true)}
        refreshing={refreshing}
        error={error && data ? error : undefined}
      />

      {/* Error State (initial load) */}
      {!loading && error && !data && (
        <div className="bx-state-card is-error">
          <AlertTriangle size={22} />
          <div>
            <strong>{isAr ? 'تعذّر تحميل بيانات لوحة القيادة' : 'Unable to load dashboard data'}</strong>
            <p>{error}</p>
          </div>
          <button type="button" className="bx-btn-secondary" onClick={() => void loadOverview(query, false)}>
            {isAr ? 'إعادة المحاولة' : 'Retry'}
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="bx-skeleton-stack">
          <div className="bx-kpi-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bx-skeleton-card" />
            ))}
          </div>
          <div className="bx-grid-main">
            <div className="bx-skeleton-chart" />
            <div className="bx-skeleton-chart" />
          </div>
        </div>
      )}

      {!loading && data && (
        <div className="bx-stack">
          {/* Honest session methodology note */}
          {data.range.truncated && (
            <div className="bx-notice-bar is-warn">
              <Info size={15} />
              <span>
                {isAr
                  ? 'تم الوصول للحد الأقصى للفحص السريع (50,000 زيارة) في هذه الفترة. جرّب تحديد نطاق زمني أقصر للحصول على دقة كاملة.'
                  : 'Reached the fast-scan cap (50,000 page views) for this window. Select a shorter range for exact counts.'}
              </span>
            </div>
          )}

          {/* ── Executive KPI Grid (8 real metrics) ── */}
          <section className="bx-kpi-grid" aria-label={isAr ? 'المؤشرات الرئيسية' : 'Key Metrics'}>
            <Link href="/admin/analytics" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-blue"><Eye size={16} /></span>
                <DeltaBadge delta={data.kpis.viewsDeltaPct} ar={isAr} />
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.kpis.totalViews)}</div>
              <div className="bx-kpi-foot">
                <span>{isAr ? 'إجمالي الزيارات' : 'Total Page Views'}</span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/analytics" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-cyan"><Users size={16} /></span>
                <DeltaBadge delta={data.kpis.sessionsDeltaPct} ar={isAr} />
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.kpis.uniqueSessions)}</div>
              <div className="bx-kpi-foot">
                <span title={data.trackingMethodology.note}>
                  {isAr ? 'جلسات فريدة (حسب التبويب)' : 'Unique Sessions (Per Tab)'}
                </span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/leads" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-emerald"><Inbox size={16} /></span>
                <DeltaBadge delta={data.kpis.leadsDeltaPct} ar={isAr} />
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.kpis.leadsInRange)}</div>
              <div className="bx-kpi-foot">
                <span>
                  {isAr
                    ? `طلبات الفترة · تحويل ${data.kpis.conversionRate}%`
                    : `Period Leads · ${data.kpis.conversionRate}% conv.`}
                </span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/leads" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-orange"><Clock size={16} /></span>
                <span className="bx-delta is-neutral">{isAr ? 'الكل' : 'All-time'}</span>
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.leads.allTime.new)}</div>
              <div className="bx-kpi-foot">
                <span>{isAr ? 'طلبات جديدة بانتظار الرد' : 'New Pending Requests'}</span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/leads" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-amber"><Activity size={16} /></span>
                <span className="bx-delta is-neutral">{isAr ? 'الكل' : 'All-time'}</span>
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.leads.allTime.contacted)}</div>
              <div className="bx-kpi-foot">
                <span>{isAr ? 'قيد المتابعة' : 'In Progress'}</span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/leads" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-teal"><CheckCircle2 size={16} /></span>
                <span className="bx-delta is-neutral">{isAr ? 'الكل' : 'All-time'}</span>
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.leads.allTime.closed)}</div>
              <div className="bx-kpi-foot">
                <span>{isAr ? 'طلبات مكتملة / مغلقة' : 'Completed / Closed'}</span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/portfolio" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-indigo"><Briefcase size={16} /></span>
                <span className="bx-delta is-neutral" dir="ltr">
                  {data.content.portfolio.featured} ★
                </span>
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.content.portfolio.total)}</div>
              <div className="bx-kpi-foot">
                <span>{isAr ? 'المشاريع المنشورة (DB)' : 'Portfolio Projects (DB)'}</span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>

            <Link href="/admin/blog" className="bx-kpi-card">
              <div className="bx-kpi-head">
                <span className="bx-kpi-icon is-purple"><BookOpen size={16} /></span>
                <span className="bx-delta is-neutral">
                  {isAr ? `${data.content.blog.drafts} مسودة` : `${data.content.blog.drafts} drafts`}
                </span>
              </div>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.content.blog.published)}</div>
              <div className="bx-kpi-foot">
                <span>{isAr ? 'المقالات المنشورة' : 'Published Articles'}</span>
                <ArrowUpRight size={13} className="bx-kpi-arrow" />
              </div>
            </Link>
          </section>

          {/* ── On-Demand Gemini AI BI Report ── */}
          {(aiError || insights) && (
            <section className="bx-panel bx-ai-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Sparkles size={16} className="bx-text-cyan" />
                  <h2>{isAr ? 'تقرير ذكاء الأعمال بالذكاء الاصطناعي (Gemini BI)' : 'Gemini Business Intelligence Brief'}</h2>
                </div>
                {insights && (
                  <span className="bx-muted-xs" dir="ltr">
                    {new Date(insights.generatedAt).toLocaleString(isAr ? 'ar-SA' : 'en-US')}
                  </span>
                )}
              </div>

              {aiError ? (
                <div className="bx-inline-error">{aiError}</div>
              ) : insights && (
                <div className="bx-stack-sm">
                  <div className="bx-notice-bar is-warn">
                    <Info size={14} />
                    <span>
                      {isAr
                        ? 'تحليل استشاري للقراءة فقط: تم استبعاد البريد الإلكتروني والهاتف تلقائياً قبل الإرسال إلى Gemini.'
                        : 'Read-only advisory analysis: emails and phone numbers are stripped before calling Gemini.'}
                    </span>
                  </div>
                  <p className="bx-ai-summary">{insights.executiveSummary}</p>
                  <div className="bx-ai-divisions">
                    <div className="bx-mini-stat is-blue">
                      <span>WBIAS Development</span>
                      <strong>{insights.divisionDemand.biasTechCount}</strong>
                    </div>
                    <div className="bx-mini-stat is-orange">
                      <span>WBIAS Digital</span>
                      <strong>{insights.divisionDemand.biasMarketingCount}</strong>
                    </div>
                    <div className="bx-mini-stat is-cyan">
                      <span>WBIAS Studio</span>
                      <strong>{insights.divisionDemand.aiStudioCount}</strong>
                    </div>
                    <div className="bx-mini-stat is-emerald">
                      <span>{isAr ? 'عبر المساعد الذكي' : 'AI Assistant'}</span>
                      <strong>{insights.divisionDemand.aiAssistantLeadCount}</strong>
                    </div>
                  </div>
                  <p className="bx-muted-sm">{insights.divisionDemand.insightAr}</p>
                  {insights.recommendedActions.length > 0 && (
                    <ul className="bx-ai-list">
                      {insights.recommendedActions.map((act, i) => (
                        <li key={i}>{act}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </section>
          )}

          {/* ── Primary Charts Row ── */}
          <section className="bx-grid-main">
            {/* Trend Area/Bar Chart */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>
                    {chartMetric === 'traffic'
                      ? isAr ? 'منحنى الزيارات والجلسات' : 'Traffic & Sessions Trend'
                      : isAr ? 'معدل الطلبات خلال الفترة' : 'Lead Submissions Trend'}
                  </h2>
                  <span className="bx-muted-xs">
                    {data.range.granularity === 'hour'
                      ? isAr ? 'تجميع ساعي (UTC)' : 'Hourly (UTC)'
                      : isAr ? `${data.range.daysCount} يوماً (UTC)` : `${data.range.daysCount} days (UTC)`}
                  </span>
                </div>
                <div className="bx-seg-tabs">
                  <button
                    type="button"
                    className={chartMetric === 'traffic' ? 'is-active' : ''}
                    onClick={() => setChartMetric('traffic')}
                  >
                    {isAr ? 'الزيارات' : 'Traffic'}
                  </button>
                  <button
                    type="button"
                    className={chartMetric === 'leads' ? 'is-active' : ''}
                    onClick={() => setChartMetric('leads')}
                  >
                    {isAr ? 'الطلبات' : 'Leads'}
                  </button>
                </div>
              </div>

              <div className="bx-chart-box" dir="ltr">
                {data.timeSeries.length === 0 ? (
                  <div className="bx-empty-chart">{isAr ? 'لا توجد بيانات لهذه الفترة' : 'No data in selected range'}</div>
                ) : chartMetric === 'traffic' ? (
                  <ResponsiveContainer width="100%" height={270}>
                    <AreaChart data={data.timeSeries} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                      <defs>
                        <linearGradient id="bxViewsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00D2FF" stopOpacity={0.38} />
                          <stop offset="95%" stopColor="#00D2FF" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="bxSessGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={18} />
                      <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{
                          background: '#081226',
                          border: '1px solid rgba(56,189,248,0.35)',
                          borderRadius: 12,
                          fontSize: 12,
                          color: '#F1F5F9',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="views"
                        name={isAr ? 'المشاهدات' : 'Views'}
                        stroke="#00D2FF"
                        strokeWidth={2.2}
                        fill="url(#bxViewsGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="sessions"
                        name={isAr ? 'الجلسات' : 'Sessions'}
                        stroke="#3B82F6"
                        strokeWidth={1.8}
                        fill="url(#bxSessGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <ResponsiveContainer width="100%" height={270}>
                    <BarChart data={data.timeSeries} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                      <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={18} />
                      <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{
                          background: '#081226',
                          border: '1px solid rgba(52,211,153,0.35)',
                          borderRadius: 12,
                          fontSize: 12,
                          color: '#F1F5F9',
                        }}
                      />
                      <Bar dataKey="leads" name={isAr ? 'الطلبات' : 'Leads'} fill="#34D399" radius={[6, 6, 0, 0]} maxBarSize={32} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Lead Division Donut */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'توزيع طلبات الأقسام' : 'Leads by Division'}</h2>
                  <span className="bx-muted-xs">{isAr ? 'داخل الفترة المحددة' : 'Selected window'}</span>
                </div>
                <Link href="/admin/leads" className="bx-link-sm">
                  {isAr ? 'عرض الكل' : 'View all'}
                </Link>
              </div>

              {leadDivisionChart.length === 0 ? (
                <div className="bx-empty-box">
                  <Inbox size={20} />
                  <p>{isAr ? 'لا توجد طلبات مسجلة في هذه الفترة.' : 'No leads submitted in this period.'}</p>
                </div>
              ) : (
                <div className="bx-donut-wrap">
                  <div className="bx-chart-box" dir="ltr" style={{ height: 195 }}>
                    <ResponsiveContainer width="100%" height={195}>
                      <PieChart>
                        <Pie
                          data={leadDivisionChart}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={52}
                          outerRadius={80}
                          paddingAngle={4}
                        >
                          {leadDivisionChart.map((entry, i) => (
                            <Cell key={i} fill={entry.color} stroke="rgba(4,9,20,0.9)" strokeWidth={2} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: '#081226',
                            border: '1px solid rgba(56,189,248,0.35)',
                            borderRadius: 10,
                            fontSize: 12,
                            color: '#F1F5F9',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="bx-legend-list">
                    {leadDivisionChart.map((d) => (
                      <div key={d.name} className="bx-legend-row">
                        <span className="bx-legend-dot" style={{ background: d.color }} />
                        <span className="bx-legend-name">{d.name}</span>
                        <strong dir="ltr">{d.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ── Top Pages & Service Interest Row ── */}
          <section className="bx-grid-half">
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'أكثر الصفحات زيارة' : 'Top Visited Pages'}</h2>
                  <span className="bx-muted-xs" dir="ltr">{data.kpis.uniquePaths} paths</span>
                </div>
                <Link href="/admin/analytics" className="bx-link-sm">{isAr ? 'تحليلات مفصّلة' : 'Full analytics'}</Link>
              </div>
              {data.topPages.length === 0 ? (
                <div className="bx-empty-box">
                  <Eye size={18} />
                  <p>{isAr ? 'لا توجد زيارات مسجلة في هذه الفترة.' : 'No page views recorded in this range.'}</p>
                </div>
              ) : (
                <div className="bx-table-scroll">
                  <table className="bx-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>{isAr ? 'المسار' : 'Path'}</th>
                        <th>{isAr ? 'القسم' : 'Division'}</th>
                        <th>{isAr ? 'الزيارات' : 'Views'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.topPages.slice(0, 8).map((p, idx) => (
                        <tr key={p.path}>
                          <td className="bx-muted-xs" dir="ltr">{idx + 1}</td>
                          <td><code className="bx-path-code" dir="ltr">{p.path}</code></td>
                          <td>
                            <span className={`bx-div-pill is-${p.division}`}>{divisionLabel(p.division)}</span>
                          </td>
                          <td>
                            <div className="bx-bar-cell" dir="ltr">
                              <div className="bx-bar-track">
                                <span
                                  style={{
                                    width: `${Math.max(4, Math.round((p.count / (data.topPages[0]?.count || 1)) * 100))}%`,
                                  }}
                                />
                              </div>
                              <strong>{p.count}</strong>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'أكثر الخدمات اهتماماً (من الطلبات)' : 'Top Requested Services'}</h2>
                </div>
                <Link href="/admin/leads" className="bx-link-sm">{isAr ? 'الطلبات' : 'Leads'}</Link>
              </div>
              {data.serviceInterest.length === 0 ? (
                <div className="bx-empty-box">
                  <Briefcase size={18} />
                  <p>{isAr ? 'بانتظار طلبات جديدة لقياس الاهتمام.' : 'Waiting for leads to measure service demand.'}</p>
                </div>
              ) : (
                <div className="bx-progress-list">
                  {data.serviceInterest.slice(0, 7).map((item) => {
                    const max = data.serviceInterest[0]?.count || 1;
                    return (
                      <div key={item.name} className="bx-progress-item">
                        <div className="bx-progress-top">
                          <span>{item.name}</span>
                          <strong dir="ltr">{item.count}</strong>
                        </div>
                        <div className="bx-progress-track">
                          <span style={{ width: `${Math.round((item.count / max) * 100)}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* ── Sources, Devices & System Status Row ── */}
          <section className="bx-grid-thirds">
            {/* Traffic Sources */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Globe size={15} className="bx-text-cyan" />
                  <h2>{isAr ? 'مصادر الزيارات' : 'Traffic Sources'}</h2>
                </div>
              </div>
              {data.trafficSources.length === 0 ? (
                <div className="bx-empty-box">
                  <p>{isAr ? 'لا توجد إحالات مسجلة.' : 'No referrer data yet.'}</p>
                </div>
              ) : (
                <div className="bx-progress-list">
                  {data.trafficSources.slice(0, 6).map((s, idx) => (
                    <div key={s.source} className="bx-progress-item">
                      <div className="bx-progress-top">
                        <span>{s.source}</span>
                        <span className="bx-muted-xs" dir="ltr">{s.count} · {s.sharePct}%</span>
                      </div>
                      <div className="bx-progress-track">
                        <span
                          style={{
                            width: `${Math.max(4, s.sharePct)}%`,
                            background: SOURCE_COLORS[idx % SOURCE_COLORS.length],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Devices */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Monitor size={15} className="bx-text-blue" />
                  <h2>{isAr ? 'الأجهزة' : 'Devices'}</h2>
                </div>
              </div>
              {data.devices.length === 0 ? (
                <div className="bx-empty-box">
                  <p>{isAr ? 'لا توجد بيانات أجهزة.' : 'No device data yet.'}</p>
                </div>
              ) : (
                <div className="bx-device-list">
                  {data.devices.map((d) => (
                    <div key={d.device} className="bx-device-row">
                      <span className="bx-device-name">
                        <DeviceIcon name={d.device} />
                        <span>{d.device}</span>
                      </span>
                      <div className="bx-device-val" dir="ltr">
                        <strong>{d.count}</strong>
                        <span>{d.sharePct}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Platform Health & Deployment */}
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Server size={15} className="bx-text-emerald" />
                  <h2>{isAr ? 'حالة المنصة والنشر' : 'Platform & Deployment'}</h2>
                </div>
                <Link href="/admin/system" className="bx-link-sm">{isAr ? 'التفاصيل' : 'Details'}</Link>
              </div>
              <div className="bx-health-list">
                <div className="bx-health-row">
                  <span><Server size={13} /> API</span>
                  <span className="bx-badge is-emerald">{data.system.apiStatus.toUpperCase()}</span>
                </div>
                <div className="bx-health-row">
                  <span><Database size={13} /> Database ({data.system.db.mode})</span>
                  <span className={`bx-badge ${data.system.db.ok ? 'is-emerald' : 'is-red'}`} dir="ltr">
                    {data.system.db.ok ? `OK · ${data.system.db.latencyMs}ms` : 'ERR'}
                  </span>
                </div>
                <div className="bx-health-row">
                  <span><KeyRound size={13} /> Gemini / OpenAI</span>
                  <span className="bx-muted-xs" dir="ltr">
                    {data.system.integrations.geminiConfigured ? 'G:ON' : 'G:OFF'} · {data.system.integrations.openaiConfigured ? 'O:ON' : 'O:OFF'}
                  </span>
                </div>
                <div className="bx-health-row">
                  <span><GitBranch size={13} /> {isAr ? 'آخر نشر' : 'Deploy'}</span>
                  <code className="bx-path-code" dir="ltr">
                    {data.system.runtime.gitCommitSha
                      ? `${data.system.runtime.gitCommitSha.slice(0, 7)} (${data.system.runtime.gitBranch ?? 'local'})`
                      : data.system.runtime.nodeEnv}
                  </code>
                </div>
              </div>
            </div>
          </section>

          {/* ── Recent Leads & Real Activity Feed ── */}
          <section className="bx-grid-half">
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'أحدث طلبات العملاء' : 'Recent Customer Requests'}</h2>
                </div>
                <Link href="/admin/leads" className="bx-link-sm">{isAr ? 'إدارة الطلبات' : 'Manage leads'}</Link>
              </div>
              {data.leads.recent.length === 0 ? (
                <div className="bx-empty-box">
                  <Inbox size={18} />
                  <p>{isAr ? 'لا توجد طلبات حتى الآن.' : 'No leads received yet.'}</p>
                </div>
              ) : (
                <div className="bx-feed-list">
                  {data.leads.recent.map((lead) => (
                    <Link key={lead.id} href="/admin/leads" className="bx-lead-row">
                      <div className="bx-lead-info">
                        <strong>{lead.name}</strong>
                        <span>{lead.projectType}</span>
                      </div>
                      <div className="bx-lead-meta">
                        <span className={`bx-badge is-status-${lead.status}`}>{statusLabel(lead.status)}</span>
                        <small>{formatRelativeTime(lead.createdAt, lang)}</small>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'أحدث الأنشطة الحقيقية' : 'Latest Real Activity'}</h2>
                </div>
                <Link href="/admin/system" className="bx-link-sm">{isAr ? 'السجل الكامل' : 'Full log'}</Link>
              </div>
              {data.activity.length === 0 ? (
                <div className="bx-empty-box">
                  <Activity size={18} />
                  <p>{isAr ? 'لا توجد أحداث مسجلة بعد.' : 'No activity recorded yet.'}</p>
                </div>
              ) : (
                <div className="bx-feed-list">
                  {data.activity.slice(0, 7).map((ev) => (
                    <Link key={ev.id} href={ev.href} className="bx-activity-row">
                      <span className={`bx-act-dot is-${ev.type}`} aria-hidden="true" />
                      <div className="bx-lead-info">
                        <strong>{ev.title}</strong>
                        <span dir="ltr">{ev.action} {ev.meta ? `· ${ev.meta}` : ''}</span>
                      </div>
                      <small>{formatRelativeTime(ev.timestamp, lang)}</small>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Honest Tracking Transparency Footer */}
          <div className="bx-notice-bar">
            <Info size={14} />
            <span>
              {isAr
                ? 'ملاحظة شفافية القياس: يعتمد المتتبع الحالي على sessionStorage لكل تبويب، لذلك نعرض "الجلسات الفريدة" بدقة ولا ندّعي قياس الزوار العائدين عبر أيام مختلفة حتى تتم إضافة معرّف دائم بموافقة الخصوصية.'
                : 'Measurement transparency: PageViewTracker uses per-tab sessionStorage, so unique sessions are reported accurately without claiming cross-day returning visitor counts.'}
            </span>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
