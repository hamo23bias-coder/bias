import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import {
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useSubmitProjectRequest } from '@workspace/api-client-react';
import { useI18n } from '@/lib/i18n';
import { BiasAiLogo } from './BiasAiLogo';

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

function isSafeInternalRoute(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//') && !/\s/.test(href);
}

function isSafeExternalUrl(href: string): boolean {
  try {
    const parsed = new URL(href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function renderInlineTokens(
  text: string,
  onNavigateRoute: (path: string) => void,
  keyPrefix: string,
): ReactNode[] {
  const tokenRegex =
    /(\[[^\]\n]+\]\((?:https?:\/\/[^\s)]+|mailto:[^\s)]+|\/[^\s)]*)\)|`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|https?:\/\/[^\s<>()]+|(?:^|(?<=[\s(\-:]))\/(?:services|marketing|ai-studio|start-project|about|contact|projects|faq|pricing|solutions|work|blog)(?:\/[a-z0-9-]+)*)/g;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith('[')) {
      const mdMatch = /^\[([^\]\n]+)\]\(([^)\s]+)\)$/.exec(token);
      if (mdMatch) {
        const [, label, rawHref] = mdMatch;
        if (isSafeInternalRoute(rawHref)) {
          nodes.push(
            <button
              key={key}
              type="button"
              onClick={() => onNavigateRoute(rawHref)}
              className="bias-chat-md-link"
            >
              {label}
            </button>,
          );
        } else if (isSafeExternalUrl(rawHref)) {
          nodes.push(
            <a
              key={key}
              href={rawHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bias-chat-md-link"
            >
              {label}
            </a>,
          );
        } else {
          nodes.push(token);
        }
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const codeInner = token.slice(1, -1);
      if (
        /^\/(?:services|marketing|ai-studio|start-project|about|contact|projects|faq|pricing|solutions|work|blog)(?:\/[a-z0-9-]+)*$/.test(
          codeInner,
        ) &&
        isSafeInternalRoute(codeInner)
      ) {
        nodes.push(
          <button
            key={key}
            type="button"
            onClick={() => onNavigateRoute(codeInner)}
            className="bias-chat-md-link"
            dir="ltr"
          >
            <code>{codeInner}</code>
          </button>,
        );
      } else {
        nodes.push(<code key={key}>{codeInner}</code>);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key}>
          {renderInlineTokens(token.slice(2, -2), onNavigateRoute, `${key}-b`)}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith('http://') || token.startsWith('https://')) {
      const cleanUrl = token.replace(/[.,;:!?)]+$/, '');
      const trailing = token.slice(cleanUrl.length);
      if (isSafeExternalUrl(cleanUrl)) {
        nodes.push(
          <a
            key={key}
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bias-chat-md-link"
            dir="ltr"
          >
            {cleanUrl}
          </a>,
        );
        if (trailing) nodes.push(trailing);
      } else {
        nodes.push(token);
      }
    } else if (isSafeInternalRoute(token)) {
      nodes.push(
        <button
          key={key}
          type="button"
          onClick={() => onNavigateRoute(token)}
          className="bias-chat-md-link"
          dir="ltr"
        >
          {token}
        </button>,
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function AssistantMarkdownContent({
  content,
  onNavigateRoute,
}: {
  content: string;
  onNavigateRoute: (path: string) => void;
}) {
  const blocks: ReactNode[] = [];
  const normalized = content.replace(/\r\n/g, '\n');
  const fencedParts = normalized.split(/(```[\s\S]*?```)/g);

  fencedParts.forEach((part, partIdx) => {
    if (!part) return;

    if (part.startsWith('```') && part.endsWith('```') && part.length >= 6) {
      const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_-]+\n/, '');
      blocks.push(
        <pre key={`code-${partIdx}`}>
          <code>{inner.trimEnd()}</code>
        </pre>,
      );
      return;
    }

    const lines = part.split('\n');
    let i = 0;

    while (i < lines.length) {
      const rawLine = lines[i];
      const trimmed = rawLine.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
      if (headingMatch) {
        blocks.push(
          <h3 key={`h-${partIdx}-${i}`}>
            {renderInlineTokens(headingMatch[2], onNavigateRoute, `h-${partIdx}-${i}`)}
          </h3>,
        );
        i++;
        continue;
      }

      if (/^[-*•]\s+/.test(trimmed)) {
        const items: string[] = [];
        while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
          i++;
        }
        blocks.push(
          <ul key={`ul-${partIdx}-${i}`}>
            {items.map((item, liIdx) => (
              <li key={`uli-${liIdx}`}>
                {renderInlineTokens(item, onNavigateRoute, `uli-${partIdx}-${i}-${liIdx}`)}
              </li>
            ))}
          </ul>,
        );
        continue;
      }

      if (/^\d+[.)]\s+/.test(trimmed)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
          i++;
        }
        blocks.push(
          <ol key={`ol-${partIdx}-${i}`}>
            {items.map((item, liIdx) => (
              <li key={`oli-${liIdx}`}>
                {renderInlineTokens(item, onNavigateRoute, `oli-${partIdx}-${i}-${liIdx}`)}
              </li>
            ))}
          </ol>,
        );
        continue;
      }

      const paraLines: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,3})\s+/.test(lines[i].trim()) &&
        !/^[-*•]\s+/.test(lines[i].trim()) &&
        !/^\d+[.)]\s+/.test(lines[i].trim())
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }

      if (paraLines.length > 0) {
        blocks.push(
          <p key={`p-${partIdx}-${i}`}>
            {paraLines.map((line, lineIdx) => (
              <Fragment key={`pl-${lineIdx}`}>
                {lineIdx > 0 && <br />}
                {renderInlineTokens(line, onNavigateRoute, `pl-${partIdx}-${i}-${lineIdx}`)}
              </Fragment>
            ))}
          </p>,
        );
      }
    }
  });

  return <div className="bias-chat-md">{blocks}</div>;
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
  const [justReceived, setJustReceived] = useState(false);
  const [viewportMaxHeight, setViewportMaxHeight] = useState<number | null>(null);

  // Editable draft confirmation state
  const [activeDraft, setActiveDraft] = useState<LeadDraft | null>(null);
  const [draftMsgId, setDraftMsgId] = useState<string | null>(null);
  const [leadSubmitError, setLeadSubmitError] = useState('');

  const { mutateAsync: submitLead, isPending: isSubmittingLead } = useSubmitProjectRequest();

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const reactionTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    if (!open) {
      setViewportMaxHeight(null);
      return;
    }

    const updateViewportBounds = () => {
      const vh = window.visualViewport?.height ?? window.innerHeight;
      setViewportMaxHeight(Math.max(280, Math.floor(vh - 24)));
    };

    updateViewportBounds();
    window.visualViewport?.addEventListener('resize', updateViewportBounds);
    window.addEventListener('resize', updateViewportBounds);
    return () => {
      window.visualViewport?.removeEventListener('resize', updateViewportBounds);
      window.removeEventListener('resize', updateViewportBounds);
    };
  }, [open]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input, open]);

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current !== null) {
        window.clearTimeout(reactionTimerRef.current);
      }
    };
  }, []);

  if (isAdminRoute) {
    return null;
  }

  const triggerLogoReaction = () => {
    if (reactionTimerRef.current !== null) {
      window.clearTimeout(reactionTimerRef.current);
    }
    setJustReceived(true);
    reactionTimerRef.current = window.setTimeout(() => {
      setJustReceived(false);
    }, 1800);
  };

  const handleNavigateRoute = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.innerWidth < 768) {
      setOpen(false);
    }
  };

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
              ? 'تعذّر الاتصال بالمساعد الذكي حالياً.'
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
        triggerLogoReaction();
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

      if (accumulatedText) {
        triggerLogoReaction();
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

    if (
      activeDraft.name.trim().length < 2 ||
      !activeDraft.email.includes('@') ||
      activeDraft.goal.trim().length < 3
    ) {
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
          ? 'تعذّر إرسال الطلب الآن. يمكنك المحاولة مجدداً أو الإرسال عبر صفحة ابدأ مشروعك.'
          : 'Could not submit right now. Please try again or use Start Project.',
      );
    }
  };

  const accentGradient = isMarketingTheme
    ? 'linear-gradient(135deg, #FF6B35, #E0521B)'
    : 'linear-gradient(135deg, #3866ff, #00d2ff)';
  const accentColor = isMarketingTheme ? '#FF6B35' : '#00d2ff';
  const surfaceBg = isMarketingTheme ? 'rgba(20, 20, 20, 0.96)' : 'rgba(9, 14, 30, 0.96)';
  const cardBg = isMarketingTheme ? 'rgba(30, 30, 30, 0.92)' : 'rgba(15, 23, 42, 0.9)';
  const borderCol = isMarketingTheme
    ? 'rgba(255, 107, 53, 0.3)'
    : 'rgba(56, 102, 255, 0.28)';

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Floating Launcher Button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={isAr ? 'فتح مستشار WBIAS AI الذكي' : 'Open WBIAS AI Advisor'}
          className={`bias-chat-launcher ${isMarketingTheme ? 'bias-chat-launcher--marketing' : ''}`}
          style={{
            background: isMarketingTheme ? 'rgba(23, 23, 23, 0.94)' : 'rgba(10, 16, 34, 0.94)',
            color: '#f8fafc',
            boxShadow: isMarketingTheme
              ? '0 12px 32px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 107, 53, 0.35)'
              : '0 12px 32px rgba(2, 6, 23, 0.58), 0 0 0 1px rgba(56, 102, 255, 0.38)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          <span className="bias-chat-launcher-badge">
            <BiasAiLogo
              size={22}
              variant={isMarketingTheme ? 'marketing' : 'default'}
            />
          </span>
          <span>{isAr ? 'مستشار WBIAS AI الذكي' : 'WBIAS AI Advisor'}</span>
        </button>
      )}

      {/* Drawer / Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={isAr ? 'مستشار WBIAS AI الذكي' : 'WBIAS AI Advisor'}
          className="bias-chat-drawer"
          style={{
            background: surfaceBg,
            border: `1px solid ${borderCol}`,
            color: '#f8fafc',
            ...(viewportMaxHeight ? { maxHeight: `${viewportMaxHeight}px` } : {}),
          }}
        >
          {/* Header */}
          <div
            className="bias-chat-header"
            style={{
              background: cardBg,
              borderColor: borderCol,
            }}
          >
            <div className="bias-chat-header-brand">
              <div
                className="bias-chat-avatar"
                style={{
                  borderColor: isMarketingTheme
                    ? 'rgba(255, 107, 53, 0.4)'
                    : 'rgba(0, 210, 255, 0.35)',
                }}
              >
                <BiasAiLogo
                  size={27}
                  variant={isMarketingTheme ? 'marketing' : 'default'}
                  isActive={isStreaming || justReceived}
                />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm text-white truncate">
                  {isAr ? 'مستشار WBIAS AI الذكي' : 'WBIAS AI Advisor'}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {isAr
                    ? 'توصية الخدمات · تحليل المشاريع · طلب استشارة'
                    : 'Service Advisory · Project Analysis · Lead Brief'}
                </div>
              </div>
            </div>

            <div className="bias-chat-header-actions">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setActiveDraft(null);
                    setDraftMsgId(null);
                    setAttachedImage(null);
                    setUploadError('');
                    setLeadSubmitError('');
                  }}
                  title={isAr ? 'محادثة جديدة' : 'Clear conversation'}
                  aria-label={isAr ? 'محادثة جديدة' : 'Clear conversation'}
                  className="bias-chat-icon-btn"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                title={isAr ? 'إغلاق' : 'Close'}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="bias-chat-icon-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area — cleanly empty on initial open */}
          <div className="bias-chat-messages">
            {/* Offline / Key Missing Notice */}
            {status && !status.available && (
              <div className="bias-chat-offline-card">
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
                <div className="bias-chat-offline-actions">
                  <button
                    type="button"
                    onClick={() => handleNavigateRoute('/services')}
                    className="bias-chat-offline-btn bg-white/10 hover:bg-white/15 text-white border border-white/10"
                  >
                    {isAr ? 'الخدمات التقنية' : 'Tech Services'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigateRoute('/marketing')}
                    className="bias-chat-offline-btn bg-white/10 hover:bg-white/15 text-white border border-white/10"
                  >
                    {isAr ? 'قسم WBIAS Digital' : 'WBIAS Digital'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigateRoute('/start-project')}
                    className="bias-chat-offline-btn border-0 font-bold"
                    style={{ background: accentGradient, color: isMarketingTheme ? '#171717' : '#fff' }}
                  >
                    {isAr ? 'اطلب استشارة الآن' : 'Start a Project'}
                  </button>
                  <a
                    href="https://wa.me/201134223595"
                    target="_blank"
                    rel="noreferrer"
                    className="bias-chat-offline-btn bg-emerald-500/20 text-emerald-300 border border-emerald-400/25"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* Message List */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`bias-chat-msg-row ${
                  msg.role === 'user' ? 'bias-chat-msg-row--user' : 'bias-chat-msg-row--assistant'
                }`}
              >
                <div
                  className={`bias-chat-bubble ${
                    msg.role === 'user' ? 'bias-chat-bubble--user' : 'bias-chat-bubble--assistant'
                  }`}
                  style={
                    msg.role === 'user'
                      ? {
                          background: accentGradient,
                          color: isMarketingTheme ? '#171717' : '#ffffff',
                        }
                      : msg.isError
                        ? {
                            background: 'rgba(239, 68, 68, 0.12)',
                            border: '1px solid rgba(239, 68, 68, 0.35)',
                            color: '#fecaca',
                          }
                        : {
                            background: cardBg,
                            border: '1px solid rgba(255,255,255,0.09)',
                            color: '#e2e8f0',
                          }
                  }
                >
                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt={isAr ? 'صورة مرفقة' : 'Attached preview'}
                      className="bias-chat-bubble-image"
                    />
                  )}
                  {msg.content ? (
                    msg.role === 'assistant' && !msg.isError ? (
                      <AssistantMarkdownContent
                        content={msg.content}
                        onNavigateRoute={handleNavigateRoute}
                      />
                    ) : (
                      <span className="whitespace-pre-wrap">{msg.content}</span>
                    )
                  ) : isStreaming && msg.role === 'assistant' ? (
                    <span className="inline-flex items-center gap-2 text-slate-400">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{isAr ? 'جارٍ التحليل...' : 'Thinking...'}</span>
                    </span>
                  ) : null}
                </div>

                {/* Verified Route Recommendations */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="bias-chat-recs">
                    {msg.recommendations.map((rec) => (
                      <button
                        key={rec.route}
                        type="button"
                        onClick={() => handleNavigateRoute(rec.route)}
                        className="bias-chat-rec-btn border"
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
                            <div className="text-[11px] text-slate-400 line-clamp-2">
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
                  <div className="bias-chat-confirmed-card">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="font-bold">
                        {isAr ? 'تم تسجيل طلب الاستشارة بنجاح!' : 'Consultation Request Submitted!'}
                      </div>
                      <div className="text-[11px] text-emerald-100/80">
                        {isAr
                          ? 'سيتواصل معك فريق WBIAS خلال 24–48 ساعة عمل.'
                          : 'The WBIAS team will reach out within 24–48 business hours.'}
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
                className="bias-chat-lead-card"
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
                    className="bias-chat-icon-btn"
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

                <div className="bias-chat-lead-grid">
                  <input
                    type="text"
                    required
                    value={activeDraft.name}
                    onChange={(e) => setActiveDraft({ ...activeDraft, name: e.target.value })}
                    placeholder={isAr ? 'الاسم الكامل' : 'Full Name'}
                    className="bias-chat-lead-input"
                  />
                  <div className="bias-chat-lead-grid-2">
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={activeDraft.email}
                      onChange={(e) => setActiveDraft({ ...activeDraft, email: e.target.value })}
                      placeholder="email@domain.com"
                      className="bias-chat-lead-input"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={activeDraft.phone ?? ''}
                      onChange={(e) => setActiveDraft({ ...activeDraft, phone: e.target.value })}
                      placeholder={isAr ? 'واتساب / هاتف (اختياري)' : 'Phone (optional)'}
                      className="bias-chat-lead-input"
                    />
                  </div>
                  <div className="bias-chat-lead-grid-2">
                    <input
                      type="text"
                      required
                      value={activeDraft.projectType}
                      onChange={(e) =>
                        setActiveDraft({ ...activeDraft, projectType: e.target.value })
                      }
                      placeholder={isAr ? 'الخدمة المطلوبة' : 'Service'}
                      className="bias-chat-lead-input"
                    />
                    <input
                      type="text"
                      required
                      value={activeDraft.industry}
                      onChange={(e) => setActiveDraft({ ...activeDraft, industry: e.target.value })}
                      placeholder={isAr ? 'القطاع / النشاط' : 'Industry'}
                      className="bias-chat-lead-input"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={activeDraft.goal}
                    onChange={(e) => setActiveDraft({ ...activeDraft, goal: e.target.value })}
                    placeholder={isAr ? 'ملخص الهدف' : 'Project goal'}
                    className="bias-chat-lead-input resize-none"
                  />
                </div>

                {leadSubmitError && (
                  <div className="text-[11px] text-red-300">{leadSubmitError}</div>
                )}

                <button
                  type="submit"
                  disabled={isSubmittingLead}
                  className="bias-chat-lead-submit disabled:opacity-60"
                  style={{
                    background: accentGradient,
                    color: isMarketingTheme ? '#171717' : '#ffffff',
                  }}
                >
                  {isSubmittingLead
                    ? isAr
                      ? 'جارٍ الإرسال...'
                      : 'Submitting...'
                    : isAr
                      ? 'تأكيد وإرسال الطلب لفريق WBIAS'
                      : 'Confirm & Send to WBIAS Team'}
                </button>
              </form>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Pinned Bottom Composer + Disclaimer */}
          <div
            className="bias-chat-footer"
            style={{
              background: cardBg,
              borderColor: borderCol,
            }}
          >
            {uploadError && (
              <div className="text-[11px] text-red-300">{uploadError}</div>
            )}

            {attachedImage && (
              <div className="bias-chat-attachment-preview">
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
                  className="bias-chat-icon-btn"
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
              className={`bias-chat-composer ${
                isMarketingTheme ? 'bias-chat-composer--marketing' : ''
              }`}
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
                className="bias-chat-action-btn bg-transparent text-slate-400 hover:text-white hover:bg-white/10"
              >
                <ImagePlus className="w-4 h-4" />
              </button>

              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void sendMessage();
                  }
                }}
                disabled={isStreaming || isAssistantOffline}
                maxLength={1500}
                placeholder={
                  isAssistantOffline
                    ? isAr
                      ? 'المستشار الذكي غير متاح مؤقتاً'
                      : 'AI Advisor temporarily unavailable'
                    : isAr
                      ? 'اكتب رسالتك هنا...'
                      : 'Type your message here...'
                }
                className="bias-chat-textarea"
              />

              <button
                type="submit"
                disabled={isStreaming || isAssistantOffline || !input.trim()}
                aria-label={isAr ? 'إرسال' : 'Send'}
                className="bias-chat-action-btn font-bold"
                style={{
                  background: accentGradient,
                  color: isMarketingTheme ? '#171717' : '#ffffff',
                }}
              >
                {isStreaming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>

            <p className="bias-chat-disclaimer">
              {isAr
                ? 'قد يرتكب الذكاء الاصطناعي أخطاءً. لذا، يُرجى مراجعة الردود جيداً.'
                : 'AI can make mistakes. Please review responses carefully.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
