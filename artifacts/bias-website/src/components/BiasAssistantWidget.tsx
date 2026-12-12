import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'wouter';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Compass,
  ImagePlus,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useSubmitProjectRequest } from '@workspace/api-client-react';
import { useI18n } from '@/lib/i18n';

interface RouteRecommendation {
  route: string;
  labelAr: string;
  labelEn: string;
  reason: string;
  division: 'development' | 'ai-studio' | 'marketing' | 'contact';
}

interface LeadDraft {
  name: string;
  email: string;
  phone?: string;
  projectType: string;
  industry: string;
  budget?: string;
  goal: string;
  division: 'development' | 'ai-studio' | 'marketing';
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  imagePreview?: string;
  recommendations?: RouteRecommendation[];
  leadDraft?: LeadDraft | null;
  leadSubmitted?: boolean;
  isError?: boolean;
}

interface AssistantStatus {
  available: boolean;
  model?: string;
}

interface AttachedImage {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  dataBase64: string;
  previewUrl: string;
  name: string;
}

function getApiBase(): string {
  return (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
}

async function compressImageFile(file: File): Promise<AttachedImage> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Unsupported image type. Please use PNG, JPEG, or WebP.');
  }
  if (file.size > 6 * 1024 * 1024) {
    throw new Error('Image is too large (max 6MB before compression).');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 1024;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable for image compression.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const commaIdx = dataUrl.indexOf(',');
        const dataBase64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : '';
        if (!dataBase64 || dataBase64.length > 740_000) {
          reject(new Error('Compressed image is still too large. Please try a smaller image.'));
          return;
        }

        resolve({
          mimeType: 'image/jpeg',
          dataBase64,
          previewUrl: dataUrl,
          name: file.name,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function BiasAssistantWidget() {
  const { lang, isRTL } = useI18n();
  const [location, navigate] = useLocation();
  const isAr = lang === 'ar';

  const isAdminRoute = location.startsWith('/admin');
  const isMarketingTheme = location.startsWith('/marketing');

  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<AssistantStatus | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [attachedImage, setAttachedImage] = useState<AttachedImage | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  // Editable draft confirmation state
  const [activeDraft, setActiveDraft] = useState<LeadDraft | null>(null);
  const [draftMsgId, setDraftMsgId] = useState<string | null>(null);
  const [leadSubmitError, setLeadSubmitError] = useState('');

  const { mutateAsync: submitLead, isPending: isSubmittingLead } = useSubmitProjectRequest();

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isAdminRoute) return;
    let active = true;
    fetch(`${getApiBase()}/api/assistant/status`)
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((data: AssistantStatus) => {
        if (active) setStatus(data);
      })
      .catch(() => {
        if (active) setStatus({ available: false });
      });
    return () => {
      active = false;
    };
  }, [isAdminRoute]);

  useEffect(() => {
    const handleOpenEvent = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener('bias:open-assistant', handleOpenEvent);
    return () => window.removeEventListener('bias:open-assistant', handleOpenEvent);
  }, []);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, isStreaming, activeDraft]);

  if (isAdminRoute) {
    return null;
  }

  const quickPrompts = isAr
    ? [
        'ساعدني أختار الخدمة المناسبة لمشروعي',
        'أريد تطبيق ويب أو متجر إلكتروني',
        'أحتاج حملات إعلانية وSEO لنمو المبيعات',
        'ما هي حلول الذكاء الاصطناعي ووكلاء AI؟',
      ]
    : [
        'Help me pick the right service for my business',
        'I want to build a web app or SaaS platform',
        'I need Paid Ads & SEO to grow sales',
        'How do Bias AI Agents & RAG systems work?',
      ];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setAttachedImage(compressed);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to process image.');
    }
  };

  const isAssistantOffline = status !== null && !status.available;

  const sendMessage = async (overrideText?: string) => {
    const trimmed = (overrideText ?? input).trim();
    if (!trimmed || isStreaming || isAssistantOffline) return;

    setUploadError('');
    setLeadSubmitError('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      imagePreview: attachedImage?.previewUrl,
    };

    const assistantMsgId = `a-${Date.now()}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
    };

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, placeholderAssistant]);
    if (!overrideText) setInput('');
    const imagePayload = attachedImage
      ? { mimeType: attachedImage.mimeType, dataBase64: attachedImage.dataBase64 }
      : undefined;
    setAttachedImage(null);
    setIsStreaming(true);

    try {
      const payloadMessages = nextHistory.slice(-12).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch(`${getApiBase()}/api/assistant/chat?stream=1`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        body: JSON.stringify({
          messages: payloadMessages,
          lang,
          currentPath: location,
          ...(imagePayload ? { image: imagePayload } : {}),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        if (
          errData.code === 'AI_NOT_CONFIGURED' ||
          errData.code === 'GEMINI_API_KEY_MISSING' ||
          errData.code === 'GEMINI_API_KEY_INVALID' ||
          errData.code === 'GEMINI_API_KEY_RESTRICTED'
        ) {
          setStatus({ available: false });
        }
        throw new Error(
          errData.error ||
            (isAr
              ? 'تعذر الاتصال بالمساعد الذكي حالياً.'
              : 'Unable to reach the AI assistant right now.'),
        );
      }

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('text/event-stream') || !res.body) {
        const json = await res.json();
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: json.reply || '',
                  recommendations: json.recommendations || [],
                  leadDraft: json.leadDraft || null,
                }
              : m,
          ),
        );
        if (json.leadDraft) {
          setActiveDraft(json.leadDraft);
          setDraftMsgId(assistantMsgId);
        }
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const rawEvents = buffer.split('\n\n');
        buffer = rawEvents.pop() ?? '';

        for (const rawEvent of rawEvents) {
          const lines = rawEvent.split('\n');
          let eventName = 'message';
          let dataLine = '';
          for (const line of lines) {
            if (line.startsWith('event:')) {
              eventName = line.slice(6).trim();
            } else if (line.startsWith('data:')) {
              dataLine += line.slice(5).trim();
            }
          }
          if (!dataLine) continue;

          try {
            const parsed = JSON.parse(dataLine);
            if (eventName === 'delta' && typeof parsed.text === 'string') {
              accumulatedText += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, content: accumulatedText } : m,
                ),
              );
            } else if (eventName === 'meta') {
              const recs: RouteRecommendation[] = Array.isArray(parsed.recommendations)
                ? parsed.recommendations
                : [];
              const draft: LeadDraft | null = parsed.leadDraft || null;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, recommendations: recs, leadDraft: draft }
                    : m,
                ),
              );
              if (draft) {
                setActiveDraft(draft);
                setDraftMsgId(assistantMsgId);
              }
            } else if (eventName === 'error') {
              throw new Error(parsed.error || 'Stream failed');
            }
          } catch (innerErr) {
            if (eventName === 'error') {
              throw innerErr;
            }
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : isAr
            ? 'حدث خطأ غير متوقع.'
            : 'Unexpected error.';
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content: msg,
                isError: true,
              }
            : m,
        ),
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleConfirmLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDraft || isSubmittingLead) return;
    setLeadSubmitError('');

    if (activeDraft.name.trim().length < 2 || !activeDraft.email.includes('@') || activeDraft.goal.trim().length < 3) {
      setLeadSubmitError(
        isAr
          ? 'يرجى التأكد من الاسم والبريد الإلكتروني وملخص الهدف قبل الإرسال.'
          : 'Please verify your name, email, and project goal before submitting.',
      );
      return;
    }

    const divisionTag =
      activeDraft.division === 'marketing'
        ? '[AI Assistant · Bias Marketing]'
        : activeDraft.division === 'ai-studio'
          ? '[AI Assistant · AI Studio]'
          : '[AI Assistant · Bias Tech]';

    try {
      await submitLead({
        data: {
          name: activeDraft.name.trim(),
          email: activeDraft.email.trim(),
          phone: activeDraft.phone?.trim() || undefined,
          projectType: `${divisionTag} ${activeDraft.projectType.trim()}`,
          industry: activeDraft.industry.trim(),
          budget: activeDraft.budget?.trim() || undefined,
          goal: `${activeDraft.goal.trim()}\n[Source: Interactive AI Advisor on ${location}]`,
        },
      });

      const submittedMessageId = draftMsgId;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === submittedMessageId ? { ...m, leadSubmitted: true, leadDraft: null } : m,
        ),
      );
      setActiveDraft(null);
      setDraftMsgId(null);
    } catch {
      setLeadSubmitError(
        isAr
          ? 'تعذر إرسال الطلب الآن. يمكنك المحاولة مجدداً أو الإرسال عبر صفحة ابدأ مشروعك.'
          : 'Could not submit right now. Please try again or use Start Project.',
      );
    }
  };

  const accentGradient = isMarketingTheme
    ? 'linear-gradient(135deg, #FF6B35, #E0521B)'
    : 'linear-gradient(135deg, #3866ff, #00d2ff)';
  const accentColor = isMarketingTheme ? '#FF6B35' : '#00d2ff';
  const surfaceBg = isMarketingTheme ? '#171717' : '#0a0f1e';
  const cardBg = isMarketingTheme ? '#202020' : '#0f172a';
  const borderCol = isMarketingTheme
    ? 'rgba(255, 107, 53, 0.35)'
    : 'rgba(56, 102, 255, 0.28)';

  const launcherPositionClass = isMarketingTheme
    ? 'bottom-20 md:bottom-6'
    : 'bottom-5';

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="fixed z-[460]" style={{ insetInlineEnd: '1.25rem', bottom: 0 }}>
      {/* Floating Launcher Button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={isAr ? 'فتح مستشار Bias الذكي' : 'Open Bias AI Advisor'}
          className={`fixed ${launcherPositionClass} flex items-center gap-2.5 px-4 py-3 rounded-2xl text-white font-bold text-sm shadow-2xl transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer`}
          style={{
            insetInlineEnd: '1.25rem',
            background: accentGradient,
            color: isMarketingTheme ? '#171717' : '#ffffff',
            boxShadow: isMarketingTheme
              ? '0 10px 30px rgba(255, 107, 53, 0.35)'
              : '0 10px 30px rgba(56, 102, 255, 0.38)',
            border: '1px solid rgba(255,255,255,0.18)',
          }}
        >
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isAr ? 'مستشار Bias الذكي' : 'Bias AI Advisor'}</span>
        </button>
      )}

      {/* Drawer / Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={isAr ? 'مستشار Bias الذكي' : 'Bias AI Advisor'}
          className="fixed bottom-4 md:bottom-6 w-[calc(100vw-1.5rem)] sm:w-[410px] max-h-[82vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
          style={{
            insetInlineEnd: '0.75rem',
            background: surfaceBg,
            border: `1px solid ${borderCol}`,
            color: '#f8fafc',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b"
            style={{
              background: cardBg,
              borderColor: borderCol,
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: accentGradient, color: isMarketingTheme ? '#171717' : '#ffffff' }}
              >
                <Bot className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-white truncate">
                  {isAr ? 'مستشار Bias الذكي' : 'Bias AI Advisor'}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {isAr
                    ? 'توصية الخدمات · تحليل المشاريع · طلب استشارة'
                    : 'Service Advisory · Project Analysis · Lead Brief'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setActiveDraft(null);
                    setDraftMsgId(null);
                    setAttachedImage(null);
                  }}
                  title={isAr ? 'محادثة جديدة' : 'Clear conversation'}
                  aria-label={isAr ? 'محادثة جديدة' : 'Clear conversation'}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                title={isAr ? 'إغلاق' : 'Close'}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-sm">
            {/* Offline / Key Missing Notice */}
            {status && !status.available && (
              <div
                className="rounded-xl p-3.5 border text-xs leading-relaxed space-y-2.5"
                style={{
                  background: 'rgba(245, 158, 11, 0.08)',
                  borderColor: 'rgba(245, 158, 11, 0.35)',
                  color: '#fde68a',
                }}
              >
                <div className="font-bold">
                  {isAr
                    ? 'المستشار الذكي التفاعلي غير متاح مؤقتاً'
                    : 'Interactive AI Advisor is temporarily unavailable'}
                </div>
                <p className="text-slate-300">
                  {isAr
                    ? 'يمكنك تصفح خدماتنا مباشرة أو طلب استشارة مجانية وسيتواصل معك فريقنا خلال 24–48 ساعة عمل:'
                    : 'You can browse our divisions directly or request a free consultation and our team will respond within 24–48 business hours:'}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/services');
                      setOpen(false);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isAr ? 'الخدمات التقنية' : 'Tech Services'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/marketing');
                      setOpen(false);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isAr ? 'قسم Bias Marketing' : 'Bias Marketing'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/start-project');
                      setOpen(false);
                    }}
                    className="px-2.5 py-1.5 rounded-lg font-bold text-xs cursor-pointer"
                    style={{ background: accentGradient, color: isMarketingTheme ? '#171717' : '#fff' }}
                  >
                    {isAr ? 'اطلب استشارة الآن' : 'Start a Project'}
                  </button>
                  <a
                    href="https://wa.me/249914700024"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* Empty Welcome State */}
            {messages.length === 0 && (
              <div className="space-y-3">
                <div
                  className="rounded-xl p-3.5 border leading-relaxed text-slate-200"
                  style={{ background: cardBg, borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-center gap-2 font-bold mb-1.5" style={{ color: accentColor }}>
                    <Compass className="w-4 h-4" />
                    <span>
                      {isAr ? 'مرحباً بك في منظومة Bias.tech' : 'Welcome to Bias.tech'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isAr
                      ? 'اشرح لي فكرتك أو التحدي الذي تواجهه (أو ارفع لقطة شاشة لواجهة/مشروع)، وسأساعدك في اختيار المسار المناسب بين التطوير والبرمجة، الذكاء الاصطناعي، أو Bias Marketing وتجهيز طلب استشارة واضح.'
                      : 'Tell me your goal or challenge (or attach a UI/project screenshot) and I will guide you to the right division—Software Engineering, AI Studio, or Bias Marketing—and prepare a consultation brief if you wish.'}
                  </p>
                </div>

                {(!status || status.available) && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-400">
                      {isAr ? 'ابدأ بسؤال سريع:' : 'Quick starting prompts:'}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {quickPrompts.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendMessage(q)}
                          className="text-start px-3 py-2 rounded-xl text-xs border transition-colors cursor-pointer hover:bg-white/5"
                          style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#e2e8f0' }}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Message List */}
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className="max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap break-words"
                  style={
                    msg.role === 'user'
                      ? {
                          background: accentGradient,
                          color: isMarketingTheme ? '#171717' : '#ffffff',
                          fontWeight: 600,
                        }
                      : msg.isError
                        ? {
                            background: 'rgba(239, 68, 68, 0.12)',
                            border: '1px solid rgba(239, 68, 68, 0.35)',
                            color: '#fecaca',
                          }
                        : {
                            background: cardBg,
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: '#e2e8f0',
                          }
                  }
                >
                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt={isAr ? 'صورة مرفقة' : 'Attached preview'}
                      className="max-h-40 rounded-lg mb-2 object-contain border border-black/15"
                    />
                  )}
                  {msg.content || (isStreaming && msg.role === 'assistant' ? (
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{isAr ? 'جاري التحليل...' : 'Thinking...'}</span>
                    </span>
                  ) : null)}
                </div>

                {/* Verified Route Recommendations */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="w-full space-y-1.5">
                    {msg.recommendations.map((rec) => (
                      <button
                        key={rec.route}
                        type="button"
                        onClick={() => {
                          navigate(rec.route);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          if (window.innerWidth < 768) setOpen(false);
                        }}
                        className="w-full text-start p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-colors hover:bg-white/5 cursor-pointer"
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          borderColor: borderCol,
                        }}
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-xs truncate" style={{ color: accentColor }}>
                            {isAr ? rec.labelAr : rec.labelEn}
                          </div>
                          {rec.reason && (
                            <div className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                              {rec.reason}
                            </div>
                          )}
                        </div>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-300" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Submitted Confirmation Badge */}
                {msg.leadSubmitted && (
                  <div
                    className="w-full rounded-xl p-3 border text-xs flex items-start gap-2"
                    style={{
                      background: 'rgba(52, 211, 153, 0.1)',
                      borderColor: 'rgba(52, 211, 153, 0.35)',
                      color: '#a7f3d0',
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">
                        {isAr ? 'تم تسجيل طلب الاستشارة بنجاح!' : 'Consultation Request Submitted!'}
                      </div>
                      <div className="text-[11px] text-emerald-100/80 mt-0.5">
                        {isAr
                          ? 'سيتواصل معك فريق Bias خلال 24–48 ساعة عمل.'
                          : 'The Bias team will reach out within 24–48 business hours.'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Consent-First Lead Confirmation Card */}
            {activeDraft && (
              <form
                onSubmit={handleConfirmLeadSubmit}
                className="rounded-xl p-3.5 border space-y-2.5 text-xs"
                style={{
                  background: cardBg,
                  borderColor: accentColor,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold" style={{ color: accentColor }}>
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      {isAr
                        ? 'مراجعة وتأكيد طلب الاستشارة'
                        : 'Review & Confirm Consultation Request'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDraft(null);
                      setDraftMsgId(null);
                    }}
                    className="text-slate-400 hover:text-white cursor-pointer"
                    aria-label={isAr ? 'إلغاء' : 'Cancel'}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-400">
                  {isAr
                    ? 'لن يتم إرسال أي بيانات إلا بعد ضغطك على زر التأكيد أدناه.'
                    : 'Nothing is submitted until you click Confirm below.'}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  <input
                    type="text"
                    required
                    value={activeDraft.name}
                    onChange={(e) => setActiveDraft({ ...activeDraft, name: e.target.value })}
                    placeholder={isAr ? 'الاسم' : 'Full Name'}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/15 text-white text-xs focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={activeDraft.email}
                      onChange={(e) => setActiveDraft({ ...activeDraft, email: e.target.value })}
                      placeholder="email@domain.com"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/15 text-white text-xs focus:outline-none"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={activeDraft.phone ?? ''}
                      onChange={(e) => setActiveDraft({ ...activeDraft, phone: e.target.value })}
                      placeholder={isAr ? 'واتساب / هاتف' : 'Phone (optional)'}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/15 text-white text-xs focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={activeDraft.projectType}
                      onChange={(e) =>
                        setActiveDraft({ ...activeDraft, projectType: e.target.value })
                      }
                      placeholder={isAr ? 'الخدمة المطلوبة' : 'Service'}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/15 text-white text-xs focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={activeDraft.industry}
                      onChange={(e) => setActiveDraft({ ...activeDraft, industry: e.target.value })}
                      placeholder={isAr ? 'القطاع / النشاط' : 'Industry'}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/15 text-white text-xs focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={activeDraft.goal}
                    onChange={(e) => setActiveDraft({ ...activeDraft, goal: e.target.value })}
                    placeholder={isAr ? 'ملخص الهدف' : 'Project goal'}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/15 text-white text-xs focus:outline-none resize-none"
                  />
                </div>

                {leadSubmitError && (
                  <div className="text-[11px] text-red-300">{leadSubmitError}</div>
                )}

                <button
                  type="submit"
                  disabled={isSubmittingLead}
                  className="w-full py-2 rounded-lg font-bold text-xs cursor-pointer disabled:opacity-60"
                  style={{
                    background: accentGradient,
                    color: isMarketingTheme ? '#171717' : '#ffffff',
                  }}
                >
                  {isSubmittingLead
                    ? isAr
                      ? 'جاري الإرسال...'
                      : 'Submitting...'
                    : isAr
                      ? 'تأكيد وإرسال الطلب لفريق Bias'
                      : 'Confirm & Send to Bias Team'}
                </button>
              </form>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input Composer */}
          <div className="p-3 border-t space-y-2" style={{ background: cardBg, borderColor: borderCol }}>
            {uploadError && (
              <div className="text-[11px] text-red-300 px-1">{uploadError}</div>
            )}

            {attachedImage && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={attachedImage.previewUrl}
                    alt=""
                    className="w-8 h-8 rounded object-cover shrink-0"
                  />
                  <span className="text-[11px] text-slate-300 truncate">{attachedImage.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedImage(null)}
                  aria-label={isAr ? 'إزالة الصورة' : 'Remove image'}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="flex items-center gap-1.5"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isStreaming || isAssistantOffline}
                title={isAr ? 'إرفاق لقطة شاشة أو تصميم لتحليله' : 'Attach screenshot or mockup'}
                aria-label={isAr ? 'إرفاق صورة' : 'Attach image'}
                className="p-2.5 rounded-xl border border-white/15 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <ImagePlus className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isStreaming || isAssistantOffline}
                maxLength={1500}
                placeholder={
                  isAssistantOffline
                    ? isAr
                      ? 'المستشار الذكي غير متاح مؤقتاً — استخدم الأزرار أعلاه'
                      : 'AI Advisor unavailable — use options above'
                    : isAr
                      ? 'اكتب سؤالك أو صف مشروعك...'
                      : 'Ask anything or describe your project...'
                }
                className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-black/30 border border-white/15 text-white placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-white/35 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={isStreaming || isAssistantOffline || !input.trim()}
                aria-label={isAr ? 'إرسال' : 'Send'}
                className="p-2.5 rounded-xl font-bold disabled:opacity-45 cursor-pointer shrink-0"
                style={{
                  background: accentGradient,
                  color: isMarketingTheme ? '#171717' : '#ffffff',
                }}
              >
                {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
