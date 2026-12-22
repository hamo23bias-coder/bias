import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  Gamepad2,
  Layers,
  Lock,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  Building2,
} from 'lucide-react';

interface ServiceCardVisualProps {
  id: string;
}

/**
 * Lightweight, bespoke glass wireframe motif unique to each of the 15 Bias.tech services.
 * Zero external raster downloads, pure CSS/SVG harmony with the Home design system.
 */
export function ServiceCardVisual({ id }: ServiceCardVisualProps) {
  switch (id) {
    case 'ai-solutions':
      return (
        <div className="bsv-vis bsv-vis--constellation" dir="ltr" aria-hidden="true">
          <svg viewBox="0 0 180 68" className="bsv-vis-svg">
            <g stroke="rgba(0,210,255,0.4)" strokeWidth="1.2">
              <line x1="28" y1="34" x2="72" y2="16" />
              <line x1="28" y1="34" x2="72" y2="52" />
              <line x1="72" y1="16" x2="116" y2="34" />
              <line x1="72" y1="52" x2="116" y2="34" />
              <line x1="116" y1="34" x2="154" y2="34" />
            </g>
            <circle cx="28" cy="34" r="5" fill="#3866ff" />
            <circle cx="72" cy="16" r="5.5" fill="#00d2ff" />
            <circle cx="72" cy="52" r="4.5" fill="#38bdf8" />
            <circle cx="116" cy="34" r="7" fill="#00d2ff" className="bsv-vis-pulse-node" />
            <circle cx="154" cy="34" r="4.5" fill="#a5f3fc" />
          </svg>
          <span className="bsv-vis-pill"><Sparkles size={11} /><span>LLM · RAG</span></span>
        </div>
      );

    case 'ai-agents':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-chip"><Database size={11} /><span>Tools</span></div>
          <span className="bsv-line" />
          <div className="bsv-chip is-glow"><Bot size={12} /><span>Agent</span></div>
          <span className="bsv-line" />
          <div className="bsv-chip"><Workflow size={11} /><span>MCP</span></div>
        </div>
      );

    case 'web-apps':
      return (
        <div className="bsv-vis" dir="ltr" aria-hidden="true">
          <div className="bsv-browser">
            <div className="bsv-dots"><span /><span /><span /></div>
            <div className="bsv-browser-grid">
              <span className="bsv-blk is-primary" />
              <span className="bsv-blk" />
            </div>
            <div className="bsv-blk-bar" />
          </div>
        </div>
      );

    case 'mobile-apps':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-phone">
            <span className="bsv-notch" />
            <span className="bsv-phone-card" />
            <div className="bsv-phone-lines"><span /><span className="is-short" /></div>
          </div>
          <div className="bsv-chip is-glow"><Smartphone size={11} /><span>iOS · Android</span></div>
        </div>
      );

    case 'data-analytics':
      return (
        <div className="bsv-vis" dir="ltr" aria-hidden="true">
          <div className="bsv-bars">
            {[28, 44, 38, 60, 52, 76, 88, 98].map((h, i) => (
              <span
                key={i}
                className={`bsv-bar ${i >= 5 ? 'is-peak' : ''}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case 'business-automation':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-node"><span>Trigger</span></div>
          <span className="bsv-line" />
          <div className="bsv-node is-glow"><Workflow size={11} /><span>n8n</span></div>
          <span className="bsv-line" />
          <div className="bsv-node"><span>Sync</span></div>
        </div>
      );

    case 'ui-ux-design':
      return (
        <div className="bsv-vis" dir="ltr" aria-hidden="true">
          <div className="bsv-layers">
            <div className="bsv-layer is-back" />
            <div className="bsv-layer is-mid" />
            <div className="bsv-layer is-front">
              <Layers size={13} />
              <span>Design System</span>
            </div>
          </div>
        </div>
      );

    case 'game-dev':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-cube-frame">
            <Gamepad2 size={18} />
          </div>
          <div className="bsv-stack-mini">
            <span className="bsv-vis-pill">WebGL · 3D</span>
            <span className="bsv-mini-track"><i style={{ width: '78%' }} /></span>
          </div>
        </div>
      );

    case 'custom-saas':
      return (
        <div className="bsv-vis" dir="ltr" aria-hidden="true">
          <div className="bsv-tenant-grid">
            <div className="bsv-tenant is-glow"><span>Org A</span></div>
            <div className="bsv-tenant"><span>Org B</span></div>
            <div className="bsv-tenant"><span>Billing</span></div>
            <div className="bsv-tenant is-glow"><span>Auth</span></div>
          </div>
        </div>
      );

    case 'erp-crm':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-chip is-glow"><Building2 size={11} /><span>ERP</span></div>
          <span className="bsv-line" />
          <div className="bsv-mini-matrix">
            <span /><span /><span /><span />
          </div>
          <span className="bsv-line" />
          <div className="bsv-chip"><span>CRM</span></div>
        </div>
      );

    case 'cloud-devops':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-chip"><Cpu size={11} /><span>CI</span></div>
          <span className="bsv-line" />
          <div className="bsv-chip is-glow"><Cloud size={12} /><span>K8s</span></div>
          <span className="bsv-line" />
          <div className="bsv-chip"><span>Live</span></div>
        </div>
      );

    case 'cybersecurity':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-shield-ring">
            <ShieldCheck size={20} />
          </div>
          <div className="bsv-stack-mini">
            <span className="bsv-vis-pill"><Lock size={10} /><span>Zero Trust</span></span>
            <span className="bsv-mini-track"><i style={{ width: '92%' }} /></span>
          </div>
        </div>
      );

    case 'api-development':
      return (
        <div className="bsv-vis" dir="ltr" aria-hidden="true">
          <div className="bsv-code-card">
            <div className="bsv-code-head"><Code2 size={11} /><span>REST · GraphQL</span></div>
            <div className="bsv-code-line"><em className="is-cyan">GET</em> /v1/services <b>200</b></div>
            <div className="bsv-code-line"><em className="is-blue">POST</em> /v1/webhook</div>
          </div>
        </div>
      );

    case 'ecommerce':
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-store-card">
            <span className="bsv-store-img" />
            <span className="bsv-store-line" />
          </div>
          <div className="bsv-chip is-glow"><ShoppingBag size={11} /><span>Checkout</span></div>
        </div>
      );

    default:
      return (
        <div className="bsv-vis bsv-vis--row" dir="ltr" aria-hidden="true">
          <div className="bsv-shield-ring is-gear">
            <Settings size={20} />
          </div>
          <div className="bsv-stack-mini">
            <span className="bsv-vis-pill">Tailored Build</span>
            <span className="bsv-mini-track"><i style={{ width: '88%' }} /></span>
          </div>
        </div>
      );
  }
}
