import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Inbox,
  Mail,
  Phone,
  Save,
  Search,
} from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { csvEscape } from '@/components/admin/adminTypes';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  projectType: string;
  industry: string;
  budget?: string | null;
  goal: string;
  status: 'new' | 'contacted' | 'closed';
  notes?: string | null;
  createdAt: string;
  updatedAt?: string;
}

type SourceTag = 'aiAssistant' | 'marketing' | 'ai' | 'tech';
type SortKey = 'newest' | 'oldest' | 'name' | 'status';

function getLeadSourceTag(projectType: string): SourceTag {
  const lower = (projectType || '').toLowerCase();
  if (lower.includes('[ai assistant')) return 'aiAssistant';
  if (lower.includes('[bias marketing]') || lower.includes('marketing') || lower.includes('تسويق')) return 'marketing';
  if (lower.includes('ai') || lower.includes('ذكاء') || lower.includes('agent') || lower.includes('llm')) return 'ai';
  return 'tech';
}

const STATUS_ORDER: Record<string, number> = { new: 0, contacted: 1, closed: 2 };

export default function AdminLeads() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'closed'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | SourceTag>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('newest');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [updating, setUpdating] = useState<number | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});
  const [savedNotice, setSavedNotice] = useState<number | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const rows = await api.get<Lead[]>('/admin/leads');
      setLeads(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'تعذّر تحميل الطلبات' : 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [isAr]);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  const counts = useMemo(() => {
    return {
      all: leads.length,
      new: leads.filter((l) => l.status === 'new').length,
      contacted: leads.filter((l) => l.status === 'contacted').length,
      closed: leads.filter((l) => l.status === 'closed').length,
      marketing: leads.filter((l) => getLeadSourceTag(l.projectType) === 'marketing').length,
      ai: leads.filter((l) => getLeadSourceTag(l.projectType) === 'ai').length,
      aiAssistant: leads.filter((l) => getLeadSourceTag(l.projectType) === 'aiAssistant').length,
      tech: leads.filter((l) => getLeadSourceTag(l.projectType) === 'tech').length,
    };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = leads.filter((l) => {
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (sourceFilter !== 'all' && getLeadSourceTag(l.projectType) !== sourceFilter) return false;
      if (q) {
        const hay = `${l.name} ${l.email} ${l.phone ?? ''} ${l.projectType} ${l.industry} ${l.goal} ${l.notes ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'status') return (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return list;
  }, [leads, statusFilter, sourceFilter, search, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [statusFilter, sourceFilter, search, sortBy, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / pageSize));
  const paginatedLeads = filteredLeads.slice((page - 1) * pageSize, page * pageSize);

  const updateLead = async (id: number, status: Lead['status'], notes?: string) => {
    setUpdating(id);
    setError('');
    try {
      const payload: { status: Lead['status']; notes?: string } = { status };
      if (notes !== undefined) payload.notes = notes;
      const updated = await api.patch<Lead>(`/admin/leads/${id}/status`, payload);
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...updated } : l)));
      if (notes !== undefined) {
        setSavedNotice(id);
        window.setTimeout(() => setSavedNotice((cur) => (cur === id ? null : cur)), 2000);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'فشل تحديث الطلب' : 'Failed to update lead');
    } finally {
      setUpdating(null);
    }
  };

  const toggleExpand = (lead: Lead) => {
    if (expanded === lead.id) {
      setExpanded(null);
    } else {
      setExpanded(lead.id);
      setNoteDrafts((prev) => ({
        ...prev,
        [lead.id]: prev[lead.id] ?? lead.notes ?? '',
      }));
    }
  };

  const exportCsv = () => {
    const header = ['ID', 'Name', 'Email', 'Phone', 'Source', 'ProjectType', 'Industry', 'Budget', 'Status', 'CreatedAt', 'Goal', 'Notes'];
    const lines = [
      header.map(csvEscape).join(','),
      ...filteredLeads.map((l) =>
        [
          l.id,
          l.name,
          l.email,
          l.phone ?? '',
          getLeadSourceTag(l.projectType),
          l.projectType,
          l.industry,
          l.budget ?? '',
          l.status,
          l.createdAt,
          l.goal,
          l.notes ?? '',
        ]
          .map(csvEscape)
          .join(','),
      ),
    ];
    const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bias-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const sourceBadge = (tag: SourceTag) => {
    if (tag === 'marketing') return <span className="bx-div-pill is-marketing">Marketing</span>;
    if (tag === 'aiAssistant') return <span className="bx-div-pill is-emerald">AI Assistant</span>;
    if (tag === 'ai') return <span className="bx-div-pill is-ai">AI Studio</span>;
    return <span className="bx-div-pill is-tech">WBIAS Development</span>;
  };

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'مركز الطلبات والاستشارات' : 'Customer Requests & Consultations'}
        subtitle={
          isAr
            ? `${filteredLeads.length} من أصل ${leads.length} طلب فعلي في قاعدة البيانات`
            : `${filteredLeads.length} of ${leads.length} live requests in database`
        }
        action={
          <button
            type="button"
            className="bx-btn-secondary"
            onClick={exportCsv}
            disabled={filteredLeads.length === 0}
          >
            <Download size={14} aria-hidden="true" />
            <span>{isAr ? 'تصدير CSV' : 'Export CSV'}</span>
          </button>
        }
      />

      {/* Quick Summary Pills */}
      <div className="bx-status-strip">
        <button type="button" className={`bx-kpi-pill ${statusFilter === 'all' ? 'is-active' : ''}`} onClick={() => setStatusFilter('all')}>
          <span>{isAr ? 'الكل' : 'All'}</span>
          <strong dir="ltr">{counts.all}</strong>
        </button>
        <button type="button" className={`bx-kpi-pill is-orange ${statusFilter === 'new' ? 'is-active' : ''}`} onClick={() => setStatusFilter('new')}>
          <span>{isAr ? 'جديد' : 'New'}</span>
          <strong dir="ltr">{counts.new}</strong>
        </button>
        <button type="button" className={`bx-kpi-pill is-blue ${statusFilter === 'contacted' ? 'is-active' : ''}`} onClick={() => setStatusFilter('contacted')}>
          <span>{isAr ? 'قيد المتابعة' : 'Contacted'}</span>
          <strong dir="ltr">{counts.contacted}</strong>
        </button>
        <button type="button" className={`bx-kpi-pill is-emerald ${statusFilter === 'closed' ? 'is-active' : ''}`} onClick={() => setStatusFilter('closed')}>
          <span>{isAr ? 'مكتمل / مغلق' : 'Closed'}</span>
          <strong dir="ltr">{counts.closed}</strong>
        </button>
      </div>

      {/* Search, Source Filter & Sort Toolbar */}
      <div className="bx-toolbar">
        <div className="bx-search-wrap">
          <Search size={15} className="bx-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="bx-input bx-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? 'ابحث بالاسم أو البريد أو المشروع أو الصناعة...' : 'Search name, email, project, industry...'}
          />
        </div>

        <div className="bx-toolbar-controls">
          <select
            className="bx-select"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as 'all' | SourceTag)}
            aria-label={isAr ? 'تصفية حسب القسم' : 'Filter by division'}
          >
            <option value="all">{isAr ? `جميع الأقسام (${counts.all})` : `All Divisions (${counts.all})`}</option>
            <option value="tech">{isAr ? `التطوير والويب (${counts.tech})` : `WBIAS Development (${counts.tech})`}</option>
            <option value="marketing">{isAr ? `WBIAS Digital (${counts.marketing})` : `WBIAS Digital (${counts.marketing})`}</option>
            <option value="ai">{isAr ? `AI Studio (${counts.ai})` : `AI Studio (${counts.ai})`}</option>
            <option value="aiAssistant">{isAr ? `المساعد الذكي (${counts.aiAssistant})` : `AI Assistant (${counts.aiAssistant})`}</option>
          </select>

          <select
            className="bx-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label={isAr ? 'الترتيب' : 'Sort'}
          >
            <option value="newest">{isAr ? 'الأحدث أولاً' : 'Newest first'}</option>
            <option value="oldest">{isAr ? 'الأقدم أولاً' : 'Oldest first'}</option>
            <option value="name">{isAr ? 'الاسم (أ–ي)' : 'Name (A–Z)'}</option>
            <option value="status">{isAr ? 'الحالة' : 'Status'}</option>
          </select>
        </div>
      </div>

      {error && <div className="bx-notice-bar is-error">{error}</div>}

      {loading ? (
        <div className="bx-panel"><div className="bx-skeleton-chart" /></div>
      ) : paginatedLeads.length === 0 ? (
        <div className="bx-panel bx-empty-box">
          <Inbox size={26} />
          <p>{isAr ? 'لا توجد طلبات مطابقة للبحث أو التصفية الحالية.' : 'No leads match the current search or filters.'}</p>
        </div>
      ) : (
        <div className="bx-panel bx-panel-flush">
          <div className="bx-table-scroll">
            <table className="bx-table">
              <thead>
                <tr>
                  <th>{isAr ? 'العميل' : 'Client'}</th>
                  <th>{isAr ? 'التواصل' : 'Contact'}</th>
                  <th>{isAr ? 'الخدمة والقسم' : 'Service & Division'}</th>
                  <th>{isAr ? 'الميزانية' : 'Budget'}</th>
                  <th>{isAr ? 'التاريخ' : 'Date'}</th>
                  <th>{isAr ? 'الحالة' : 'Status'}</th>
                  <th aria-label="Details" />
                </tr>
              </thead>
              <tbody>
                {paginatedLeads.map((lead) => {
                  const tag = getLeadSourceTag(lead.projectType);
                  const isOpen = expanded === lead.id;
                  return (
                    <Fragment key={lead.id}>
                      <tr className={isOpen ? 'is-expanded' : ''}>
                        <td>
                          <strong className="bx-cell-strong">{lead.name}</strong>
                          <div className="bx-muted-xs">{lead.industry}</div>
                        </td>
                        <td>
                          <a href={`mailto:${lead.email}`} className="bx-link-sm" dir="ltr">
                            <Mail size={12} /> {lead.email}
                          </a>
                          {lead.phone && (
                            <div className="bx-muted-xs" dir="ltr">
                              <Phone size={11} style={{ display: 'inline', marginInlineEnd: 4 }} />
                              {lead.phone}
                            </div>
                          )}
                        </td>
                        <td>
                          <div className="bx-cell-flex">
                            {sourceBadge(tag)}
                            <span>{lead.projectType}</span>
                          </div>
                        </td>
                        <td className="bx-muted-xs">{lead.budget || '—'}</td>
                        <td className="bx-muted-xs" dir="ltr">
                          {new Date(lead.createdAt).toLocaleDateString(isAr ? 'ar-SA' : 'en-US')}
                        </td>
                        <td>
                          <select
                            className={`bx-status-select is-${lead.status}`}
                            value={lead.status}
                            disabled={updating === lead.id}
                            onChange={(e) => void updateLead(lead.id, e.target.value as Lead['status'])}
                            aria-label={`Status for ${lead.name}`}
                          >
                            <option value="new">{isAr ? 'جديد' : 'New'}</option>
                            <option value="contacted">{isAr ? 'قيد المتابعة' : 'Contacted'}</option>
                            <option value="closed">{isAr ? 'مكتمل / مغلق' : 'Closed'}</option>
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="bx-icon-btn"
                            onClick={() => toggleExpand(lead)}
                            aria-expanded={isOpen}
                            aria-label={isAr ? 'عرض التفاصيل' : 'Toggle details'}
                          >
                            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </button>
                        </td>
                      </tr>

                      {isOpen && (
                        <tr className="bx-detail-tr">
                          <td colSpan={7}>
                            <div className="bx-lead-detail">
                              <div className="bx-detail-col">
                                <span className="bx-detail-label">{isAr ? 'وصف المشروع / الهدف' : 'Project Goal & Brief'}</span>
                                <p className="bx-detail-text">{lead.goal}</p>
                              </div>
                              <div className="bx-detail-col">
                                <span className="bx-detail-label">{isAr ? 'ملاحظات الفريق الداخلية (تُحفظ في DB)' : 'Internal Team Notes (Saved to DB)'}</span>
                                <textarea
                                  className="bx-textarea"
                                  rows={3}
                                  value={noteDrafts[lead.id] ?? ''}
                                  onChange={(e) =>
                                    setNoteDrafts((prev) => ({ ...prev, [lead.id]: e.target.value }))
                                  }
                                  placeholder={isAr ? 'أضف ملاحظة متابعة أو خطوة قادمة...' : 'Add follow-up notes...'}
                                />
                                <div className="bx-detail-actions">
                                  <button
                                    type="button"
                                    className="bx-btn-primary"
                                    disabled={updating === lead.id}
                                    onClick={() =>
                                      void updateLead(lead.id, lead.status, noteDrafts[lead.id] ?? '')
                                    }
                                  >
                                    <Save size={13} />
                                    <span>{isAr ? 'حفظ الملاحظات' : 'Save Notes'}</span>
                                  </button>
                                  {savedNotice === lead.id && (
                                    <span className="bx-badge is-emerald">
                                      {isAr ? 'تم الحفظ' : 'Saved'}
                                    </span>
                                  )}
                                </div>
                              </div>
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

          {/* Pagination Footer */}
          <div className="bx-pagination">
            <div className="bx-muted-xs">
              {isAr
                ? `صفحة ${page} من ${totalPages} (${filteredLeads.length} نتيجة)`
                : `Page ${page} of ${totalPages} (${filteredLeads.length} results)`}
            </div>
            <div className="bx-page-btns">
              <select
                className="bx-select bx-select-sm"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                aria-label="Rows per page"
              >
                <option value={10}>10 / page</option>
                <option value={15}>15 / page</option>
                <option value={30}>30 / page</option>
                <option value={50}>50 / page</option>
              </select>
              <button
                type="button"
                className="bx-icon-btn"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="bx-icon-btn"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
