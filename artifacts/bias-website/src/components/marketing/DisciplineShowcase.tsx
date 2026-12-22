import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Bot,
  Calendar,
  Check,
  Clapperboard,
  Compass,
  Eye,
  Film,
  Heart,
  Layers,
  MessageCircle,
  Mic,
  Palette,
  Play,
  Search,
  Share2,
  Sparkles,
  Target,
  Type,
  Users,
  Video,
  Workflow,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM } from '@/components/motion/MotionPrimitives';

interface DisciplineShowcaseProps {
  slug: string;
  serviceTitle: string;
}

/**
 * 12 bespoke, domain-authentic interactive showcases — one tailored specifically
 * to each Bias Marketing discipline. Zero fabricated client stats or revenue figures.
 */
export function DisciplineShowcase({ slug, serviceTitle }: DisciplineShowcaseProps) {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  switch (slug) {
    /* 01. Marketing Strategy — Interactive 90-Day Roadmap */
    case 'marketing-strategy':
      return <StrategyRoadmapDemo isAr={isAr} title={serviceTitle} />;

    /* 02. Social Media Management — Feed Format & Cadence Studio */
    case 'social-media-management':
      return <SocialStudioDemo isAr={isAr} prefersReduced={!!prefersReduced} />;

    /* 03. Paid Advertising — Meta / Google / TikTok Architecture Console */
    case 'paid-advertising':
      return <PaidAdsConsoleDemo isAr={isAr} />;

    /* 04. SEO Optimization — Live SERP Preview & Technical Health Matrix */
    case 'seo-optimization':
      return <SeoAuthorityDemo isAr={isAr} />;

    /* 05. Content Creation — Hook / Story / CTA Editorial Workshop */
    case 'content-creation':
      return <ContentWorkshopDemo isAr={isAr} />;

    /* 06. Graphic Design & Branding — Live Brand Identity Specimen Board */
    case 'graphic-design-branding':
      return <BrandingSpecimenDemo isAr={isAr} />;

    /* 07. Video Production & Editing — Aspect Ratio & Edit Timeline Studio */
    case 'video-production-editing':
      return <VideoTimelineDemo isAr={isAr} />;

    /* 08. Media Production & Podcasts — Waveform & Repurposing Deck */
    case 'media-production-podcasts':
      return <PodcastDeckDemo isAr={isAr} prefersReduced={!!prefersReduced} />;

    /* 09. Influencer & UGC Marketing — Creator Brief & Vertical Cut Board */
    case 'influencer-ugc-marketing':
      return <UgcCreatorBoardDemo isAr={isAr} />;

    /* 10. Digital Campaign Management — Launch Control Room */
    case 'digital-campaign-management':
      return <CampaignControlDemo isAr={isAr} />;

    /* 11. Marketing Analytics & Reporting — Attribution Funnel Blueprint */
    case 'marketing-analytics-reporting':
      return <AnalyticsFunnelDemo isAr={isAr} />;

    /* 12. AI Marketing Automation — Bias.tech × Marketing Node Pipeline */
    case 'ai-marketing-automation':
    default:
      return <AiMarketingPipelineDemo isAr={isAr} prefersReduced={!!prefersReduced} />;
  }
}

/* ── 01. Strategy 90-Day Roadmap ── */
function StrategyRoadmapDemo({ isAr, title }: { isAr: boolean; title: string }) {
  const [phase, setPhase] = useState(0);
  const phases = isAr
    ? [
        { k: 'الأيام 1–30', t: 'التشخيص والتموضع', items: ['تدقيق القنوات والمنافسين', 'صياغة الرسالة والعرض الأساسي', 'تحديد الجمهور وشرائح الشراء'] },
        { k: 'الأيام 31–60', t: 'بناء المحرك التسويقي', items: ['خطة المحتوى والحملات', 'تهيئة التتبع وصفحات التحويل', 'توزيع الميزانيات حسب الأولوية'] },
        { k: 'الأيام 61–90', t: 'الاختبار والتوسع', items: ['مراجعة أسبوعية للأداء', 'تعظيم القنوات الأعلى جدوى', 'توثيق خارطة الربع التالي'] },
      ]
    : [
        { k: 'Days 1–30', t: 'Audit & Positioning', items: ['Channel & competitor gap audit', 'Core messaging & offer clarity', 'Audience & ICP segmentation'] },
        { k: 'Days 31–60', t: 'Engine Construction', items: ['Content & campaign calendar', 'Tracking & landing alignment', 'Priority budget allocation'] },
        { k: 'Days 61–90', t: 'Optimize & Scale', items: ['Weekly KPI review rhythm', 'Double down on winning tracks', 'Next-quarter roadmap lock'] },
      ];

  const active = phases[phase];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Compass size={14} /><span>{isAr ? 'خريطة 90 يوماً التفاعلية' : 'Interactive 90-Day Roadmap'}</span></span>
        <span className="bmd-ref">{title}</span>
      </div>
      <div className="bmd-tabs">
        {phases.map((p, i) => (
          <button key={i} type="button" onClick={() => setPhase(i)} className={`bmd-tab ${i === phase ? 'is-active' : ''}`}>
            <small>{p.k}</small>
            <strong>{p.t}</strong>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_PREMIUM }}
          className="bmd-checklist"
        >
          {active.items.map((it, idx) => (
            <div key={idx} className="bmd-check-tile">
              <span className="bmd-check-ic"><Check size={13} /></span>
              <span>{it}</span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── 02. Social Studio Feed Preview ── */
function SocialStudioDemo({ isAr, prefersReduced }: { isAr: boolean; prefersReduced: boolean }) {
  const [format, setFormat] = useState<'reel' | 'carousel' | 'story'>('reel');
  const days = isAr ? ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'سبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Sat'];
  const slots = [
    { d: 0, t: 'Reel' },
    { d: 1, t: 'Carousel' },
    { d: 2, t: 'Story' },
    { d: 3, t: 'Reel' },
    { d: 4, t: 'Post' },
    { d: 5, t: 'Poll' },
  ];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Share2 size={14} /><span>{isAr ? 'استوديو السوشيال ميديا والتقويم' : 'Social Format & Cadence Studio'}</span></span>
        <div className="bmd-pill-switch">
          {(['reel', 'carousel', 'story'] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFormat(f)} className={format === f ? 'is-active' : ''}>
              {f === 'reel' ? 'Reels' : f === 'carousel' ? 'Carousel' : 'Story'}
            </button>
          ))}
        </div>
      </div>

      <div className="bmd-social-grid">
        <div className={`bmd-social-frame is-${format}`} dir="ltr">
          <div className="bmd-social-frame-top">
            <span className="bmd-mini-avatar">B</span>
            <span>@bias.marketing</span>
            <span className="bmd-format-badge">{format.toUpperCase()}</span>
          </div>
          <motion.div
            key={format}
            initial={prefersReduced ? false : { scale: 0.96, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="bmd-social-canvas"
          >
            {format === 'reel' && <Play size={26} fill="currentColor" />}
            {format === 'carousel' && <Layers size={26} />}
            {format === 'story' && <Sparkles size={26} />}
            <small>{format === 'reel' ? '9:16 Vertical Hook' : format === 'carousel' ? 'Swipeable Value Slides' : 'Daily Engagement Frame'}</small>
          </motion.div>
          <div className="bmd-social-actions">
            <Heart size={13} /><MessageCircle size={13} /><Share2 size={13} />
          </div>
        </div>

        <div className="bmd-cadence">
          <div className="bmd-sub-label">{isAr ? 'نموذج إيقاع نشر أسبوعي' : 'Sample Weekly Publishing Rhythm'}</div>
          <div className="bmd-cal-grid">
            {days.map((day, idx) => (
              <div key={day} className="bmd-cal-cell">
                <small>{day}</small>
                <span className={idx === 0 || idx === 3 ? 'is-hot' : ''}>{slots[idx].t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 03. Paid Advertising Multi-Platform Console ── */
function PaidAdsConsoleDemo({ isAr }: { isAr: boolean }) {
  const [platform, setPlatform] = useState<'meta' | 'google' | 'tiktok'>('meta');
  const map = {
    meta: {
      name: 'Meta Ads (IG / FB)',
      layers: isAr
        ? ['استهداف اهتمامات + شرائح مشابهة', 'إعلانات فيديو + Carousel + Lead Ads', 'إعادة استهداف زوار الموقع والمحادثات']
        : ['Broad + Lookalike prospecting layers', 'Reels, Carousel & instant Lead Ads', 'Retargeting site visitors & engagers'],
      goal: isAr ? 'جلب عملاء محتملين ومبيعات مباشرة' : 'Lead capture & direct conversions',
    },
    google: {
      name: 'Google Search & PMax',
      layers: isAr
        ? ['كلمات مفتاحية ذات نية شراء عالية', 'صفحات هبوط مطابقة لنص الإعلان', 'تتبع التحويلات وتنظيف البحث السلبي']
        : ['High-intent exact & phrase keyword groups', 'Message-matched landing pages', 'Negative keyword pruning & conversion sync'],
      goal: isAr ? 'التقاط الطلب الجاهز للشراء لحظياً' : 'Capturing active buyer search intent',
    },
    tiktok: {
      name: 'TikTok & Short-Form Ads',
      layers: isAr
        ? ['خطاف بصري خلال أول ثانيتين', 'نسخ UGC واقعية لاختبار A/B', 'تدوير الإبداعات لتفادي إرهاق الجمهور']
        : ['2-second native scroll-stopping hooks', 'Creator UGC variants for A/B testing', 'Creative rotation to prevent ad fatigue'],
      goal: isAr ? 'وصول واسع واختبار زوايا محتوى سريعة' : 'High-reach creative hook testing',
    },
  }[platform];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Target size={14} /><span>{isAr ? 'هندسة الحملات الممولة' : 'Campaign Architecture Console'}</span></span>
        <div className="bmd-pill-switch">
          <button type="button" onClick={() => setPlatform('meta')} className={platform === 'meta' ? 'is-active' : ''}>Meta</button>
          <button type="button" onClick={() => setPlatform('google')} className={platform === 'google' ? 'is-active' : ''}>Google</button>
          <button type="button" onClick={() => setPlatform('tiktok')} className={platform === 'tiktok' ? 'is-active' : ''}>TikTok</button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={platform} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
          <div className="bmd-ads-header">
            <strong dir="ltr">{map.name}</strong>
            <span>{map.goal}</span>
          </div>
          <div className="bmd-funnel-bars">
            {map.layers.map((layer, idx) => (
              <div key={idx} className="bmd-funnel-row">
                <span className="bmd-funnel-stage" dir="ltr">0{idx + 1}</span>
                <span className="bmd-funnel-text">{layer}</span>
                <span className="bmd-funnel-meter"><i style={{ width: `${100 - idx * 18}%` }} /></span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── 04. SEO SERP & Technical Health ── */
function SeoAuthorityDemo({ isAr }: { isAr: boolean }) {
  const checks = isAr
    ? ['Core Web Vitals والسرعة', 'خرائط Sitemap والفهرسة', 'بنية Schema وOG', 'عناقيد الكلمات المفتاحية', 'روابط داخلية مترابطة']
    : ['Core Web Vitals & speed', 'Indexing & XML sitemaps', 'Schema & rich meta tags', 'Keyword intent clustering', 'Internal link architecture'];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Search size={14} /><span>{isAr ? 'معاينة الظهور العضوي SEO' : 'SERP & Technical SEO Blueprint'}</span></span>
      </div>

      <div className="bmd-serp-box">
        <div className="bmd-serp-url" dir="ltr">https://yourbrand.com › services › solution</div>
        <div className="bmd-serp-title">
          {isAr
            ? 'نموذج عنوان محسّن لمحركات البحث — واضح ومقنع للنقرة'
            : 'Search-Optimized Title Structure — Built for Intent & CTR'}
        </div>
        <div className="bmd-serp-desc">
          {isAr
            ? 'وصف meta منظّم يلخّص قيمة صفحتك ويجيب مباشرةً عن نية الباحث لرفع جودة الزيارات العضوية.'
            : 'Structured meta description aligned to user search intent so the right visitors click and stay.'}
        </div>
      </div>

      <div className="bmd-chips-row">
        {checks.map((c, idx) => (
          <span key={idx} className="bmd-health-chip"><Check size={12} /><span>{c}</span></span>
        ))}
      </div>
    </div>
  );
}

/* ── 05. Content Creation Workshop ── */
function ContentWorkshopDemo({ isAr }: { isAr: boolean }) {
  const [angle, setAngle] = useState<'hook' | 'story' | 'cta'>('hook');
  const notes = {
    hook: isAr
      ? 'الخطاف (Hook): جملة افتتاحية مباشرة توقف التمرير وتلامس مشكلة العميل الحقيقية.'
      : 'Hook: A sharp opening line that earns attention in the first moment.',
    story: isAr
      ? 'القيمة والقصة: تبسيط الفكرة أو الحل بخطوات واضحة مدعومة بنبرة علامتك.'
      : 'Value Narrative: Clear, memorable breakdown aligned with your brand voice.',
    cta: isAr
      ? 'الدعوة للفعل (CTA): توجيه سلس للقارئ نحو الخطوة التالية دون إلحاح.'
      : 'Action Prompt: Natural next step turning passive readers into warm inquiries.',
  }[angle];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Sparkles size={14} /><span>{isAr ? 'مختبر هيكلة المحتوى' : 'Editorial Copy Architecture'}</span></span>
        <div className="bmd-pill-switch">
          {(['hook', 'story', 'cta'] as const).map((a) => (
            <button key={a} type="button" onClick={() => setAngle(a)} className={angle === a ? 'is-active' : ''}>
              {a.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={angle} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="bmd-quote-box">
          <p>{notes}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── 06. Graphic Design & Branding Specimen Board ── */
function BrandingSpecimenDemo({ isAr }: { isAr: boolean }) {
  const swatches = [
    { hex: '#FF6B35', name: 'Flame' },
    { hex: '#FF9A44', name: 'Amber' },
    { hex: '#171513', name: 'Obsidian' },
    { hex: '#F5F1EB', name: 'Cream' },
  ];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Palette size={14} /><span>{isAr ? 'لوحة نظام الهوية البصرية' : 'Brand Identity Specimen Board'}</span></span>
      </div>
      <div className="bmd-brand-board">
        <div className="bmd-swatches">
          {swatches.map((s) => (
            <div key={s.hex} className="bmd-swatch">
              <span style={{ backgroundColor: s.hex }} />
              <strong dir="ltr">{s.hex}</strong>
              <small>{s.name}</small>
            </div>
          ))}
        </div>
        <div className="bmd-type-spec">
          <div className="bmd-type-head"><Type size={13} /><span>{isAr ? 'توازن الخطوط والتباين' : 'Typographic Hierarchy'}</span></div>
          <div className="bmd-type-sample-lg">{isAr ? 'Aa ابجد' : 'Aa Bb Gg'}</div>
          <small>{isAr ? 'نظام ألوان وخطوط وقوالب قابلة للتطبيق عبر جميع المنصات.' : 'Cohesive color, type & layout tokens built to scale everywhere.'}</small>
        </div>
      </div>
    </div>
  );
}

/* ── 07. Video Production & Editing Timeline ── */
function VideoTimelineDemo({ isAr }: { isAr: boolean }) {
  const [ratio, setRatio] = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const tracks = ['Hook', 'B-Roll', 'Captions', 'SFX', 'CTA'];

  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Clapperboard size={14} /><span>{isAr ? 'استوديو المونتاج وتعدد المقاسات' : 'Edit Timeline & Aspect Studio'}</span></span>
        <div className="bmd-pill-switch">
          {(['9:16', '16:9', '1:1'] as const).map((r) => (
            <button key={r} type="button" onClick={() => setRatio(r)} className={ratio === r ? 'is-active' : ''} dir="ltr">{r}</button>
          ))}
        </div>
      </div>
      <div className="bmd-video-layout">
        <div className={`bmd-aspect-box is-${ratio.replace(':', '-')}`} dir="ltr">
          <Film size={20} />
          <span>{ratio}</span>
        </div>
        <div className="bmd-timeline" dir="ltr">
          {tracks.map((tr, i) => (
            <div key={tr} className="bmd-tl-row">
              <span>{tr}</span>
              <div className="bmd-tl-bar"><i style={{ width: `${68 - i * 8}%`, marginLeft: `${i * 8}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 08. Media & Podcasts Waveform Deck ── */
function PodcastDeckDemo({ isAr, prefersReduced }: { isAr: boolean; prefersReduced: boolean }) {
  const bars = [26, 48, 72, 42, 88, 60, 34, 82, 54, 92, 46, 68, 38, 78, 52, 64, 30, 84, 48, 62];
  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Mic size={14} /><span>{isAr ? 'تحويل الحلقة إلى محتوى متعدد' : 'Audio Studio & Repurposing Deck'}</span></span>
      </div>
      <div className="bmd-wave" dir="ltr" aria-hidden="true">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            style={{ height: `${h}%` }}
            animate={prefersReduced ? undefined : { scaleY: [0.65, 1.05, 0.72] }}
            transition={{ duration: 1.8, delay: i * 0.06, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <div className="bmd-repurpose-row">
        {(isAr ? ['حلقة كاملة', 'مقاطع Reels قصيرة', 'تصاميم اقتباسات', 'منشورات نصية'] : ['Full Episode', 'Short Video Cuts', 'Quote Graphics', 'Text Summaries']).map((it, idx) => (
          <span key={idx} className="bmd-repurpose-pill">{it}</span>
        ))}
      </div>
    </div>
  );
}

/* ── 09. Influencer & UGC Creator Board ── */
function UgcCreatorBoardDemo({ isAr }: { isAr: boolean }) {
  const stages = isAr
    ? ['اختيار الصنّاع', 'نص Hook وBrief', 'مراجعة التصوير', 'حقوق الإعلانات']
    : ['Creator Match', 'Hook & Brief', 'Cut Review', 'Ad Usage Rights'];
  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Users size={14} /><span>{isAr ? 'لوحة إنتاج UGC والمؤثرين' : 'Creator & UGC Production Board'}</span></span>
      </div>
      <div className="bmd-ugc-grid">
        {stages.map((st, idx) => (
          <div key={idx} className="bmd-ugc-card">
            <div className="bmd-ugc-top">
              <span dir="ltr">0{idx + 1}</span>
              <Video size={14} />
            </div>
            <strong>{st}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 10. Digital Campaign Launch Control ── */
function CampaignControlDemo({ isAr }: { isAr: boolean }) {
  const [stage, setStage] = useState(0);
  const stages = isAr
    ? [
        { lbl: 'ما قبل الإطلاق', desc: 'تجهيز الصفحات والإبداعات، مراجعة الرسائل، واختبار التتبع الكامل.' },
        { lbl: 'الإطلاق الحي', desc: 'تنسيق النشر والإعلانات والمحتوى عبر جميع القنوات في جدول زمني موحّد.' },
        { lbl: 'التحسين الأسبوعي', desc: 'مراقبة التفاعل وتحويلات العملاء وتعديل الميزانيات والنسخ الإبداعية.' },
      ]
    : [
        { lbl: 'Pre-Launch', desc: 'Align landing paths, ad creatives, tracking events, and schedule.' },
        { lbl: 'Live Launch', desc: 'Synchronize ads, social rollouts, and creator assets on one clock.' },
        { lbl: 'Optimization', desc: 'Review incoming lead quality and refine pacing every week.' },
      ];
  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><Calendar size={14} /><span>{isAr ? 'غرفة قيادة الحملة' : 'Launch Control Timeline'}</span></span>
      </div>
      <div className="bmd-tabs">
        {stages.map((s, i) => (
          <button key={i} type="button" onClick={() => setStage(i)} className={`bmd-tab ${i === stage ? 'is-active' : ''}`}>
            <small dir="ltr">PHASE 0{i + 1}</small>
            <strong>{s.lbl}</strong>
          </button>
        ))}
      </div>
      <p className="bmd-control-desc">{stages[stage].desc}</p>
    </div>
  );
}

/* ── 11. Marketing Analytics Funnel Blueprint ── */
function AnalyticsFunnelDemo({ isAr }: { isAr: boolean }) {
  const steps = isAr
    ? [
        { label: 'الوعي والوصول', evt: 'Impressions', w: 100 },
        { label: 'الزيارة والتفاعل', evt: 'Page / Event', w: 78 },
        { label: 'طلب الاستشارة', evt: 'Lead Submit', w: 56 },
        { label: 'عميل مؤهل', evt: 'CRM Sync', w: 38 },
      ]
    : [
        { label: 'Awareness', evt: 'Impressions', w: 100 },
        { label: 'Engagement', evt: 'Page / Event', w: 78 },
        { label: 'Lead Capture', evt: 'Form Submit', w: 56 },
        { label: 'Qualified Opp', evt: 'CRM Sync', w: 38 },
      ];
  return (
    <div className="bmd-card">
      <div className="bmd-head">
        <span className="bmd-tag"><BarChart3 size={14} /><span>{isAr ? 'هيكلة التتبع والإسناد' : 'Event & Attribution Blueprint'}</span></span>
      </div>
      <div className="bmd-funnel-bars">
        {steps.map((s, idx) => (
          <div key={idx} className="bmd-funnel-row">
            <span className="bmd-funnel-text"><Eye size={13} /><span>{s.label}</span></span>
            <span className="bmd-funnel-evt" dir="ltr">{s.evt}</span>
            <span className="bmd-funnel-meter"><i style={{ width: `${s.w}%` }} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 12. AI Marketing Automation — Bias.tech × Marketing Bridge ── */
function AiMarketingPipelineDemo({ isAr, prefersReduced }: { isAr: boolean; prefersReduced: boolean }) {
  const nodes = isAr
    ? [
        { icon: <Target size={14} />, label: 'إعلان / زيارة' },
        { icon: <Bot size={14} />, label: 'وكيل AI' },
        { icon: <Workflow size={14} />, label: 'CRM / n8n' },
        { icon: <MessageCircle size={14} />, label: 'واتساب' },
        { icon: <Activity size={14} />, label: 'تقرير حي' },
      ]
    : [
        { icon: <Target size={14} />, label: 'Ad Click' },
        { icon: <Bot size={14} />, label: 'AI Agent' },
        { icon: <Workflow size={14} />, label: 'CRM / n8n' },
        { icon: <MessageCircle size={14} />, label: 'WhatsApp' },
        { icon: <Activity size={14} />, label: 'Live Report' },
      ];
  return (
    <div className="bmd-card is-ai-bridge">
      <div className="bmd-head">
        <span className="bmd-tag is-ai"><Bot size={14} /><span>{isAr ? 'تكامل Bias Marketing × Bias.tech AI' : 'Bias Marketing × Bias.tech AI Flow'}</span></span>
      </div>
      <div className="bmd-ai-track" dir="ltr">
        {nodes.map((n, idx) => (
          <div key={idx} className="bmd-ai-step">
            <motion.div
              className={`bmd-ai-node ${idx === 1 ? 'is-cyan' : ''}`}
              animate={prefersReduced ? undefined : { borderColor: ['rgba(255,107,53,0.28)', idx === 1 ? 'rgba(56,189,248,0.88)' : 'rgba(255,107,53,0.88)', 'rgba(255,107,53,0.28)'] }}
              transition={{ duration: 3.6, delay: idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              {n.icon}
              <span>{n.label}</span>
            </motion.div>
            {idx < nodes.length - 1 && <span className="bmd-ai-link" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}
