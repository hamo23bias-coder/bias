import { useState } from 'react';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useSubmitProjectRequest } from '@workspace/api-client-react';

export default function StartProject() {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', projectType: '', industry: '', budget: '', goal: '',
  });

  const { mutateAsync, isPending } = useSubmitProjectRequest();

  const projectTypes = isAr
    ? ['تطبيق ويب', 'تطبيق جوال', 'حل ذكاء اصطناعي', 'وكيل AI', 'تحليل بيانات', 'أتمتة أعمال', 'تصميم UI/UX', 'تطوير لعبة', 'نظام SaaS', 'أخرى']
    : ['Web Application', 'Mobile Application', 'AI Solution', 'AI Agent', 'Data Analytics', 'Business Automation', 'UI/UX Design', 'Game Development', 'SaaS System', 'Other'];

  const budgets = isAr
    ? ['أقل من $5,000', '$5,000 - $15,000', '$15,000 - $50,000', 'أكثر من $50,000', 'لم أحدد بعد']
    : ['Under $5,000', '$5,000 - $15,000', '$15,000 - $50,000', 'Over $50,000', 'Not yet decided'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutateAsync({
        data: {
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          projectType: form.projectType,
          industry: form.industry,
          budget: form.budget || undefined,
          goal: form.goal,
        },
      });
      setSubmitted(true);
    } catch {
      alert(isAr ? 'حدث خطأ، يرجى المحاولة مرة أخرى.' : 'An error occurred, please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contacts = [
    {
      icon: <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
      label: t('cc_email'), value: 'hamo23bias@gmail.com', href: 'mailto:hamo23bias@gmail.com',
    },
    {
      icon: <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
      label: t('cc_whatsapp'), value: '+249914700024', href: 'https://wa.me/249914700024',
    },
    {
      icon: <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>,
      label: 'GitHub', value: 'github.com/hamo23bias-coder', href: 'https://github.com/hamo23bias-coder',
    },
  ];

  return (
    <Layout>
      <section className="b-section" style={{ background: 'var(--navy-900)', paddingTop: '10rem' }}>
        <div className="b-container">
          <div className="b-sec-eyebrow">{t('start_eyebrow')}</div>
          <h1 className="b-sec-title">{t('start_title')}</h1>

          <div className="b-contact-wrap">
            {/* Left: contact info */}
            <div>
              <p className="b-contact-intro">{t('start_subtitle')}</p>

              {contacts.map((c, i) => (
                <a key={i} href={c.href} target="_blank" rel="noreferrer" className="b-contact-card">
                  <div className="b-cc-icon">{c.icon}</div>
                  <div>
                    <div className="b-cc-label">{c.label}</div>
                    <div className="b-cc-value">{c.value}</div>
                  </div>
                </a>
              ))}

              {/* Value props */}
              <div style={{ marginTop: '2rem' }}>
                {[
                  { icon: '⚡', text: isAr ? 'رد خلال 48 ساعة عمل' : 'Response within 48 business hours' },
                  { icon: '🔒', text: isAr ? 'سرية تامة لمشروعكم' : 'Full project confidentiality' },
                  { icon: '🎯', text: isAr ? 'خطة عمل مخصصة ومجانية' : 'Free custom action plan' },
                ].map((v, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.7rem 0', borderBottom: i < 2 ? '1px solid var(--b-border)' : 'none' }}>
                    <span style={{ fontSize: '1.2rem' }}>{v.icon}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--muted-light)', fontWeight: 500 }}>{v.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="b-form-col">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ width: 56, height: 56, background: 'var(--green-dim)', border: '1px solid var(--green-border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                    <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'var(--green)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-bright)', marginBottom: '0.4rem' }}>{t('form_success_h3')}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted-light)', lineHeight: 1.7 }}>{t('form_success_p')}</p>
                </div>
              ) : (
                <>
                  <div className="b-form-title">{t('form_title')}</div>
                  <div className="b-form-subtitle">{t('form_subtitle')}</div>
                  <form onSubmit={handleSubmit}>
                    <div className="b-form-row">
                      <div className="b-fg">
                        <label>{t('form_name')}</label>
                        <input type="text" name="name" placeholder={t('form_name_ph')} required value={form.name} onChange={handleChange} />
                      </div>
                      <div className="b-fg">
                        <label>{t('form_email')}</label>
                        <input type="text" name="email" placeholder="email@company.com" required value={form.email} onChange={handleChange} />
                      </div>
                    </div>
                    <div className="b-form-row">
                      <div className="b-fg">
                        <label>{t('form_phone')}</label>
                        <input type="text" name="phone" placeholder={t('form_phone_ph')} value={form.phone} onChange={handleChange} />
                      </div>
                      <div className="b-fg">
                        <label>{t('form_type')}</label>
                        <select name="projectType" required value={form.projectType} onChange={handleChange}>
                          <option value="">{isAr ? 'اختر نوع المشروع' : 'Select project type'}</option>
                          {projectTypes.map(pt => <option key={pt} value={pt}>{pt}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="b-form-row">
                      <div className="b-fg">
                        <label>{t('form_industry')}</label>
                        <input type="text" name="industry" placeholder={isAr ? 'مثال: رعاية صحية، تعليم...' : 'e.g. Healthcare, Education...'} value={form.industry} onChange={handleChange} />
                      </div>
                      <div className="b-fg">
                        <label>{t('form_budget')}</label>
                        <select name="budget" value={form.budget} onChange={handleChange}>
                          <option value="">{isAr ? 'اختر الميزانية' : 'Select budget'}</option>
                          {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="b-fg">
                      <label>{t('form_message')}</label>
                      <textarea name="goal" placeholder={t('form_msg_ph')} required value={form.goal} onChange={handleChange} />
                    </div>
                    <button type="submit" className="b-form-submit" disabled={isPending}>
                      {isPending ? (isAr ? 'جاري الإرسال...' : 'Sending...') : t('form_submit')}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
