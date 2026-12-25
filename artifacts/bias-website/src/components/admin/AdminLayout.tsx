import { ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Layers,
  LogOut,
  Megaphone,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAdminAuth } from '@/lib/admin-auth';
import { useI18n } from '@/lib/i18n';

interface NavGroup {
  id: string;
  label: { ar: string; en: string };
  items: Array<{
    href: string;
    label: { ar: string; en: string };
    icon: typeof LayoutDashboard;
    accent?: 'orange' | 'cyan';
  }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'command',
    label: { ar: 'القيادة والتحليلات', en: 'Command & Analytics' },
    items: [
      { href: '/admin/dashboard', label: { ar: 'لوحة القيادة', en: 'Dashboard' }, icon: LayoutDashboard },
      { href: '/admin/analytics', label: { ar: 'تحليلات الموقع', en: 'Website Analytics' }, icon: BarChart3 },
    ],
  },
  {
    id: 'growth',
    label: { ar: 'العملاء والنمو', en: 'Requests & Growth' },
    items: [
      { href: '/admin/leads', label: { ar: 'الطلبات والاستشارات', en: 'Leads & Consultations' }, icon: Inbox },
      { href: '/admin/marketing', label: { ar: 'Bias Marketing', en: 'Bias Marketing' }, icon: Megaphone, accent: 'orange' },
    ],
  },
  {
    id: 'content',
    label: { ar: 'المحتوى والأصول', en: 'Content & Assets' },
    items: [
      { href: '/admin/portfolio', label: { ar: 'المشاريع والبورتفوليو', en: 'Portfolio / Projects' }, icon: Briefcase },
      { href: '/admin/blog', label: { ar: 'المدونة والمقالات', en: 'Blog / Articles' }, icon: BookOpen },
      { href: '/admin/pages', label: { ar: 'الصفحات والخدمات', en: 'Pages & Services' }, icon: Layers },
      { href: '/admin/media', label: { ar: 'مكتبة الوسائط', en: 'Media Library' }, icon: ImageIcon },
    ],
  },
  {
    id: 'platform',
    label: { ar: 'المنصة والحوكمة', en: 'Platform & Governance' },
    items: [
      { href: '/admin/ai-keys', label: { ar: 'مفاتيح AI Studio', en: 'AI Studio Keys' }, icon: KeyRound, accent: 'cyan' },
      { href: '/admin/users', label: { ar: 'المشرفون والصلاحيات', en: 'Admins & Roles' }, icon: ShieldCheck },
      { href: '/admin/system', label: { ar: 'السجل وSEO والنظام', en: 'Logs, SEO & System' }, icon: Activity },
    ],
  },
];

const SIDEBAR_STORAGE_KEY = 'bias_admin_sidebar_collapsed';

export function AdminLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAdminAuth();
  const { lang, setLang, isRTL } = useI18n();
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const currentNav = NAV_GROUPS.flatMap((g) => g.items).find(
    (item) => location === item.href || location.startsWith(`${item.href}/`),
  );

  const CollapseIcon = isRTL
    ? collapsed ? ChevronLeft : ChevronRight
    : collapsed ? ChevronRight : ChevronLeft;

  const renderNavContent = (isMobileDrawer = false) => (
    <>
      <div className="bx-brand-row">
        <Link href="/admin/dashboard" className="bx-brand" aria-label="WBias Control Center">
          <span className="bx-brand-mark">
            <img
              src={`${import.meta.env.BASE_URL}brand/wbias-mark.webp`}
              alt=""
              width={28}
              height={28}
              decoding="async"
            />
          </span>
          {(!collapsed || isMobileDrawer) && (
            <span className="bx-brand-text" dir="ltr">
              <strong>WBias</strong>
              <small>HQ</small>
            </span>
          )}
        </Link>
        {isMobileDrawer && (
          <button
            type="button"
            className="bx-icon-btn"
            onClick={() => setMobileOpen(false)}
            aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close navigation'}
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="bx-nav" aria-label={lang === 'ar' ? 'تنقل لوحة التحكم' : 'Admin navigation'}>
        {NAV_GROUPS.map((group) => (
          <div key={group.id} className="bx-nav-group">
            {(!collapsed || isMobileDrawer) && (
              <div className="bx-nav-group-label">{group.label[lang]}</div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = location === item.href || location.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`bx-nav-link ${active ? 'is-active' : ''} ${
                    item.accent === 'orange' ? 'is-orange' : item.accent === 'cyan' ? 'is-cyan' : ''
                  }`}
                  title={collapsed && !isMobileDrawer ? item.label[lang] : undefined}
                >
                  <span className="bx-nav-icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={2} />
                  </span>
                  {(!collapsed || isMobileDrawer) && <span className="bx-nav-label">{item.label[lang]}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="bx-sidebar-foot">
        {user && (
          <div className={`bx-user-card ${collapsed && !isMobileDrawer ? 'is-compact' : ''}`}>
            <span className="bx-user-avatar" aria-hidden="true">
              {user.name?.[0]?.toUpperCase() || 'A'}
            </span>
            {(!collapsed || isMobileDrawer) && (
              <div className="bx-user-meta">
                <strong>{user.name}</strong>
                <span className="bx-user-role">{user.role}</span>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          className="bx-logout-btn"
          onClick={logout}
          title={lang === 'ar' ? 'تسجيل الخروج' : 'Sign out'}
        >
          <LogOut size={16} aria-hidden="true" />
          {(!collapsed || isMobileDrawer) && (
            <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
          )}
        </button>
      </div>
    </>
  );

  return (
    <div className={`bx-shell ${collapsed ? 'is-collapsed' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Desktop Sidebar */}
      <aside className="bx-sidebar">
        {renderNavContent(false)}
        <button
          type="button"
          className="bx-collapse-toggle"
          onClick={toggleCollapsed}
          aria-label={collapsed ? (lang === 'ar' ? 'توسيع القائمة' : 'Expand sidebar') : (lang === 'ar' ? 'طي القائمة' : 'Collapse sidebar')}
        >
          <CollapseIcon size={14} />
        </button>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="bx-drawer-root" role="dialog" aria-modal="true">
          <div className="bx-drawer-backdrop" onClick={() => setMobileOpen(false)} />
          <aside className="bx-drawer-panel">{renderNavContent(true)}</aside>
        </div>
      )}

      {/* Main Column */}
      <div className="bx-main-col">
        <header className="bx-topbar">
          <div className="bx-topbar-start">
            <button
              type="button"
              className="bx-icon-btn bx-mobile-trigger"
              onClick={() => setMobileOpen(true)}
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
            >
              <Menu size={19} />
            </button>
            <div className="bx-breadcrumb">
              <span dir="ltr">WBias</span>
              <span className="bx-bc-sep">/</span>
              <strong>{currentNav ? currentNav.label[lang] : lang === 'ar' ? 'الإدارة' : 'Admin'}</strong>
            </div>
          </div>

          <div className="bx-topbar-end">
            <Link href="/" className="bx-top-pill" title={lang === 'ar' ? 'فتح الموقع العام' : 'Open live site'}>
              <ExternalLink size={13} aria-hidden="true" />
              <span>{lang === 'ar' ? 'الموقع العام' : 'Live Site'}</span>
            </Link>
            <button
              type="button"
              className="bx-top-pill"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe size={13} aria-hidden="true" />
              <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
            </button>
          </div>
        </header>

        <main className="bx-content">{children}</main>
      </div>
    </div>
  );
}

export function AdminPageHeader({
  title,
  subtitle,
  action,
  badge,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <div className="bx-page-head">
      <div className="bx-page-head-main">
        <div className="bx-page-title-row">
          <h1>{title}</h1>
          {badge}
        </div>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="bx-page-head-action">{action}</div>}
    </div>
  );
}
