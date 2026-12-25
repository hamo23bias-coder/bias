import { useState, useEffect, FormEvent } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, ArrowRight, Globe, Lock, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '@/lib/admin-auth';
import { useI18n } from '@/lib/i18n';

export default function AdminLogin() {
  const { login, user, loading } = useAdminAuth();
  const { lang, setLang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const [, navigate] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate('/admin/dashboard');
  }, [user, loading, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setPending(true);
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : isAr ? 'حدث خطأ أثناء تسجيل الدخول' : 'Sign-in failed',
      );
    } finally {
      setPending(false);
    }
  };

  if (loading) {
    return (
      <div className="bx-login-shell">
        <div className="adm-loading-spinner" />
      </div>
    );
  }

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="bx-login-shell" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="bx-login-orb bx-login-orb-1" aria-hidden="true" />
      <div className="bx-login-orb bx-login-orb-2" aria-hidden="true" />

      <div className="bx-login-topbar">
        <Link href="/" className="bx-top-pill">
          <BackIcon size={14} />
          <span>{isAr ? 'العودة للموقع' : 'Back to Site'}</span>
        </Link>
        <button
          type="button"
          className="bx-top-pill"
          onClick={() => setLang(isAr ? 'en' : 'ar')}
        >
          <Globe size={13} />
          <span>{isAr ? 'EN' : 'العربية'}</span>
        </button>
      </div>

      <form className="bx-login-card" onSubmit={handleSubmit}>
        <div className="bx-login-brand">
          <img
            src={`${import.meta.env.BASE_URL}brand/wbias-lockup.webp`}
            alt={isAr ? 'شعار WBIAS الرسمي' : 'WBIAS Official Logo'}
            width={132}
            height={113}
            decoding="async"
            className="bx-login-lockup"
          />
          <span className="bx-brand-text" dir="ltr">
            <small>HQ</small>
          </span>
        </div>

        <h1>{isAr ? 'مركز قيادة الإدارة' : 'Admin Control Center'}</h1>
        <p className="bx-login-sub">
          {isAr
            ? 'جلسة محمية بـ HttpOnly Secure Cookie — لا يتم تخزين أي توكن في المتصفح.'
            : 'Protected via HttpOnly Secure Cookie session — zero tokens stored in localStorage.'}
        </p>

        {error && <div className="bx-notice-bar is-error">{error}</div>}

        <label className="bx-field">
          <span>{isAr ? 'البريد الإلكتروني' : 'Email Address'}</span>
          <input
            id="email"
            type="email"
            className="bx-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@wbias.com"
            required
            autoComplete="email"
            dir="ltr"
          />
        </label>

        <label className="bx-field">
          <span>{isAr ? 'كلمة المرور' : 'Password'}</span>
          <input
            id="password"
            type="password"
            className="bx-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
            dir="ltr"
          />
        </label>

        <button type="submit" className="bx-btn-primary bx-login-submit" disabled={pending}>
          <Lock size={15} />
          <span>{pending ? (isAr ? 'جاري التحقق...' : 'Verifying...') : (isAr ? 'تسجيل الدخول الآمن' : 'Sign In Securely')}</span>
        </button>

        <div className="bx-login-foot">
          <ShieldCheck size={14} />
          <span>{isAr ? 'وصول مقتصر على الحسابات المصرح لها' : 'Restricted to authorized administrators'}</span>
        </div>
      </form>
    </div>
  );
}
