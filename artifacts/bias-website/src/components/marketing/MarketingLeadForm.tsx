import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { useSubmitProjectRequest } from '@workspace/api-client-react';
import { useI18n } from '@/lib/i18n';
import {
  MARKETING_BUDGET_OPTIONS,
  MARKETING_CONTACT,
  MARKETING_SERVICES,
} from '@/data/marketingData';

interface MarketingLeadFormProps {
  defaultServiceSlug?: string;
  campaignTrackId?: string;
  compactHeader?: boolean;
  formId?: string;
}

export function MarketingLeadForm({
  defaultServiceSlug = 'marketing-strategy',
  campaignTrackId = 'growth',
  compactHeader = false,
  formId = 'marketing-form',
}: MarketingLeadFormProps) {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const { mutateAsync, isPending } = useSubmitProjectRequest();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceSlug, setServiceSlug] = useState(defaultServiceSlug);
  const [budget, setBudget] = useState('');
  const [contactMethod, setContactMethod] = useState<'whatsapp' | 'call'>('whatsapp');

  // Progressive disclosure optional fields
  const [showMore, setShowMore] = useState(false);
  const [city, setCity] = useState('');
  const [websiteOrSocial, setWebsiteOrSocial] = useState('');
  const [bestTime, setBestTime] = useState('');
  const [notes, setNotes] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedServiceName, setSubmittedServiceName] = useState('');

  useEffect(() => {
    if (defaultServiceSlug) {
      setServiceSlug(defaultServiceSlug);
    }
  }, [defaultServiceSlug]);

  const budgetOptions = MARKETING_BUDGET_OPTIONS[lang];

  const attribution = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    const parts: string[] = [`track=${campaignTrackId}`, `lang=${lang}`];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid'].forEach((key) => {
      const val = params.get(key);
      if (val) parts.push(`${key}=${val}`);
    });
    return parts.join(' | ');
  }, [campaignTrackId, lang]);

  const validateForm = (): string | null => {
    if (name.trim().length < 2) {
      return isAr ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      return isAr
        ? 'يرجى إدخال رقم هاتف أو واتساب صحيح (8 أرقام على الأقل).'
        : 'Please enter a valid phone or WhatsApp number (at least 8 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return isAr
        ? 'يرجى إدخال بريد إلكتروني صحيح لنتمكن من إرسال ملخص الاستشارة.'
        : 'Please enter a valid email address so we can send your confirmation.';
    }
    if (!company.trim()) {
      return isAr ? 'يرجى كتابة اسم الشركة أو المشروع.' : 'Please enter your company or brand name.';
    }
    if (!serviceSlug) {
      return isAr ? 'يرجى اختيار الخدمة التسويقية المطلوبة.' : 'Please select a marketing service.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const selectedService =
      MARKETING_SERVICES.find((s) => s.slug === serviceSlug) || MARKETING_SERVICES[0];
    const serviceLabel = `${selectedService.title.en} (${selectedService.title.ar})`;

    const goalParts: string[] = [];
    if (notes.trim()) {
      goalParts.push(notes.trim());
    } else {
      goalParts.push(
        isAr
          ? `طلب استشارة في خدمة: ${selectedService.title.ar}`
          : `Consultation request for: ${selectedService.title.en}`,
      );
    }
    goalParts.push(`Preferred Contact: ${contactMethod === 'whatsapp' ? 'WhatsApp' : 'Phone Call'}`);
    if (bestTime) goalParts.push(`Best Time: ${bestTime}`);
    if (websiteOrSocial.trim()) goalParts.push(`Website/Social: ${websiteOrSocial.trim()}`);
    if (attribution) goalParts.push(`Attribution: ${attribution}`);

    try {
      await mutateAsync({
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          projectType: `[Bias Marketing] ${serviceLabel}`,
          industry: city.trim() ? `${company.trim()} — ${city.trim()}` : company.trim(),
          budget: budget || undefined,
          goal: goalParts.join('\n'),
        },
      });
      setSubmittedServiceName(selectedService.title[lang]);
      setSubmitted(true);
    } catch {
      setErrorMessage(
        isAr
          ? 'تعذّر إرسال الطلب الآن. يرجى المحاولة مجدداً أو مراسلتنا مباشرة عبر واتساب.'
          : 'Could not submit your request right now. Please try again or reach us directly on WhatsApp.',
      );
    }
  };

  if (submitted) {
    const whatsappHref = `${MARKETING_CONTACT.whatsappUrl}?text=${encodeURIComponent(
      isAr
        ? `مرحباً فريق WBIAS Digital، أرسلت للتو طلب استشارة بخصوص (${submittedServiceName}) باسم ${name}.`
        : `Hello WBIAS Digital team, I just submitted a consultation request for (${submittedServiceName}) under ${name}.`,
    )}`;

    return (
      <div id={formId} className="bm-form-card" style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 107, 53, 0.14)',
            color: '#B83D12',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          <CheckCircle2 size={28} />
        </div>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#171717', marginBottom: '0.5rem' }}>
          {isAr ? 'تم استلام طلب الاستشارة بنجاح' : 'Consultation Request Received'}
        </h3>
        <p style={{ fontSize: '0.92rem', color: '#4D4D4D', maxWidth: 420, margin: '0 auto 1.5rem' }}>
          {isAr
            ? `شكراً ${name}. سيتواصل معك فريق WBIAS Digital بخصوص (${submittedServiceName}) خلال 24–48 ساعة عمل عبر ${
                contactMethod === 'whatsapp' ? 'واتساب' : 'الاتصال الهاتفي'
              }.`
            : `Thank you, ${name}. Our WBIAS Digital strategists will reach out regarding (${submittedServiceName}) within 24–48 business hours via ${
                contactMethod === 'whatsapp' ? 'WhatsApp' : 'phone call'
              }.`}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="bm-btn-primary">
            <MessageCircle size={17} />
            <span>{isAr ? 'متابعة فورية عبر واتساب' : 'Continue on WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setNotes('');
            }}
            className="bm-btn-secondary-light"
          >
            {isAr ? 'إرسال طلب آخر' : 'Submit Another Request'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id={formId} className="bm-form-card">
      {!compactHeader && (
        <div style={{ marginBottom: '1.35rem' }}>
          <span
            style={{
              display: 'block',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#B83D12',
              marginBottom: '0.35rem',
            }}
          >
            {isAr ? 'استشارة تسويقية مجانية' : 'Free Strategy Consultation'}
          </span>
          <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#171717', lineHeight: 1.25 }}>
            {isAr ? 'أخبرنا عن هدفك لنقترح المسار الأنسب' : 'Tell Us Your Goal for a Tailored Action Plan'}
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#4D4D4D', marginTop: '0.35rem' }}>
            {isAr
              ? 'بيانات أساسية سريعة — نراجع مشروعك ونتواصل معك خلال 24–48 ساعة عمل.'
              : 'Quick essentials below—we audit your footprint and reply within 24–48 business hours.'}
          </p>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.55rem',
            padding: '0.75rem 0.9rem',
            borderRadius: 10,
            backgroundColor: '#FEE2E2',
            border: '1px solid #FCA5A5',
            color: '#991B1B',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1rem',
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.85rem' }}>
          <div>
            <label htmlFor={`${formId}-name`} style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.35rem' }}>
              {isAr ? 'الاسم الكامل *' : 'Full Name *'}
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              className="bm-input"
              placeholder={isAr ? 'مثال: أحمد محمد' : 'e.g. Omar Hassan'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor={`${formId}-phone`} style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.35rem' }}>
              {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              dir="ltr"
              className="bm-input"
              placeholder="+20 100 000 0000 / +966 50..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor={`${formId}-email`} style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.35rem' }}>
              {isAr ? 'البريد الإلكتروني *' : 'Email *'}
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              dir="ltr"
              className="bm-input"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor={`${formId}-company`} style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.35rem' }}>
              {isAr ? 'اسم الشركة أو العلامة *' : 'Company / Brand Name *'}
            </label>
            <input
              id={`${formId}-company`}
              type="text"
              className="bm-input"
              placeholder={isAr ? 'شركة، متجر إلكتروني، أو مشروع' : 'Company, store, or venture'}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor={`${formId}-service`} style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.35rem' }}>
              {isAr ? 'الخدمة المطلوبة *' : 'Marketing Service *'}
            </label>
            <select
              id={`${formId}-service`}
              className="bm-select"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              required
            >
              {MARKETING_SERVICES.map((srv) => (
                <option key={srv.slug} value={srv.slug}>
                  {srv.index}. {srv.title[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${formId}-budget`} style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.35rem' }}>
              {isAr ? 'الميزانية التسويقية المتوقعة' : 'Estimated Budget'}
            </label>
            <select
              id={`${formId}-budget`}
              className="bm-select"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option value="">{isAr ? 'اختر النطاق المبدئي (اختياري)' : 'Select range (optional)'}</option>
              {budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferred Contact Channel */}
        <div style={{ marginTop: '0.95rem' }}>
          <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#171717', marginBottom: '0.4rem' }}>
            {isAr ? 'وسيلة التواصل المفضلة' : 'Preferred Contact Method'}
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            {[
              { id: 'whatsapp' as const, label: isAr ? 'تواصل عبر واتساب' : 'WhatsApp Message' },
              { id: 'call' as const, label: isAr ? 'اتصال هاتفي' : 'Phone Call' },
            ].map((item) => {
              const active = contactMethod === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setContactMethod(item.id)}
                  aria-pressed={active}
                  style={{
                    minHeight: 44,
                    borderRadius: 10,
                    border: active ? '2px solid #171717' : '1px solid rgba(23,23,23,0.18)',
                    backgroundColor: active ? '#171717' : '#FFFFFF',
                    color: active ? '#F5F5F5' : '#171717',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progressive Disclosure Optional Context */}
        <div style={{ marginTop: '0.95rem' }}>
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            aria-expanded={showMore}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'transparent',
              border: 'none',
              padding: '0.25rem 0',
              color: '#B83D12',
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {showMore ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            <span>
              {showMore
                ? isAr
                  ? 'إخفاء التفاصيل الإضافية'
                  : 'Hide optional details'
                : isAr
                  ? 'إضافة المدينة أو رابط الموقع أو ملاحظات الحملة (اختياري)'
                  : 'Add website link, city & campaign notes (optional)'}
            </span>
          </button>

          {showMore && (
            <div
              style={{
                marginTop: '0.75rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid rgba(23,23,23,0.1)',
                display: 'grid',
                gap: '0.8rem',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.8rem' }}>
                <div>
                  <label htmlFor={`${formId}-city`} style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#171717', marginBottom: '0.3rem' }}>
                    {isAr ? 'المدينة / السوق المستهدف' : 'City / Target Market'}
                  </label>
                  <input
                    id={`${formId}-city`}
                    type="text"
                    className="bm-input"
                    placeholder={isAr ? 'الرياض، القاهرة، دبي...' : 'Riyadh, Cairo, Dubai...'}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor={`${formId}-time`} style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#171717', marginBottom: '0.3rem' }}>
                    {isAr ? 'الوقت الأنسب للتواصل' : 'Best Time to Reach You'}
                  </label>
                  <select
                    id={`${formId}-time`}
                    className="bm-select"
                    value={bestTime}
                    onChange={(e) => setBestTime(e.target.value)}
                  >
                    <option value="">{isAr ? 'أي وقت خلال ساعات العمل' : 'Any business hours'}</option>
                    <option value="Morning (9AM-12PM)">{isAr ? 'صباحاً (9ص – 12م)' : 'Morning (9 AM – 12 PM)'}</option>
                    <option value="Afternoon (12PM-4PM)">{isAr ? 'ظهراً (12م – 4م)' : 'Afternoon (12 PM – 4 PM)'}</option>
                    <option value="Evening (4PM-8PM)">{isAr ? 'مساءً (4م – 8م)' : 'Evening (4 PM – 8 PM)'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor={`${formId}-url`} style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#171717', marginBottom: '0.3rem' }}>
                  {isAr ? 'رابط الموقع أو حساب التواصل' : 'Website or Social Profile URL'}
                </label>
                <input
                  id={`${formId}-url`}
                  type="text"
                  dir="ltr"
                  className="bm-input"
                  placeholder="https://example.com or @brand"
                  value={websiteOrSocial}
                  onChange={(e) => setWebsiteOrSocial(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor={`${formId}-notes`} style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#171717', marginBottom: '0.3rem' }}>
                  {isAr ? 'وصف مختصر للهدف أو التحدي الحالي' : 'Campaign Goal or Current Bottleneck'}
                </label>
                <textarea
                  id={`${formId}-notes`}
                  className="bm-textarea"
                  placeholder={
                    isAr
                      ? 'ما المنتج الذي تسوقه حالياً؟ وما الهدف الأساسي خلال التسعين يوماً القادمة؟'
                      : 'What offer are you promoting and what is your main 90-day goal?'
                  }
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="bm-btn-primary"
          disabled={isPending}
          style={{ width: '100%', marginTop: '1.15rem', minHeight: 48, fontSize: '0.96rem' }}
        >
          {isPending
            ? isAr
              ? 'جارٍ إرسال طلبك...'
              : 'Submitting Request...'
            : isAr
              ? 'احصل على استشارة وخطة مقترحة'
              : 'Request Marketing Consultation'}
        </button>

        <p style={{ fontSize: '0.76rem', color: '#4D4D4D', textAlign: 'center', marginTop: '0.7rem' }}>
          {isAr
            ? 'سرية تامة لبيانات مشروعك · بدون التزام مسبق · استجابة خلال 24–48 ساعة عمل'
            : 'Strict confidentiality · Zero obligation · Response within 24–48 business hours'}
        </p>
      </form>
    </div>
  );
}
