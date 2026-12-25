import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { ExternalLink, Megaphone } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { formatCompactNumber, type AdminOverviewData } from '@/components/admin/adminTypes';
import { MARKETING_SERVICES } from '@/data/marketingData';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

export default function AdminMarketing() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<AdminOverviewData>('/admin/overview?range=30d')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Error'))
      .finally(() => setLoading(false));
  }, []);

  const viewsByPath = new Map<string, number>();
  for (const row of data?.pathViewMap ?? []) {
    viewsByPath.set(row.path, row.count);
  }

  return (
    <AdminLayout>
      <AdminPageHeader
        title="WBIAS Digital"
        subtitle={
          isAr
            ? 'متابعة أداء خدمات التسويق الرقمي الـ 12 وطلبات التسويق الواردة خلال آخر 30 يوماً.'
            : 'Performance snapshot of the 12 WBIAS Digital disciplines and incoming marketing leads (30d).'
        }
        badge={
          <span className="bx-div-pill is-marketing">
            <Megaphone size={12} /> WBIAS Digital
          </span>
        }
        action={
          <a href="/marketing" target="_blank" rel="noreferrer" className="bx-btn-secondary">
            <ExternalLink size={14} />
            <span>{isAr ? 'فتح القسم المباشر' : 'Open Live Section'}</span>
          </a>
        }
      />

      {error && <div className="bx-notice-bar is-error">{error}</div>}

      {loading ? (
        <div className="bx-panel"><div className="bx-skeleton-chart" /></div>
      ) : (
        <div className="bx-stack">
          <div className="bx-kpi-grid bx-kpi-4">
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'مشاهدات /marketing* (30 ي)' : 'Marketing Views (30d)'}</span>
              <div className="bx-kpi-val is-orange-val" dir="ltr">
                {formatCompactNumber(data?.divisionViews.marketing ?? 0)}
              </div>
              <span className="bx-muted-xs">{isAr ? 'تشمل المركز والخدمات الـ 12' : 'Hub + 12 discipline pages'}</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'طلبات WBIAS Digital (30 ي)' : 'WBIAS Digital Leads (30d)'}</span>
              <div className="bx-kpi-val" dir="ltr">
                {formatCompactNumber(data?.leads.inRange.byDivision.marketing ?? 0)}
              </div>
              <Link href="/admin/leads" className="bx-link-sm">{isAr ? 'عرض الطلبات' : 'View leads'}</Link>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'مشاهدات /marketing الرئيسية' : 'Hub (/marketing) Views'}</span>
              <div className="bx-kpi-val" dir="ltr">
                {formatCompactNumber(viewsByPath.get('/marketing') ?? 0)}
              </div>
              <span className="bx-muted-xs" dir="ltr">/marketing</span>
            </div>
            <div className="bx-kpi-card is-static">
              <span className="bx-muted-xs">{isAr ? 'الخدمات النشطة' : 'Live Disciplines'}</span>
              <div className="bx-kpi-val" dir="ltr">{MARKETING_SERVICES.length}</div>
              <span className="bx-muted-xs">{isAr ? 'صفحات مخصصة بالكامل' : 'Bespoke discipline pages'}</span>
            </div>
          </div>

          <div className="bx-panel bx-panel-flush">
            <div className="bx-panel-head bx-panel-pad">
              <div className="bx-panel-title">
                <h2>{isAr ? 'دليل خدمات WBIAS Digital الـ 12 (بيانات الزيارات الحقيقية)' : '12 WBIAS Digital Services (Real Views)'}</h2>
              </div>
            </div>
            <div className="bx-table-scroll">
              <table className="bx-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>{isAr ? 'الخدمة' : 'Service'}</th>
                    <th>{isAr ? 'المحور' : 'Pillar'}</th>
                    <th>{isAr ? 'المسار' : 'Route'}</th>
                    <th>{isAr ? 'الزيارات (30 ي)' : 'Views (30d)'}</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {MARKETING_SERVICES.map((srv) => {
                    const route = `/marketing/${srv.slug}`;
                    const views = viewsByPath.get(route) ?? 0;
                    return (
                      <tr key={srv.id}>
                        <td dir="ltr" className="bx-muted-xs">{srv.index}</td>
                        <td><strong className="bx-cell-strong">{srv.title[lang]}</strong></td>
                        <td><span className="bx-div-pill is-marketing">{srv.pillar}</span></td>
                        <td><code className="bx-path-code" dir="ltr">{route}</code></td>
                        <td dir="ltr"><strong>{views}</strong></td>
                        <td>
                          <a href={route} target="_blank" rel="noreferrer" className="bx-link-sm">
                            <ExternalLink size={13} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
