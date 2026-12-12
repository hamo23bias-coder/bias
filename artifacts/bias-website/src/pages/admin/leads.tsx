import { Fragment, useEffect, useMemo, useState } from 'react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { api } from '@/lib/admin-api';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone?: string;
  projectType: string;
  industry: string;
  budget?: string;
  goal: string;
  status: 'new' | 'contacted' | 'closed';
  notes?: string;
  createdAt: string;
}

function getLeadSourceTag(projectType: string): 'ai' | 'marketing' | 'tech' {
  if (projectType.includes('[AI Assistant')) return 'ai';
  if (projectType.includes('[Bias Marketing]')) return 'marketing';
  return 'tech';
}

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'ai' | 'marketing' | 'tech'>('all');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [updating, setUpdating] = useState<number | null>(null);

  const fetchLeads = () => {
    const q = filter !== 'all' ? `?status=${filter}` : '';
    api.get<Lead[]>(`/admin/leads${q}`)
      .then(setLeads)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { setLoading(true); fetchLeads(); }, [filter]);

  const updateStatus = async (id: number, status: string) => {
    setUpdating(id);
    try {
      await api.patch(`/admin/leads/${id}/status`, { status });
      setLeads(prev => prev.map(l => l.id === id ? { ...l, status: status as Lead['status'] } : l));
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  const visibleLeads = useMemo(() => {
    if (sourceFilter === 'all') return leads;
    return leads.filter((l) => getLeadSourceTag(l.projectType) === sourceFilter);
  }, [leads, sourceFilter]);

  const filterBtns = [
    { key: 'all', label: 'الكل' },
    { key: 'new', label: 'جديد' },
    { key: 'contacted', label: 'تم التواصل' },
    { key: 'closed', label: 'مغلق' },
  ];

  const sourceBtns: Array<{ key: 'all' | 'ai' | 'marketing' | 'tech'; label: string }> = [
    { key: 'all', label: 'جميع المصادر' },
    { key: 'ai', label: 'عبر المساعد الذكي' },
    { key: 'marketing', label: 'Bias Marketing' },
    { key: 'tech', label: 'التطوير والويب' },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        title="العملاء المحتملون"
        subtitle={`${visibleLeads.length} طلب`}
      />

      {/* Status + Source Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div className="b-filter-bar" style={{ marginBottom: 0 }}>
          {filterBtns.map(b => (
            <button
              key={b.key}
              className={`b-filter-btn ${filter === b.key ? 'active' : ''}`}
              onClick={() => setFilter(b.key)}
            >{b.label}</button>
          ))}
        </div>

        <div className="b-filter-bar" style={{ marginBottom: 0 }}>
          {sourceBtns.map(b => (
            <button
              key={b.key}
              className={`b-filter-btn ${sourceFilter === b.key ? 'active' : ''}`}
              onClick={() => setSourceFilter(b.key)}
            >{b.label}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="adm-spinner-wrap"><div className="adm-loading-spinner" /></div>
      ) : visibleLeads.length === 0 ? (
        <div className="adm-empty"><p>لا توجد طلبات مطابقة.</p></div>
      ) : (
        <div className="adm-card">
          <table className="adm-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>البريد</th>
                <th>نوع المشروع والمصدر</th>
                <th>الميزانية</th>
                <th>التاريخ</th>
                <th>الحالة</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visibleLeads.map(lead => {
                const source = getLeadSourceTag(lead.projectType);
                return (
                  <Fragment key={lead.id}>
                    <tr className={expanded === lead.id ? 'adm-row-expanded' : ''}>
                      <td><strong style={{ color: 'var(--text-bright)' }}>{lead.name}</strong></td>
                      <td><a href={`mailto:${lead.email}`} className="adm-link" dir="ltr">{lead.email}</a></td>
                      <td>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
                          {source === 'ai' && (
                            <span className="adm-badge adm-badge-blue" style={{ fontSize: '0.68rem' }}>AI Assistant</span>
                          )}
                          {source === 'marketing' && (
                            <span className="adm-badge adm-badge-orange" style={{ fontSize: '0.68rem' }}>Marketing</span>
                          )}
                          <span>{lead.projectType}</span>
                        </div>
                      </td>
                      <td>{lead.budget || '—'}</td>
                      <td style={{ color: 'var(--muted-color)', fontSize: '.75rem' }}>
                        {new Date(lead.createdAt).toLocaleDateString('ar-SA')}
                      </td>
                      <td>
                        <select
                          className="adm-status-select"
                          value={lead.status}
                          disabled={updating === lead.id}
                          onChange={e => updateStatus(lead.id, e.target.value)}
                        >
                          <option value="new">جديد</option>
                          <option value="contacted">تم التواصل</option>
                          <option value="closed">مغلق</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="adm-expand-btn"
                          onClick={() => setExpanded(expanded === lead.id ? null : lead.id)}
                        >{expanded === lead.id ? '▲' : '▼'}</button>
                      </td>
                    </tr>
                    {expanded === lead.id && (
                      <tr className="adm-detail-row">
                        <td colSpan={7}>
                          <div className="adm-detail-grid">
                            <div className="adm-detail-item">
                              <span className="adm-detail-label">الهاتف</span>
                              <span>{lead.phone || '—'}</span>
                            </div>
                            <div className="adm-detail-item">
                              <span className="adm-detail-label">الصناعة</span>
                              <span>{lead.industry}</span>
                            </div>
                            <div className="adm-detail-item" style={{ gridColumn: '1 / -1' }}>
                              <span className="adm-detail-label">الهدف</span>
                              <span style={{ whiteSpace: 'pre-wrap' }}>{lead.goal}</span>
                            </div>
                            {lead.notes && (
                              <div className="adm-detail-item" style={{ gridColumn: '1 / -1' }}>
                                <span className="adm-detail-label">ملاحظات</span>
                                <span>{lead.notes}</span>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
