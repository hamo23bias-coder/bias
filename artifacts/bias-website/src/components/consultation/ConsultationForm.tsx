import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Gamepad2,
  Layers,
  Loader2,
  MessageCircle,
  Palette,
  RotateCcw,
  Send,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import { useSubmitProjectRequest } from '@workspace/api-client-react';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MagneticButton,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';
import {
  BUDGET_OPTIONS,
  GOAL_STARTERS,
  PROJECT_TYPE_OPTIONS,
  isValidEmail,
} from './consultationData';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  web: <Code2 size={17} strokeWidth={1.9} />,
  mobile: <Smartphone size={17} strokeWidth={1.9} />,
  ai: <Sparkles size={17} strokeWidth={1.9} />,
  agent: <Bot size={17} strokeWidth={1.9} />,
  data: <BarChart3 size={17} strokeWidth={1.9} />,
  automation: <Workflow size={17} strokeWidth={1.9} />,
  ux: <Palette size={17} strokeWidth={1.9} />,
  saas: <Layers size={17} strokeWidth={1.9} />,
  game: <Gamepad2 size={17} strokeWidth={1.9} />,
  other: <Wrench size={17} strokeWidth={1.9} />,
};

interface FormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  industry: string;
  budget: string;
  goal: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  industry: '',
  budget: '',
  goal: '',
};

export function ConsultationForm() {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const NextIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ id: number; projectType: string; email: string } | null>(null);
  const inFlightRef = useRef(false);

  const { mutateAsync, isPending } = useSubmitProjectRequest();

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.projectType.trim()) {
      nextErrors.projectType = isAr
        ? 'اختر نوع الخدمة أو المشروع أولاً.'
        : 'Please select a service or project type.';
    }
    if (form.goal.trim().length < 10) {
      nextErrors.goal = isAr
        ? 'اكتب وصفاً مختصراً لفكرتك أو التحدي (10 أحرف على الأقل).'
        : 'Please describe your idea or challenge briefly (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = isAr ? 'الاسم الكامل مطلوب.' : 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = isAr ? 'البريد الإلكتروني مطلوب.' : 'Please enter your email address.';
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = isAr
        ? 'يرجى إدخال بريد إلكتروني صحيح.'
        : 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isPending) return;

    if (step === 1) {
      handleContinue();
      return;
    }

    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!validateStep2()) return;

    inFlightRef.current = true;
    setSubmitError(null);

    try {
      const response = await mutateAsync({
        data: {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          projectType: form.projectType.trim(),
          industry: form.industry.trim(),
          budget: form.budget.trim() || undefined,
          goal: form.goal.trim(),
        },
      });
      setReceipt({
        id: response.id,
        projectType: response.projectType || form.projectType,
        email: response.email || form.email.trim(),
      });
    } catch {
      setSubmitError(
        isAr
          ? 'تعذّر إرسال الطلب في الوقت الحالي. يرجى التحقق من الاتصال والمحاولة مرة أخرى أو التواصل معنا مباشرة عبر واتساب.'
          : 'We could not submit your request right now. Please check your connection and try again, or message us directly on WhatsApp.',
      );
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
    setReceipt(null);
    setStep(1);
  };

  const appendStarter = (starter: string) => {
    const trimmed = form.goal.trim();
    const updated = trimmed ? `${trimmed}\n${starter}` : starter;
    updateField('goal', updated);
  };

  return (
    <SpotlightCard
      className="bct-form-shell"
      spotlightColor="rgba(0, 210, 255, 0.14)"
      enableTilt={false}
    >
      {receipt ? (
        <motion.div
          key="success"
          className="bct-success"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
        >
          <div className="bct-success-ring" aria-hidden="true">
            <CheckCircle2 size={34} strokeWidth={1.9} />
          </div>
          <div className="bct-success-ref" dir="ltr">
            REF #{receipt.id}
          </div>
          <h2 className="bct-success-title">{t('form_success_h3')}</h2>
          <p className="bct-success-desc">{t('form_success_p')}</p>

          <div className="bct-receipt-grid">
            <div>
              <span>{isAr ? 'الخدمة المختارة' : 'Selected Track'}</span>
              <strong>{receipt.projectType}</strong>
            </div>
            <div>
              <span>{isAr ? 'بريد التواصل' : 'Confirmation Email'}</span>
              <strong dir="ltr">{receipt.email}</strong>
            </div>
          </div>

          <div className="bct-success-actions">
            <a
              href="https://wa.me/249914700024"
              target="_blank"
              rel="noreferrer"
              className="bhx-btn bhx-btn--primary"
            >
              <MessageCircle size={16} />
              <span>{isAr ? 'متابعة سريعة عبر WhatsApp' : 'Fast Follow-up on WhatsApp'}</span>
            </a>
            <button
              type="button"
              className="bhx-btn bhx-btn--glass"
              onClick={handleReset}
            >
              <RotateCcw size={15} />
              <span>{isAr ? 'إرسال طلب جديد' : 'Submit Another Request'}</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Header & Step Progress Rail */}
          <div className="bct-form-head">
            <div>
              <h2 className="bct-form-title">{t('form_title')}</h2>
              <p className="bct-form-subtitle">{t('form_subtitle')}</p>
            </div>
            <div className="bct-step-badge" dir="ltr">
              {step} / 2
            </div>
          </div>

          <div className="bct-stepper" role="tablist" aria-label={isAr ? 'خطوات طلب الاستشارة' : 'Consultation steps'}>
            <button
              type="button"
              role="tab"
              aria-selected={step === 1}
              className={`bct-step-btn ${step === 1 ? 'is-active' : 'is-done'}`}
              onClick={() => setStep(1)}
            >
              <span className="bct-step-num">
                {step > 1 ? <Check size={13} strokeWidth={2.6} /> : '1'}
              </span>
              <span>{isAr ? 'نطاق المشروع' : 'Project Scope'}</span>
            </button>

            <span className="bct-step-line" aria-hidden="true">
              <motion.i
                animate={{ scaleX: step === 2 ? 1 : 0.35 }}
                transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              />
            </span>

            <button
              type="button"
              role="tab"
              aria-selected={step === 2}
              className={`bct-step-btn ${step === 2 ? 'is-active' : ''}`}
              onClick={() => {
                if (validateStep1()) setStep(2);
              }}
            >
              <span className="bct-step-num">2</span>
              <span>{isAr ? 'بيانات التواصل' : 'Contact Details'}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <AnimatePresence mode="wait" initial={false}>
              {step === 1 ? (
                <motion.div
                  key="step-1"
                  initial={prefersReduced ? false : { opacity: 0, x: isRTL ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRTL ? -14 : 14 }}
                  transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                  className="bct-step-pane"
                >
                  {/* Project Type Visual Picker */}
                  <div className="bct-field">
                    <label className="bct-label">
                      <span>{t('form_type')}</span>
                      <em className="bct-req">*</em>
                    </label>
                    <div className="bct-type-grid" role="radiogroup" aria-label={t('form_type')}>
                      {PROJECT_TYPE_OPTIONS.map((opt) => {
                        const val = isAr ? opt.valueAr : opt.valueEn;
                        const active = form.projectType === val;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            className={`bct-type-card ${active ? 'is-active' : ''}`}
                            onClick={() => updateField('projectType', val)}
                          >
                            <span className="bct-type-icon" aria-hidden="true">
                              {TYPE_ICONS[opt.id]}
                            </span>
                            <span className="bct-type-copy">
                              <strong>{val}</strong>
                              <small>{isAr ? opt.hintAr : opt.hintEn}</small>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.projectType && (
                      <p className="bct-field-error" role="alert">
                        <AlertCircle size={13} />
                        <span>{errors.projectType}</span>
                      </p>
                    )}
                  </div>

                  {/* Goal / Challenge Textarea */}
                  <div className="bct-field">
                    <div className="bct-label-row">
                      <label htmlFor="bct-goal" className="bct-label">
                        <span>{t('form_message')}</span>
                        <em className="bct-req">*</em>
                      </label>
                      <span className="bct-char-count" dir="ltr">
                        {form.goal.trim().length}
                      </span>
                    </div>
                    <textarea
                      id="bct-goal"
                      name="goal"
                      rows={4}
                      value={form.goal}
                      onChange={(e) => updateField('goal', e.target.value)}
                      placeholder={
                        isAr
                          ? 'اشرح لنا باختصار فكرة مشروعك، التحدي الذي تواجهه، أو النتيجة التي تطمح لتحقيقها...'
                          : 'Briefly share your project idea, the challenge you want to solve, or your target outcome...'
                      }
                      className={`bct-textarea ${errors.goal ? 'has-error' : ''}`}
                    />
                    <div className="bct-starter-chips">
                      {GOAL_STARTERS[lang].map((starter, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="bct-starter-chip"
                          onClick={() => appendStarter(starter)}
                        >
                          + {starter}
                        </button>
                      ))}
                    </div>
                    {errors.goal && (
                      <p className="bct-field-error" role="alert">
                        <AlertCircle size={13} />
                        <span>{errors.goal}</span>
                      </p>
                    )}
                  </div>

                  {/* Optional Budget Chips */}
                  <div className="bct-field">
                    <label className="bct-label">
                      <span>{t('form_budget')}</span>
                      <small className="bct-opt">{isAr ? '(اختياري)' : '(Optional)'}</small>
                    </label>
                    <div className="bct-budget-row">
                      {BUDGET_OPTIONS[lang].map((b) => {
                        const active = form.budget === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            className={`bct-budget-chip ${active ? 'is-active' : ''}`}
                            onClick={() => updateField('budget', active ? '' : b)}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Industry */}
                  <div className="bct-field">
                    <label htmlFor="bct-industry" className="bct-label">
                      <span>{t('form_industry')}</span>
                      <small className="bct-opt">{isAr ? '(اختياري)' : '(Optional)'}</small>
                    </label>
                    <input
                      id="bct-industry"
                      type="text"
                      name="industry"
                      value={form.industry}
                      onChange={(e) => updateField('industry', e.target.value)}
                      placeholder={isAr ? 'مثال: رعاية صحية، تجارة إلكترونية، تعليم...' : 'e.g. Healthcare, E-Commerce, Education...'}
                      className="bct-input"
                    />
                  </div>

                  <div className="bct-form-nav">
                    <MagneticButton className="bct-nav-cta-wrap">
                      <button
                        type="button"
                        className="bhx-btn bhx-btn--primary bct-submit-btn"
                        onClick={handleContinue}
                      >
                        <span>{isAr ? 'متابعة إلى بيانات التواصل' : 'Continue to Contact Info'}</span>
                        <NextIcon size={16} />
                      </button>
                    </MagneticButton>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step-2"
                  initial={prefersReduced ? false : { opacity: 0, x: isRTL ? -14 : 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRTL ? 14 : -14 }}
                  transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                  className="bct-step-pane"
                >
                  {/* Summary Chip of Step 1 */}
                  <div className="bct-summary-bar">
                    <div className="bct-summary-info">
                      <span className="bct-summary-tag">{form.projectType}</span>
                      {form.budget && <span className="bct-summary-meta">{form.budget}</span>}
                      {form.industry && <span className="bct-summary-meta">{form.industry}</span>}
                    </div>
                    <button
                      type="button"
                      className="bct-summary-edit"
                      onClick={() => setStep(1)}
                    >
                      {isAr ? 'تعديل' : 'Edit'}
                    </button>
                  </div>

                  <div className="bct-field-row">
                    <div className="bct-field">
                      <label htmlFor="bct-name" className="bct-label">
                        <span>{t('form_name')}</span>
                        <em className="bct-req">*</em>
                      </label>
                      <input
                        id="bct-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder={t('form_name_ph')}
                        className={`bct-input ${errors.name ? 'has-error' : ''}`}
                      />
                      {errors.name && (
                        <p className="bct-field-error" role="alert">
                          <AlertCircle size={13} />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="bct-field">
                      <label htmlFor="bct-email" className="bct-label">
                        <span>{t('form_email')}</span>
                        <em className="bct-req">*</em>
                      </label>
                      <input
                        id="bct-email"
                        type="email"
                        name="email"
                        dir="ltr"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="email@company.com"
                        className={`bct-input ${errors.email ? 'has-error' : ''}`}
                      />
                      {errors.email && (
                        <p className="bct-field-error" role="alert">
                          <AlertCircle size={13} />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bct-field">
                    <label htmlFor="bct-phone" className="bct-label">
                      <span>{t('form_phone')}</span>
                    </label>
                    <input
                      id="bct-phone"
                      type="tel"
                      name="phone"
                      dir="ltr"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder={t('form_phone_ph')}
                      className="bct-input"
                    />
                  </div>

                  {submitError && (
                    <div className="bct-error-banner" role="alert">
                      <AlertCircle size={18} />
                      <div>
                        <strong>{isAr ? 'تعذّر إرسال الطلب' : 'Submission Failed'}</strong>
                        <p>{submitError}</p>
                      </div>
                    </div>
                  )}

                  <div className="bct-form-nav bct-form-nav--split">
                    <button
                      type="button"
                      className="bhx-btn bhx-btn--glass"
                      onClick={() => setStep(1)}
                      disabled={isPending}
                    >
                      <BackIcon size={15} />
                      <span>{isAr ? 'السابق' : 'Back'}</span>
                    </button>

                    <MagneticButton className="bct-nav-cta-wrap">
                      <button
                        type="submit"
                        className="bhx-btn bhx-btn--primary bct-submit-btn"
                        disabled={isPending}
                      >
                        {isPending ? (
                          <>
                            <Loader2 size={16} className="bct-spinner" />
                            <span>{isAr ? 'جاري إرسال الطلب...' : 'Sending Request...'}</span>
                          </>
                        ) : (
                          <>
                            <Send size={15} strokeWidth={2.2} className="bhx-btn-icon" />
                            <span>{t('form_submit')}</span>
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </>
      )}
    </SpotlightCard>
  );
}
