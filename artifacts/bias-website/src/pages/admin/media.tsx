import { useState } from 'react';
import { Check, Copy, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { STATIC_MEDIA_ASSETS } from '@/components/admin/adminTypes';
import { useI18n } from '@/lib/i18n';

export default function AdminMedia() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [group, setGroup] = useState<'all' | 'brand' | 'tech' | 'marketing'>('all');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const visible =
    group === 'all'
      ? STATIC_MEDIA_ASSETS
      : STATIC_MEDIA_ASSETS.filter((a) => a.group === group);

  const copyPath = async (path: string) => {
    try {
      await navigator.clipboard.writeText(path);
      setCopiedPath(path);
      window.setTimeout(() => setCopiedPath((cur) => (cur === path ? null : cur)), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'مكتبة الوسائط والأصول' : 'Media Library'}
        subtitle={
          isAr
            ? `${STATIC_MEDIA_ASSETS.length} ملفاً فعلياً مضمناً داخل المستودع (للمعاينة والنسخ — بدون رفع خارجي).`
            : `${STATIC_MEDIA_ASSETS.length} verified static assets bundled in the repo (browse & copy — upload storage not configured).`
        }
      />

      <div className="bx-status-strip">
        {(
          [
            { key: 'all', label: isAr ? 'الكل' : 'All', count: STATIC_MEDIA_ASSETS.length },
            { key: 'brand', label: isAr ? 'الهوية' : 'Brand', count: STATIC_MEDIA_ASSETS.filter((a) => a.group === 'brand').length },
            { key: 'tech', label: 'WBIAS Development', count: STATIC_MEDIA_ASSETS.filter((a) => a.group === 'tech').length },
            { key: 'marketing', label: 'WBIAS Digital', count: STATIC_MEDIA_ASSETS.filter((a) => a.group === 'marketing').length },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`bx-kpi-pill ${tab.key === 'marketing' ? 'is-orange' : ''} ${group === tab.key ? 'is-active' : ''}`}
            onClick={() => setGroup(tab.key)}
          >
            <span>{tab.label}</span>
            <strong dir="ltr">{tab.count}</strong>
          </button>
        ))}
      </div>

      <div className="bx-cards-grid">
        {visible.map((asset) => {
          const isCopied = copiedPath === asset.path;
          return (
            <article key={asset.path} className="bx-media-card">
              <div className="bx-media-thumb bx-media-checker">
                <img
                  src={asset.path}
                  alt={asset.label}
                  loading="lazy"
                  className={asset.path.startsWith('/brand/') ? 'is-logo' : undefined}
                />
              </div>
              <div className="bx-media-body">
                <div className="bx-cell-flex">
                  <span className={`bx-div-pill ${asset.group === 'marketing' ? 'is-marketing' : asset.group === 'tech' ? 'is-tech' : 'is-ai'}`}>
                    {asset.group}
                  </span>
                  <span className="bx-muted-xs">{asset.note}</span>
                </div>
                <h3>{asset.label}</h3>
                <code className="bx-path-code" dir="ltr">{asset.path}</code>
              </div>
              <div className="bx-media-actions">
                <button
                  type="button"
                  className="bx-btn-secondary bx-btn-sm"
                  onClick={() => void copyPath(asset.path)}
                >
                  {isCopied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{isCopied ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ المسار' : 'Copy Path')}</span>
                </button>
                <a href={asset.path} target="_blank" rel="noreferrer" className="bx-btn-secondary bx-btn-sm">
                  <ExternalLink size={13} />
                  <span>{isAr ? 'فتح' : 'Open'}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="bx-notice-bar" style={{ marginTop: '1.25rem' }}>
        <ImageIcon size={14} />
        <span>
          {isAr
            ? 'لا يحتوي النظام حالياً على مساحة تخزين سحابية للرفع المباشر (مثل S3 أو Supabase Storage). جميع الصور المعروضة هنا هي الملفات الحقيقية الموجودة في public/.'
            : 'External upload storage is not wired yet. Every asset shown here maps directly to a real file in public/.'}
        </span>
      </div>
    </AdminLayout>
  );
}
