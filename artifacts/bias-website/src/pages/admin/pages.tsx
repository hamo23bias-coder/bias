import { useEffect, useState } from 'react';
import { ExternalLink, Info, Layers } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import type { AdminOverviewData } from '@/components/admin/adminTypes';
import { ALL_SERVICES } from '@/components/services/servicesData';
import { MARKETING_SERVICES } from '@/data/marketingData';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

const PUBLIC_ROUTES: Array<{
  path: string;
  label: { ar: string; en: string };
  division: 'core' | 'tech' | 'marketing' | 'ai';
  note: { ar: string; en: string };
}> = [
  { path: '/', label: { ar: 'الصفحة الرئيسية', en: 'Home Page' }, division: 'core', note: { ar: 'واجهة WBIAS المعتمدة', en: 'Approved WBIAS Home' } },
  { path: '/services', label: { ar: 'خدماتنا التقنية', en: 'Services Catalog' }, division: 'tech', note: { ar: '15 خدمة تقنية تفاعلية', en: '15 interactive tech services' } },
  { path: '/ai-studio', label: { ar: 'استوديو الذكاء الاصطناعي', en: 'AI Studio' }, division: 'ai', note: { ar: 'مختبر AI وتجربة النماذج', en: 'Neural lab & AI workbench' } },
  { path: '/work', label: { ar: 'أعمالنا / المشاريع', en: 'Our Work / Portfolio' }, division: 'tech', note: { ar: 'معرض الأعمال الرقمي', en: 'Interactive project exhibition' } },
  { path: '/start-project', label: { ar: 'اطلب استشارة', en: 'Request a Consultation' }, division: 'tech', note: { ar: 'نموذج الاستشارة المرتبط بـ API', en: 'Guided form wired to POST /api/project-requests' } },
  { path: '/marketing', label: { ar: 'مركز WBIAS Digital', en: 'WBIAS Digital Hub' }, division: 'marketing', note: { ar: 'الصفحة الرئيسية للتسويق الرقمي', en: 'Digital Marketing division hub' } },
];

export default function AdminPages() {
  const { lang, t } = useI18n();
  const isAr = lang === 'ar';
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<AdminOverviewData>('/admin/overview?range=30d')
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const viewsByPath = new Map<string, number>();
  for (const row of data?.pathViewMap ?? []) {
    viewsByPath.set(row.path, row.count);
  }

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'الصفحات والخدمات المسجّلة' : 'Pages & Services Registry'}
        subtitle={
          isAr
            ? `${PUBLIC_ROUTES.length + MARKETING_SERVICES.length} مساراً عاماً · ${ALL_SERVICES.length} خدمة تقنية · ${MARKETING_SERVICES.length} تخصصاً تسويقياً`
            : `${PUBLIC_ROUTES.length + MARKETING_SERVICES.length} live routes · ${ALL_SERVICES.length} tech services · ${MARKETING_SERVICES.length} marketing disciplines`
        }
      />

      <div className="bx-notice-bar" style={{ marginBottom: '1.25rem' }}>
        <Info size={14} />
        <span>
          {isAr
            ? 'صفحات الموقع وكتالوجات الخدمات معرّفة في الشيفرة المصدرية (Code-Managed) لضمان الأداء والـ SEO، وليست مخزنة في قاعدة البيانات. يمكنك هنا معاينة كل صفحة مع زياراتها الفعلية خلال آخر 30 يوماً.'
            : 'Public pages and service catalogs are code-managed for speed and SEO rather than stored in the DB. This view pairs every route with its real 30-day page views.'}
        </span>
      </div>

      <div className="bx-stack">
        {/* Core Public Routes */}
        <div className="bx-panel bx-panel-flush">
          <div className="bx-panel-head bx-panel-pad">
            <div className="bx-panel-title">
              <Layers size={15} className="bx-text-cyan" />
              <h2>{isAr ? 'المسارات الرئيسية للموقع' : 'Core Public Routes'}</h2>
            </div>
          </div>
          <div className="bx-table-scroll">
            <table className="bx-table">
              <thead>
                <tr>
                  <th>{isAr ? 'الصفحة' : 'Page'}</th>
                  <th>{isAr ? 'المسار' : 'Route'}</th>
                  <th>{isAr ? 'القسم' : 'Division'}</th>
                  <th>{isAr ? 'الزيارات (30 ي)' : 'Views (30d)'}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {PUBLIC_ROUTES.map((r) => (
                  <tr key={r.path}>
                    <td>
                      <strong className="bx-cell-strong">{r.label[lang]}</strong>
                      <div className="bx-muted-xs">{r.note[lang]}</div>
                    </td>
                    <td><code className="bx-path-code" dir="ltr">{r.path}</code></td>
                    <td><span className={`bx-div-pill is-${r.division}`}>{r.division}</span></td>
                    <td dir="ltr"><strong>{loading ? '…' : viewsByPath.get(r.path) ?? 0}</strong></td>
                    <td>
                      <a href={r.path} target="_blank" rel="noreferrer" className="bx-link-sm">
                        <ExternalLink size={13} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 15 Bias.tech Services */}
        <div className="bx-panel bx-panel-flush">
          <div className="bx-panel-head bx-panel-pad">
            <div className="bx-panel-title">
              <h2>{isAr ? 'خدمات WBIAS Development التقنية (15 خدمة)' : 'WBIAS Development Technical Services (15)'}</h2>
            </div>
            <a href="/services" target="_blank" rel="noreferrer" className="bx-link-sm">
              {isAr ? 'فتح الكتالوج' : 'Open catalog'} <ExternalLink size={12} />
            </a>
          </div>
          <div className="bx-table-scroll">
            <table className="bx-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{isAr ? 'الخدمة' : 'Service'}</th>
                  <th>{isAr ? 'الفئة' : 'Category'}</th>
                  <th>{isAr ? 'مستوى النضج' : 'Maturity'}</th>
                  <th>{isAr ? 'الوجهة' : 'Target Route'}</th>
                </tr>
              </thead>
              <tbody>
                {ALL_SERVICES.map((srv) => (
                  <tr key={srv.id}>
                    <td dir="ltr" className="bx-muted-xs">{srv.num}</td>
                    <td><strong className="bx-cell-strong">{t(srv.nameKey)}</strong></td>
                    <td><span className="bx-div-pill is-tech">{srv.category}</span></td>
                    <td dir="ltr"><strong>{Math.round(srv.pct * 100)}%</strong></td>
                    <td><code className="bx-path-code" dir="ltr">{srv.crossRoute}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
