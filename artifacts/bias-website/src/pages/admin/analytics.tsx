import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, ExternalLink, Eye, Globe, Info, Monitor, Search } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { DateRangeBar } from '@/components/admin/DateRangeBar';
import {
  buildOverviewQueryString,
  defaultDateInputs,
  formatCompactNumber,
  type AdminOverviewData,
  type OverviewQueryState,
} from '@/components/admin/adminTypes';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

export default function AdminAnalytics() {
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
  const [pathQuery, setPathQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState<'all' | 'core' | 'tech' | 'marketing' | 'ai'>('all');

  const loadData = useCallback(async (q: OverviewQueryState, isRefresh = false) => {
    if (q.range === 'custom' && (!q.from || !q.to)) return;
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const res = await api.get<AdminOverviewData>(`/admin/overview?${buildOverviewQueryString(q)}`);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'تعذّر تحميل التحليلات' : 'Failed to load analytics');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAr]);

  useEffect(() => {
    void loadData(query, Boolean(data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.range, query.from, query.to]);

  const filteredPaths = useMemo(() => {
    if (!data) return [];
    const q = pathQuery.trim().toLowerCase();
    return data.topPages.filter((p) => {
      if (divisionFilter !== 'all' && p.division !== divisionFilter) return false;
      if (q && !p.path.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [data, pathQuery, divisionFilter]);

  const divisionBars = data
    ? [
        { name: 'WBIAS Development', views: data.divisionViews.tech },
        { name: 'Marketing', views: data.divisionViews.marketing },
        { name: 'AI Studio', views: data.divisionViews.ai },
        { name: isAr ? 'الرئيسية/عام' : 'Core', views: data.divisionViews.core },
      ]
    : [];

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'تحليلات الموقع التفصيلية' : 'Website Analytics'}
        subtitle={
          isAr
            ? 'تحليل حقيقي لجدول page_views ومصادر الإحالة والأجهزة وتوزيع الأقسام.'
            : 'Real page_views telemetry, referrer origins, devices, and division share.'
        }
      />

      <DateRangeBar
        value={query}
        onChange={setQuery}
        onRefresh={() => void loadData(query, true)}
        refreshing={refreshing}
        error={error && data ? error : undefined}
      />

      {!loading && error && !data && (
        <div className="bx-state-card is-error">
          <AlertTriangle size={20} />
          <div>
            <strong>{isAr ? 'خطأ في التحليلات' : 'Analytics Error'}</strong>
            <p>{error}</p>
          </div>
          <button type="button" className="bx-btn-secondary" onClick={() => void loadData(query, false)}>
            {isAr ? 'إعادة المحاولة' : 'Retry'}
          </button>
        </div>
      )}

      {loading && <div className="bx-panel"><div className="bx-skeleton-chart" /></div>}

      {!loading && data && (
        <div className="bx-stack">
          <div className="bx-notice-bar">
            <Info size={14} />
            <span>
              {isAr
                ? 'ملاحظة: يعتمد تتبع الجلسات على sessionStorage داخل كل تبويب، لذلك يتم قياس الجلسات الفريدة بدقة دون احتساب الزوار العائدين عبر أيام مختلفة.'
                : 'Note: Session tracking uses per-tab sessionStorage, reporting unique sessions accurately without cross-day returning visitor inference.'}
            </span>
          </div>

          {/* 4 Summary Tiles */}
          <div className="bx-kpi-grid bx-kpi-4">
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'إجمالي المشاهدات' : 'Total Views'}</span>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.kpis.totalViews)}</div>
              <span className="bx-muted-xs" dir="ltr">Prev: {formatCompactNumber(data.kpis.prevTotalViews)}</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'الجلسات الفريدة' : 'Unique Sessions'}</span>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.kpis.uniqueSessions)}</div>
              <span className="bx-muted-xs" dir="ltr">Prev: {formatCompactNumber(data.kpis.prevUniqueSessions)}</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'المسارات المُزارة' : 'Unique Paths'}</span>
              <div className="bx-kpi-val" dir="ltr">{formatCompactNumber(data.kpis.uniquePaths)}</div>
              <span className="bx-muted-xs">{isAr ? 'داخل الفترة' : 'In selected range'}</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'معدل التحويل للطلبات' : 'Lead Conversion'}</span>
              <div className="bx-kpi-val" dir="ltr">{data.kpis.conversionRate}%</div>
              <span className="bx-muted-xs" dir="ltr">{data.kpis.leadsInRange} leads / {data.kpis.totalViews} views</span>
            </div>
          </div>

          {/* Charts */}
          <div className="bx-grid-main">
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Eye size={15} className="bx-text-cyan" />
                  <h2>{isAr ? 'الزيارات مقابل الجلسات' : 'Views vs Unique Sessions'}</h2>
                </div>
              </div>
              <div className="bx-chart-box" dir="ltr">
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={data.timeSeries} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={16} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ background: '#081226', border: '1px solid rgba(56,189,248,0.35)', borderRadius: 10, fontSize: 12, color: '#F1F5F9' }}
                    />
                    <Area type="monotone" dataKey="views" name="Views" stroke="#00D2FF" fill="rgba(0,210,255,0.18)" strokeWidth={2} />
                    <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#3B82F6" fill="rgba(59,130,246,0.14)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <h2>{isAr ? 'توزيع المشاهدات حسب القسم' : 'Views by Division'}</h2>
                </div>
              </div>
              <div className="bx-chart-box" dir="ltr">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={divisionBars} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ background: '#081226', border: '1px solid rgba(56,189,248,0.35)', borderRadius: 10, fontSize: 12, color: '#F1F5F9' }}
                    />
                    <Bar dataKey="views" name="Views" fill="#3B82F6" radius={[6, 6, 0, 0]} maxBarSize={44} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Searchable Top Pages */}
          <div className="bx-panel bx-panel-flush">
            <div className="bx-panel-head bx-panel-pad">
              <div className="bx-panel-title">
                <h2>{isAr ? 'أعلى الصفحات زيارة' : 'Top Visited Pages'}</h2>
              </div>
              <div className="bx-toolbar-controls">
                <div className="bx-search-wrap">
                  <Search size={14} className="bx-search-icon" />
                  <input
                    className="bx-input bx-search-input"
                    value={pathQuery}
                    onChange={(e) => setPathQuery(e.target.value)}
                    placeholder={isAr ? 'تصفية المسار...' : 'Filter path...'}
                    dir="ltr"
                  />
                </div>
                <select
                  className="bx-select"
                  value={divisionFilter}
                  onChange={(e) => setDivisionFilter(e.target.value as typeof divisionFilter)}
                >
                  <option value="all">{isAr ? 'كل الأقسام' : 'All'}</option>
                  <option value="core">{isAr ? 'عام' : 'Core'}</option>
                  <option value="tech">WBIAS Development</option>
                  <option value="marketing">Marketing</option>
                  <option value="ai">AI Studio</option>
                </select>
              </div>
            </div>
            <div className="bx-table-scroll">
              <table className="bx-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>{isAr ? 'المسار' : 'Path'}</th>
                    <th>{isAr ? 'القسم' : 'Division'}</th>
                    <th>{isAr ? 'النسبة' : 'Share'}</th>
                    <th>{isAr ? 'المشاهدات' : 'Views'}</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filteredPaths.length === 0 ? (
                    <tr><td colSpan={6} className="bx-muted-xs" style={{ textAlign: 'center', padding: '1.5rem' }}>{isAr ? 'لا توجد نتائج' : 'No matching paths'}</td></tr>
                  ) : (
                    filteredPaths.map((p, i) => (
                      <tr key={p.path}>
                        <td dir="ltr">{i + 1}</td>
                        <td><code className="bx-path-code" dir="ltr">{p.path}</code></td>
                        <td><span className={`bx-div-pill is-${p.division}`}>{p.division}</span></td>
                        <td dir="ltr">{p.sharePct}%</td>
                        <td dir="ltr"><strong>{p.count}</strong></td>
                        <td>
                          <a href={p.path} target="_blank" rel="noreferrer" className="bx-link-sm" aria-label={`Open ${p.path}`}>
                            <ExternalLink size={13} />
                          </a>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sources + Devices */}
          <div className="bx-grid-half">
            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Globe size={15} className="bx-text-cyan" />
                  <h2>{isAr ? 'مصادر الإحالة (Referrer)' : 'Traffic Sources (Referrer)'}</h2>
                </div>
              </div>
              {data.trafficSources.length === 0 ? (
                <div className="bx-empty-box"><p>{isAr ? 'لا توجد بيانات' : 'No data'}</p></div>
              ) : (
                <div className="bx-table-scroll">
                  <table className="bx-table">
                    <thead><tr><th>{isAr ? 'المصدر' : 'Source'}</th><th>{isAr ? 'الزيارات' : 'Views'}</th><th>%</th></tr></thead>
                    <tbody>
                      {data.trafficSources.map((s) => (
                        <tr key={s.source}><td>{s.source}</td><td dir="ltr"><strong>{s.count}</strong></td><td dir="ltr">{s.sharePct}%</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bx-panel">
              <div className="bx-panel-head">
                <div className="bx-panel-title">
                  <Monitor size={15} className="bx-text-blue" />
                  <h2>{isAr ? 'الأجهزة (User-Agent)' : 'Devices (User-Agent)'}</h2>
                </div>
              </div>
              {data.devices.length === 0 ? (
                <div className="bx-empty-box"><p>{isAr ? 'لا توجد بيانات' : 'No data'}</p></div>
              ) : (
                <div className="bx-table-scroll">
                  <table className="bx-table">
                    <thead><tr><th>{isAr ? 'الجهاز' : 'Device'}</th><th>{isAr ? 'الزيارات' : 'Views'}</th><th>%</th></tr></thead>
                    <tbody>
                      {data.devices.map((d) => (
                        <tr key={d.device}><td>{d.device}</td><td dir="ltr"><strong>{d.count}</strong></td><td dir="ltr">{d.sharePct}%</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
