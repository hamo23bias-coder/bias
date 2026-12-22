import {
  Bot,
  Calendar,
  CheckCircle2,
  CreditCard,
  Database,
  FileText,
  Fingerprint,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';

interface ProjectPreviewCanvasProps {
  projectId: string;
  size?: 'compact' | 'large';
}

/**
 * Bespoke high-craft UI preview composition for each of the 6 real Bias.tech portfolio projects.
 * Pure glass CSS/SVG wireframes — zero external images, instant load, crisp on Retina displays.
 */
export function ProjectPreviewCanvas({
  projectId,
  size = 'compact',
}: ProjectPreviewCanvasProps) {
  const cls = `bwk-canvas bwk-canvas--${size}`;

  switch (projectId) {
    /* 01: AI Sales Assistant */
    case '1':
      return (
        <div className={`${cls} bwk-pv-sales`} dir="ltr" aria-hidden="true">
          <div className="bwk-pv-chat">
            <div className="bwk-pv-chat-head">
              <span className="bwk-pv-dot-live" />
              <Bot size={12} />
              <span>Sales Agent · WA / Web</span>
            </div>
            <div className="bwk-pv-bubble is-in">
              <MessageSquare size={10} />
              <span>Lead qualified</span>
            </div>
            <div className="bwk-pv-bubble is-out">
              <Calendar size={10} />
              <span>Demo slot booked</span>
            </div>
            <div className="bwk-pv-mini-status">
              <CheckCircle2 size={10} />
              <span>Autonomous Flow Active</span>
            </div>
          </div>
        </div>
      );

    /* 02: Data Analytics Dashboard */
    case '2':
      return (
        <div className={`${cls} bwk-pv-bi`} dir="ltr" aria-hidden="true">
          <div className="bwk-pv-dash">
            <div className="bwk-pv-dash-top">
              <span className="bwk-pv-pill">Power BI · Live KPI</span>
              <span className="bwk-pv-pill is-cyan">Forecast</span>
            </div>
            <div className="bwk-pv-bars">
              {[32, 48, 42, 64, 58, 76, 86, 96].map((h, i) => (
                <span
                  key={i}
                  className={i >= 5 ? 'is-peak' : ''}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="bwk-pv-spark-line">
              <svg viewBox="0 0 200 28" fill="none">
                <path
                  d="M2 24 L32 18 L64 21 L96 13 L130 15 L164 7 L198 4"
                  stroke="#67e8f9"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="196" cy="4.5" r="3" fill="#a5f3fc" />
              </svg>
            </div>
          </div>
        </div>
      );

    /* 03: E-Commerce Platform */
    case '3':
      return (
        <div className={`${cls} bwk-pv-ecom`} dir="ltr" aria-hidden="true">
          <div className="bwk-pv-browser">
            <div className="bwk-pv-browser-bar">
              <span /><span /><span />
              <em>B2C Store</em>
            </div>
            <div className="bwk-pv-store-grid">
              <div className="bwk-pv-prod is-main">
                <ShoppingBag size={13} />
                <i />
              </div>
              <div className="bwk-pv-prod">
                <CreditCard size={12} />
                <i />
              </div>
            </div>
            <div className="bwk-pv-checkout-row">
              <span>Stripe Sync</span>
              <b>10K+ / mo</b>
            </div>
          </div>
        </div>
      );

    /* 04: HR Automation System */
    case '4':
      return (
        <div className={`${cls} bwk-pv-hr`} dir="ltr" aria-hidden="true">
          <div className="bwk-pv-flow">
            <div className="bwk-pv-node">
              <Users size={13} />
              <span>Onboard</span>
            </div>
            <span className="bwk-pv-connector" />
            <div className="bwk-pv-node is-glow">
              <Workflow size={13} />
              <span>Payroll</span>
            </div>
            <span className="bwk-pv-connector" />
            <div className="bwk-pv-node">
              <CheckCircle2 size={13} />
              <span>Leave</span>
            </div>
          </div>
          <div className="bwk-pv-hr-meter">
            <span>ERP Workload Reduction</span>
            <strong>-60%</strong>
          </div>
        </div>
      );

    /* 05: Document Intelligence Agent */
    case '5':
      return (
        <div className={`${cls} bwk-pv-rag`} dir="ltr" aria-hidden="true">
          <div className="bwk-pv-doc-stack">
            <div className="bwk-pv-doc is-back" />
            <div className="bwk-pv-doc is-front">
              <FileText size={13} />
              <span>Legal Archive</span>
              <small>50,000 docs</small>
            </div>
          </div>
          <span className="bwk-pv-connector" />
          <div className="bwk-pv-node is-glow">
            <Sparkles size={13} />
            <span>RAG · AR/EN</span>
          </div>
          <span className="bwk-pv-connector" />
          <div className="bwk-pv-node">
            <Database size={12} />
            <span>Vector DB</span>
          </div>
        </div>
      );

    /* 06: Mobile Banking App */
    default:
      return (
        <div className={`${cls} bwk-pv-bank`} dir="ltr" aria-hidden="true">
          <div className="bwk-pv-phone">
            <span className="bwk-pv-notch" />
            <div className="bwk-pv-visa">
              <CreditCard size={12} />
              <span>Instant</span>
            </div>
            <div className="bwk-pv-spend">
              <span style={{ height: '42%' }} />
              <span style={{ height: '65%' }} />
              <span style={{ height: '50%' }} />
              <span style={{ height: '90%' }} className="is-bright" />
            </div>
          </div>
          <div className="bwk-pv-bank-meta">
            <span className="bwk-pv-pill is-cyan">
              <Fingerprint size={11} />
              <span>Biometric</span>
            </span>
            <span className="bwk-pv-pill">
              <ShieldCheck size={11} />
              <span>4.8★ Stores</span>
            </span>
          </div>
        </div>
      );
  }
}
