import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  Code2,
  Mail,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MaskedRevealText,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';
import { ConsultationForm } from '@/components/consultation/ConsultationForm';
import { NEXT_STEPS } from '@/components/consultation/consultationData';

export default function StartProject() {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const contacts = [
    {
      icon: <Mail size={18} strokeWidth={1.9} />,
      label: t('cc_email'),
      value: 'contact@wbias.com',
      href: 'mailto:contact@wbias.com',
    },
    {
      icon: <MessageCircle size={18} strokeWidth={1.9} />,
      label: t('cc_whatsapp'),
      value: '+20 113 422 3595',
      href: 'https://wa.me/201134223595',
    },
    {
      icon: <PhoneCall size={18} strokeWidth={1.9} />,
      label: isAr ? 'اتصال مباشر' : 'Direct Call',
      value: '+20 113 422 3595',
      href: 'tel:+201134223595',
    },
    {
      icon: <Code2 size={18} strokeWidth={1.9} />,
      label: 'GitHub',
      value: 'github.com/hamo23bias-coder',
      href: 'https://github.com/hamo23bias-coder',
    },
  ];

  const guarantees = [
    {
      icon: <Clock size={17} strokeWidth={1.9} />,
      text: isAr ? 'رد خلال 48 ساعة عمل' : 'Response within 48 business hours',
    },
    {
      icon: <ShieldCheck size={17} strokeWidth={1.9} />,
      text: isAr ? 'سرية تامة لمشروعكم' : 'Full project confidentiality',
    },
    {
      icon: <Target size={17} strokeWidth={1.9} />,
      text: isAr ? 'خطة عمل مخصصة ومجانية' : 'Free custom action plan',
    },
  ];

  return (
    <Layout>
      <section className="bct-page" aria-label={t('start_eyebrow')}>
        {/* Atmospheric navy & neon-cyan backdrop matching approved Bias pages */}
        <div className="bct-bg" aria-hidden="true">
          <div className="bct-streak bct-streak--1" />
          <div className="bct-streak bct-streak--2" />
          <div className="bct-glow bct-glow--1" />
          <div className="bct-glow bct-glow--2" />
          <div className="bct-grid-bg" />
        </div>

        <div className="bct-container">
          {/* ── CONSULTATION HERO HEADER ── */}
          <motion.header
            className="bct-hero"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <div className="bct-eyebrow">
              <span className="bct-eyebrow-dot" />
              <span>{t('start_eyebrow')}</span>
            </div>

            <h1 className="bct-hero-title">
              <MaskedRevealText as="span" delay={0.05}>
                {isAr ? 'لنحوّل فكرتك إلى ' : "Let's Turn Your Idea Into "}
              </MaskedRevealText>
              <MaskedRevealText as="span" delay={0.14}>
                <span className="bct-title-accent">
                  {isAr ? 'خطة عمل واضحة.' : 'A Clear Build Plan.'}
                </span>
              </MaskedRevealText>
            </h1>

            <p className="bct-hero-desc">{t('start_subtitle')}</p>

            {/* Trust Guarantee Pills */}
            <div className="bct-guarantees">
              {guarantees.map((g, idx) => (
                <div key={idx} className="bct-guarantee-pill">
                  <span className="bct-guarantee-icon" aria-hidden="true">
                    {g.icon}
                  </span>
                  <span>{g.text}</span>
                </div>
              ))}
            </div>
          </motion.header>

          {/* ── SPLIT CONVERSION WORKSPACE ── */}
          <div className="bct-workspace">
            {/* Primary Guided 2-Step Form */}
            <motion.div
              className="bct-main-col"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.1, ease: EASE_PREMIUM }}
            >
              <ConsultationForm />
            </motion.div>

            {/* Companion Trust & Direct Contact Column */}
            <motion.aside
              className="bct-side-col"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.18, ease: EASE_PREMIUM }}
            >
              {/* What Happens Next */}
              <SpotlightCard
                className="bct-side-card"
                spotlightColor="rgba(0, 210, 255, 0.14)"
                enableTilt={false}
              >
                <div className="bct-side-kicker">
                  <span>{isAr ? 'ماذا يحدث بعد الإرسال؟' : 'What Happens Next'}</span>
                </div>
                <ol className="bct-next-list">
                  {NEXT_STEPS.map((st) => (
                    <li key={st.num}>
                      <span className="bct-next-num" dir="ltr">{st.num}</span>
                      <div>
                        <strong>{isAr ? st.titleAr : st.titleEn}</strong>
                        <p>{isAr ? st.descAr : st.descEn}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </SpotlightCard>

              {/* Direct Contact Channels */}
              <div className="bct-contacts">
                <div className="bct-side-label">
                  {isAr ? 'أو تواصل معنا مباشرة' : 'Or Reach Out Directly'}
                </div>
                {contacts.map((c, idx) => (
                  <a
                    key={idx}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="bct-contact-card"
                  >
                    <span className="bct-cc-icon" aria-hidden="true">{c.icon}</span>
                    <span className="bct-cc-body">
                      <small>{c.label}</small>
                      <strong dir="ltr">{c.value}</strong>
                    </span>
                  </a>
                ))}
              </div>

              {/* Live AI Advisor Quick Option */}
              <SpotlightCard
                className="bct-advisor-card"
                spotlightColor="rgba(0, 210, 255, 0.18)"
                maxTilt={2}
              >
                <div className="bct-advisor-head">
                  <Sparkles size={16} />
                  <span>{isAr ? 'تريد إجابة فورية أولاً؟' : 'Need a quick answer first?'}</span>
                </div>
                <p>
                  {isAr
                    ? 'ناقش فكرتك مباشرةً مع مستشار WBIAS AI الذكي لمساعدتك في تحديد المسار الأنسب قبل إرسال الطلب.'
                    : 'Chat with the live WBIAS AI Advisor to clarify your scope before submitting.'}
                </p>
                <button
                  type="button"
                  className="bct-advisor-btn"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('bias:open-assistant', {
                        detail: {
                          prompt: isAr
                            ? 'أريد استشارة حول فكرة مشروعي قبل إرسال الطلب — هل يمكن مساعدتي في تحديد الحل الأنسب؟'
                            : 'I would like quick guidance on my project idea before submitting a consultation request.',
                        },
                      }),
                    )
                  }
                >
                  <Sparkles size={14} />
                  <span>{isAr ? 'تشغيل مستشار WBIAS AI الذكي' : 'Open WBIAS AI Advisor'}</span>
                </button>
              </SpotlightCard>
            </motion.aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}
