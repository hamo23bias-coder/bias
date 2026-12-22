import { useEffect, useMemo, useState, FormEvent } from 'react';
import { BookOpen, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { AdminLayout, AdminPageHeader } from '@/components/admin/AdminLayout';
import { api } from '@/lib/admin-api';
import { useI18n } from '@/lib/i18n';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl?: string | null;
  author: string;
  tags: string[];
  published: boolean;
  publishedAt?: string | null;
  createdAt: string;
}

interface FormState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  author: string;
  tags: string;
  published: boolean;
}

const EMPTY: FormState = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImageUrl: '',
  author: 'Bias Tech',
  tags: '',
  published: false,
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-_]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function AdminBlog() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchPosts = () =>
    api
      .get<BlogPost[]>('/admin/blog')
      .then(setPosts)
      .catch((err) => setError(err instanceof Error ? err.message : 'Error'))
      .finally(() => setLoading(false));

  useEffect(() => {
    void fetchPosts();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (statusFilter === 'published' && !p.published) return false;
      if (statusFilter === 'draft' && p.published) return false;
      if (q) {
        const hay = `${p.title} ${p.slug} ${p.author} ${(p.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, search, statusFilter]);

  const openNew = () => {
    setForm(EMPTY);
    setEditId(null);
    setShowForm(true);
    setError('');
  };

  const openEdit = (p: BlogPost) => {
    setForm({
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      coverImageUrl: p.coverImageUrl ?? '',
      author: p.author,
      tags: (p.tags || []).join(', '),
      published: p.published,
    });
    setEditId(p.id);
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const body = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
        coverImageUrl: form.coverImageUrl.trim() || null,
        author: form.author.trim(),
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        published: form.published,
      };
      if (editId) {
        await api.put(`/admin/blog/${editId}`, body);
      } else {
        await api.post('/admin/blog', body);
      }
      await fetchPosts();
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : isAr ? 'حدث خطأ' : 'Failed to save article');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(isAr ? 'هل أنت متأكد من حذف هذا المقال؟' : 'Delete this article?')) return;
    try {
      await api.delete(`/admin/blog/${id}`);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const publishedCount = posts.filter((p) => p.published).length;

  return (
    <AdminLayout>
      <AdminPageHeader
        title={isAr ? 'إدارة المدونة والمقالات' : 'Blog / Articles'}
        subtitle={
          isAr
            ? `${publishedCount} منشور · ${posts.length - publishedCount} مسودة`
            : `${publishedCount} published · ${posts.length - publishedCount} drafts`
        }
        action={
          <button type="button" className="bx-btn-primary" onClick={openNew}>
            <Plus size={15} />
            <span>{isAr ? 'مقال جديد' : 'New Article'}</span>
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
            placeholder={isAr ? 'ابحث بالعنوان أو الكاتب أو الـ slug...' : 'Search title, author, slug...'}
          />
        </div>
        <select
          className="bx-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
        >
          <option value="all">{isAr ? `الكل (${posts.length})` : `All (${posts.length})`}</option>
          <option value="published">{isAr ? `منشور (${publishedCount})` : `Published (${publishedCount})`}</option>
          <option value="draft">{isAr ? `مسودة (${posts.length - publishedCount})` : `Draft (${posts.length - publishedCount})`}</option>
        </select>
      </div>

      {error && !showForm && <div className="bx-notice-bar is-error">{error}</div>}

      {showForm && (
        <div className="bx-modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bx-modal bx-modal-lg" role="dialog" aria-modal="true">
            <div className="bx-modal-head">
              <h2>{editId ? (isAr ? 'تعديل المقال' : 'Edit Article') : (isAr ? 'مقال جديد' : 'New Article')}</h2>
              <button type="button" className="bx-icon-btn" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            {error && <div className="bx-notice-bar is-error">{error}</div>}
            <form onSubmit={handleSubmit} className="bx-form">
              <div className="bx-form-grid">
                <label className="bx-field">
                  <span>{isAr ? 'العنوان *' : 'Title *'}</span>
                  <input
                    className="bx-input"
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title,
                        ...(!editId ? { slug: slugify(title) } : {}),
                      }));
                    }}
                    required
                  />
                </label>
                <label className="bx-field">
                  <span>Slug (a-z, 0-9, -) *</span>
                  <input
                    className="bx-input"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    required
                    dir="ltr"
                  />
                </label>
              </div>
              <label className="bx-field">
                <span>{isAr ? 'المقتطف' : 'Excerpt'}</span>
                <textarea className="bx-textarea" rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
              </label>
              <label className="bx-field">
                <span>{isAr ? 'المحتوى *' : 'Content *'}</span>
                <textarea className="bx-textarea" rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
              </label>
              <div className="bx-form-grid">
                <label className="bx-field">
                  <span>{isAr ? 'الكاتب *' : 'Author *'}</span>
                  <input className="bx-input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required />
                </label>
                <label className="bx-field">
                  <span>{isAr ? 'الوسوم (مفصولة بفاصلة)' : 'Tags (comma-separated)'}</span>
                  <input className="bx-input" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} dir="ltr" placeholder="AI, Tech" />
                </label>
              </div>
              <label className="bx-field">
                <span>{isAr ? 'رابط صورة الغلاف (اختياري)' : 'Cover Image URL (optional)'}</span>
                <input className="bx-input" type="url" value={form.coverImageUrl} onChange={(e) => setForm({ ...form, coverImageUrl: e.target.value })} dir="ltr" placeholder="https://..." />
              </label>
              <label className="bx-checkbox">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
                <span>{isAr ? 'نشر المقال مباشرة' : 'Publish article'}</span>
              </label>
              <div className="bx-modal-foot">
                <button type="button" className="bx-btn-secondary" onClick={() => setShowForm(false)}>{isAr ? 'إلغاء' : 'Cancel'}</button>
                <button type="submit" className="bx-btn-primary" disabled={saving}>
                  {saving ? (isAr ? 'جاري الحفظ...' : 'Saving...') : editId ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'إنشاء المقال' : 'Create Article')}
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
          <BookOpen size={26} />
          <p>{isAr ? 'لا توجد مقالات مطابقة حالياً.' : 'No matching blog articles.'}</p>
        </div>
      ) : (
        <div className="bx-panel bx-panel-flush">
          <div className="bx-table-scroll">
            <table className="bx-table">
              <thead>
                <tr>
                  <th>{isAr ? 'العنوان' : 'Title'}</th>
                  <th>{isAr ? 'الكاتب' : 'Author'}</th>
                  <th>{isAr ? 'الحالة' : 'Status'}</th>
                  <th>{isAr ? 'التاريخ' : 'Date'}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <strong className="bx-cell-strong">{post.title}</strong>
                      <div className="bx-muted-xs" dir="ltr">/{post.slug}</div>
                    </td>
                    <td>{post.author}</td>
                    <td>
                      <span className={`bx-badge ${post.published ? 'is-emerald' : 'is-amber'}`}>
                        {post.published ? (isAr ? 'منشور' : 'Published') : (isAr ? 'مسودة' : 'Draft')}
                      </span>
                    </td>
                    <td className="bx-muted-xs" dir="ltr">
                      {new Date(post.createdAt).toLocaleDateString(isAr ? 'ar-SA' : 'en-US')}
                    </td>
                    <td>
                      <div className="bx-row-actions">
                        <button type="button" className="bx-btn-secondary bx-btn-sm" onClick={() => openEdit(post)}>
                          <Pencil size={13} />
                        </button>
                        <button type="button" className="bx-btn-danger bx-btn-sm" onClick={() => void handleDelete(post.id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
