import { useEffect, useMemo, useState, FormEvent } from 'react';
import { Briefcase, Pencil, Plus, Search, Star, Trash2, X } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

// Aligned 100% with @workspace/db portfolioItemsTable & @workspace/api-zod
interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  imageUrl: string;
  featured: boolean;
  clientName?: string | null;
  year?: number | null;
  createdAt: string;
}

interface FormState {
  title: string;
  description: string;
  category: string;
  tags: string;
  imageUrl: string;
  featured: boolean;
  clientName: string;
  year: string;
}

const EMPTY: FormState = {
  title: '',
  description: '',
  category: 'web',
  tags: '',
  imageUrl: '',
  featured: false,
  clientName: '',
  year: String(new Date().getFullYear()),
};

export default function AdminPortfolio() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchItems = () =>
    api
      .get<PortfolioItem[]>('/portfolio')
      .then(setItems)
      .catch((err) => setError(err instanceof Error ? err.message : 'Error'))
      .finally(() => setLoading(false));

  useEffect(() => {
    void fetchItems();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.description} ${item.clientName ?? ''} ${(item.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, catFilter]);

  const openNew = () => {
    setForm(EMPTY);
    setEditId(null);
    setShowForm(true);
    setError('');
  };

  const openEdit = (item: PortfolioItem) => {
    setForm({
      title: item.title,
      description: item.description,
      category: item.category,
      tags: (item.tags || []).join(', '),
      imageUrl: item.imageUrl || '',
      featured: item.featured,
      clientName: item.clientName ?? '',
      year: item.year ? String(item.year) : '',
    });
    setEditId(item.id);
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const yearNum = form.year.trim() ? Number(form.year.trim()) : null;
      const body = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        imageUrl: form.imageUrl.trim(),
        featured: form.featured,
        clientName: form.clientName.trim() || null,
        year: yearNum && Number.isFinite(yearNum) ? yearNum : null,
      };
      if (editId) {
        await api.put(`/admin/portfolio/${editId}`, body);
      } else {
        await api.post('/admin/portfolio', body);
      }
      await fetchItems();
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'حدث خطأ' : 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(isAr ? 'هل أنت متأكد من حذف هذا المشروع؟' : 'Delete this project?')) return;
    try {
      await api.delete(`/admin/portfolio/${id}`);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'إدارة المشاريع والبورتفوليو' : 'Portfolio / Projects'}
        subtitle={
          isAr
            ? `${items.length} مشروع مسجل في قاعدة البيانات (${items.filter((i) => i.featured).length} مميز)`
            : `${items.length} projects in database (${items.filter((i) => i.featured).length} featured)`
        }
        action={
          <button type="button" className="bx-btn-primary" onClick={openNew}>
            <Plus size={15} />
            <span>{isAr ? 'مشروع جديد' : 'New Project'}</span>
          </button>
        }
      />

      <div className="bx-toolbar">
        <div className="bx-search-wrap">
          <Search size={15} className="bx-search-icon" />
          <input
            type="search"
            className="bx-input bx-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? 'ابحث في المشاريع...' : 'Search projects...'}
          />
        </div>
        <select className="bx-select" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
          <option value="all">{isAr ? 'كل التصنيفات' : 'All Categories'}</option>
          <option value="web">{isAr ? 'تطبيق ويب' : 'Web'}</option>
          <option value="mobile">{isAr ? 'تطبيق جوال' : 'Mobile'}</option>
          <option value="ai">{isAr ? 'ذكاء اصطناعي' : 'AI'}</option>
          <option value="design">{isAr ? 'تصميم' : 'Design'}</option>
          <option value="other">{isAr ? 'أخرى' : 'Other'}</option>
        </select>
      </div>

      {error && !showForm && <div className="bx-notice-bar is-error">{error}</div>}

      {showForm && (
        <div className="bx-modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bx-modal" role="dialog" aria-modal="true">
            <div className="bx-modal-head">
              <h2>{editId ? (isAr ? 'تعديل المشروع' : 'Edit Project') : (isAr ? 'مشروع جديد' : 'New Project')}</h2>
              <button type="button" className="bx-icon-btn" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            {error && <div className="bx-notice-bar is-error">{error}</div>}
            <form onSubmit={handleSubmit} className="bx-form">
              <div className="bx-form-grid">
                <label className="bx-field">
                  <span>{isAr ? 'اسم المشروع *' : 'Title *'}</span>
                  <input className="bx-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </label>
                <label className="bx-field">
                  <span>{isAr ? 'التصنيف' : 'Category'}</span>
                  <select className="bx-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="web">{isAr ? 'تطبيق ويب' : 'Web'}</option>
                    <option value="mobile">{isAr ? 'تطبيق جوال' : 'Mobile'}</option>
                    <option value="ai">{isAr ? 'ذكاء اصطناعي' : 'AI'}</option>
                    <option value="design">{isAr ? 'تصميم' : 'Design'}</option>
                    <option value="other">{isAr ? 'أخرى' : 'Other'}</option>
                  </select>
                </label>
              </div>
              <label className="bx-field">
                <span>{isAr ? 'الوصف *' : 'Description *'}</span>
                <textarea className="bx-textarea" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
              </label>
              <div className="bx-form-grid">
                <label className="bx-field">
                  <span>{isAr ? 'اسم العميل' : 'Client Name'}</span>
                  <input className="bx-input" value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} />
                </label>
                <label className="bx-field">
                  <span>{isAr ? 'السنة' : 'Year'}</span>
                  <input className="bx-input" type="number" min={2000} max={2100} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} dir="ltr" />
                </label>
              </div>
              <label className="bx-field">
                <span>{isAr ? 'رابط الصورة' : 'Image URL'}</span>
                <input className="bx-input" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." dir="ltr" />
              </label>
              <label className="bx-field">
                <span>{isAr ? 'الوسوم (مفصولة بفاصلة)' : 'Tags (comma-separated)'}</span>
                <input className="bx-input" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="React, AI, Node.js" dir="ltr" />
              </label>
              <label className="bx-checkbox">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                <span>{isAr ? 'تمييز المشروع في المعرض' : 'Mark as featured project'}</span>
              </label>
              <div className="bx-modal-foot">
                <button type="button" className="bx-btn-secondary" onClick={() => setShowForm(false)}>{isAr ? 'إلغاء' : 'Cancel'}</button>
                <button type="submit" className="bx-btn-primary" disabled={saving}>
                  {saving ? (isAr ? 'جاري الحفظ...' : 'Saving...') : editId ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'إضافة المشروع' : 'Create Project')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="bx-panel"><div className="bx-skeleton-chart" /></div>
      ) : filtered.length === 0 ? (
        <div className="bx-panel bx-empty-box">
          <Briefcase size={26} />
          <p>{isAr ? 'لا توجد مشاريع مطابقة حالياً.' : 'No matching portfolio projects.'}</p>
        </div>
      ) : (
        <div className="bx-cards-grid">
          {filtered.map((item) => (
            <article key={item.id} className="bx-media-card">
              <div className="bx-media-thumb">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.title} loading="lazy" />
                ) : (
                  <Briefcase size={28} />
                )}
                {item.featured && (
                  <span className="bx-float-badge is-amber"><Star size={11} /> {isAr ? 'مميز' : 'Featured'}</span>
                )}
              </div>
              <div className="bx-media-body">
                <div className="bx-cell-flex">
                  <span className="bx-div-pill is-tech">{item.category}</span>
                  {item.year && <span className="bx-muted-xs" dir="ltr">{item.year}</span>}
                </div>
                <h3>{item.title}</h3>
                {item.clientName && <div className="bx-muted-xs">{item.clientName}</div>}
                <p>{item.description}</p>
                {item.tags?.length > 0 && (
                  <div className="bx-tag-row">
                    {item.tags.slice(0, 4).map((t) => (
                      <span key={t} className="bx-tag" dir="ltr">{t}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="bx-media-actions">
                <button type="button" className="bx-btn-secondary bx-btn-sm" onClick={() => openEdit(item)}>
                  <Pencil size={13} /> {isAr ? 'تعديل' : 'Edit'}
                </button>
                <button type="button" className="bx-btn-danger bx-btn-sm" onClick={() => void handleDelete(item.id)}>
                  <Trash2 size={13} /> {isAr ? 'حذف' : 'Delete'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
