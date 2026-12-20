import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Check, FileText, LayoutGrid, BarChart2, Bot } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import type { MarketingPillarId } from '@/data/marketingData';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

interface SampleDeliverablePreviewProps {
  pillar: MarketingPillarId;
  serviceSlug: string;
  serviceTitle: string;
}

export function SampleDeliverablePreview({
  pillar,
  serviceSlug,
  serviceTitle,
}: SampleDeliverablePreviewProps) {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const config: Record<
    MarketingPillarId,
    {
      icon: ReactNode;
      tag: { ar: string; en: string };
      headline: { ar: string; en: string };
      blocks: { ar: string[]; en: string[] };
    }
  > = {
    strategy: {
      icon: <FileText size={18} />,
      tag: { ar: 'معاينة مخرج: ملف استراتيجي', en: 'Deliverable Blueprint: Strategy Doc' },
      headline: { ar: 'خريطة طريق 90 يوماً قابلة للتنفيذ', en: 'Actionable 90-Day Growth Roadmap' },
      blocks: {
        ar: ['تحليل الفجوات والمنافسين', 'الرسالة التسويقية الموحّدة', 'خطة القنوات والميزانية الإرشادية', 'مؤشرات القياس والأهداف الأسبوعية'],
        en: ['Market & competitor gap audit', 'Unified positioning narrative', 'Channel & budget allocation map', 'Weekly KPI scorecard definition'],
      },
    },
    content: {
      icon: <LayoutGrid size={18} />,
      tag: { ar: 'معاينة مخرج: نظام محتوى وإنتاج', en: 'Deliverable Blueprint: Creative Kit' },
      headline: { ar: 'مكتبة محتوى وهوية جاهزة للنشر', en: 'Publish-Ready Content & Brand System' },
      blocks: {
        ar: ['تقويم نشر شهري ثنائي اللغة', 'نصوص إبداعية وقوالب مرئية', 'نسخ مصممة للريلز والقصص', 'دليل أسلوب موحّد للعلامة'],
        en: ['Bilingual monthly content calendar', 'Creative scripts & design templates', 'Reels / Stories vertical adaptations', 'Cohesive brand tone & visual kit'],
      },
    },
    performance: {
      icon: <BarChart2 size={18} />,
      tag: { ar: 'معاينة مخرج: هيكل حملة وأداء', en: 'Deliverable Blueprint: Campaign Spec' },
      headline: { ar: 'إطلاق حملات مدفوعة مع اختبار A/B', en: 'Structured Campaigns With A/B Testing' },
      blocks: {
        ar: ['شرائح الجمهور وإعادة الاستهداف', 'توزيع الميزانيات حسب المرحلة', 'صفحات تحويل ورسائل متطابقة', 'تحسين أسبوعي مبني على البيانات'],
        en: ['Funnel-staged audience segments', 'Budget pacing across ad sets', 'Message-matched landing paths', 'Weekly data-driven optimization'],
      },
    },
    'ai-tech': {
      icon: <Bot size={18} />,
      tag: { ar: 'معاينة مخرج: لوحة وتدفق AI', en: 'Deliverable Blueprint: AI & Data Flow' },
      headline: { ar: 'ربط الحملات بالبيانات والأتمتة الذكية', en: 'Connected Tracking & AI Lead Flows' },
      blocks: {
        ar: ['تهيئة أحداث التتبع والتحويل', 'تأهيل العملاء عبر وكيل AI', 'مزامنة فورية مع لوحة الإدارة', 'تقارير تنفيذية مبسطة وواضحة'],
        en: ['Conversion & event tracking setup', 'Automated AI lead qualification', 'Instant dashboard & CRM syncing', 'Clear executive BI summaries'],
      },
    },
  };

  const slugOverrides: Record<
    string,
    {
      icon: ReactNode;
      tag: { ar: string; en: string };
      headline: { ar: string; en: string };
      blocks: { ar: string[]; en: string[] };
    }
  > = {
    'seo-optimization': {
      icon: <BarChart2 size={18} />,
      tag: { ar: 'معاينة مخرج: خطة تصدر SEO', en: 'Deliverable Blueprint: SEO Growth Plan' },
      headline: { ar: 'تدقيق تقني وخريطة كلمات بحثية مستدامة', en: 'Technical Audit & Search Authority Roadmap' },
      blocks: {
        ar: ['فحص السرعة والفهرسة وCore Web Vitals', 'تحليل الكلمات المفتاحية ونية البحث', 'بناء هيكل المحتوى والروابط الداخلية', 'تقرير شهري لتطور الظهور والنقرات'],
        en: ['Speed, indexing & Core Web Vitals audit', 'Keyword intent & opportunity clustering', 'On-page content & internal link structure', 'Monthly visibility & organic click report'],
      },
    },
    'influencer-ugc-marketing': {
      icon: <LayoutGrid size={18} />,
      tag: { ar: 'معاينة مخرج: حزمة UGC والمؤثرين', en: 'Deliverable Blueprint: Creator & UGC Kit' },
      headline: { ar: 'اختيار صنّاع المحتوى وسيناريوهات تحويل واقعية', en: 'Creator Shortlist & High-Trust UGC Scripts' },
      blocks: {
        ar: ['ترشيح صنّاع محتوى مطابقين للجمهور', 'نصوص وتوجيه تصوير (Hooks & CTAs)', 'مراجعة المونتاج وحقوق استخدام الإعلانات', 'قياس التفاعل وتوجيه النسخ الأعلى أداءً'],
        en: ['Audience-matched creator shortlist', 'Hook, script & shooting brief templates', 'Edit review & paid-ad usage rights', 'Engagement review & top-cut scaling'],
      },
    },
  };

  const info = slugOverrides[serviceSlug] ?? config[pillar];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE_PREMIUM }}
      style={{ marginTop: '2.25rem' }}
    >
      <SpotlightCard
        className="bm-sample-card"
        spotlightColor="rgba(255, 107, 53, 0.14)"
        enableTilt={false}
      >
        <div className="bm-sample-top">
          <div className="bm-sample-tag">
            {info.icon}
            <span>{info.tag[lang]}</span>
          </div>
          <span className="bm-sample-service-ref">{serviceTitle}</span>
        </div>

        <h3 className="bm-sample-title">{info.headline[lang]}</h3>

        <div className="bm-sample-grid">
          {info.blocks[lang].map((label, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="bm-sample-block"
            >
              <span className="bm-sample-check">
                <Check size={13} />
              </span>
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
        <p className="bm-sample-note">
          {isAr
            ? '* تختلف التفاصيل النهائية والجدول الزمني حسب نطاق مشروعك بعد جلسة التشخيص.'
            : '* Exact scope artifacts and cadence are tailored after your discovery session.'}
        </p>
      </SpotlightCard>
    </motion.div>
  );
}
