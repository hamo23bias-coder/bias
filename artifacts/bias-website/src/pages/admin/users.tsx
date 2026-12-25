import { useEffect, useState } from 'react';
import { Info, ShieldCheck } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import type { AdminUserRecord } from '@/components/admin/adminTypes';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

export default function AdminUsers() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<AdminUserRecord[]>('/admin/users')
      .then(setUsers)
      .catch((err) => setError(err instanceof Error ? err.message : isAr ? 'تعذّر تحميل المستخدمين' : 'Failed to load admin users'))
      .finally(() => setLoading(false));
  }, [isAr]);

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'المشرفون والصلاحيات' : 'Admin Users & Roles'}
        subtitle={
          isAr
            ? 'عرض فعلي لحسابات admin_users (للقراءة فقط — كلمات المرور والتجزئة مخفية بالكامل على السيرفر).'
            : 'Read-only directory of admin_users accounts (password hashes are strictly excluded on the server).'
        }
      />

      <div className="bx-notice-bar" style={{ marginBottom: '1.25rem' }}>
        <Info size={14} />
        <span>
          {isAr
            ? 'لحماية الصلاحيات الحالية ومنع التصعيد العرضي، لا يوجد تعديل مباشر للأدوار أو إضافة حسابات من الواجهة حالياً؛ تُدار الحسابات بأمان عبر قاعدة البيانات وبيئة السيرفر.'
            : 'For security, role changes and account provisioning are not exposed as UI mutations yet and remain managed safely via the database/server environment.'}
        </span>
      </div>

      {error && <div className="bx-notice-bar is-error">{error}</div>}

      {loading ? (
        <div className="bx-panel"><div className="bx-skeleton-chart" /></div>
      ) : users.length === 0 ? (
        <div className="bx-panel bx-empty-box">
          <ShieldCheck size={24} />
          <p>{isAr ? 'لا توجد حسابات مسجلة.' : 'No admin users found.'}</p>
        </div>
      ) : (
        <div className="bx-panel bx-panel-flush">
          <div className="bx-table-scroll">
            <table className="bx-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{isAr ? 'الاسم' : 'Name'}</th>
                  <th>{isAr ? 'البريد الإلكتروني' : 'Email'}</th>
                  <th>{isAr ? 'الدور' : 'Role'}</th>
                  <th>{isAr ? 'تاريخ الإنشاء' : 'Created'}</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const inactive = ['inactive', 'disabled', 'suspended'].includes(u.role.toLowerCase());
                  return (
                    <tr key={u.id}>
                      <td dir="ltr" className="bx-muted-xs">#{u.id}</td>
                      <td><strong className="bx-cell-strong">{u.name}</strong></td>
                      <td><span dir="ltr">{u.email}</span></td>
                      <td>
                        <span className={`bx-badge ${inactive ? 'is-red' : 'is-emerald'}`}>{u.role}</span>
                      </td>
                      <td className="bx-muted-xs" dir="ltr">
                        {new Date(u.createdAt).toLocaleDateString(isAr ? 'ar-SA' : 'en-US')}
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
