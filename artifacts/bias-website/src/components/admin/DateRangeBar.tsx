import { Calendar, RefreshCw } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import type { OverviewQueryState, OverviewRangeKey } from './adminTypes';

interface DateRangeBarProps {
  value: OverviewQueryState;
  onChange: (next: OverviewQueryState) => void;
  onRefresh: () => void;
  refreshing?: boolean;
  error?: string;
}

const PRESETS: Array<{ key: OverviewRangeKey; ar: string; en: string }> = [
  { key: 'today', ar: 'اليوم', en: 'Today' },
  { key: '7d', ar: '7 أيام', en: '7D' },
  { key: '30d', ar: '30 يوماً', en: '30D' },
  { key: '90d', ar: '90 يوماً', en: '90D' },
  { key: 'custom', ar: 'مخصص', en: 'Custom' },
];

export function DateRangeBar({ value, onChange, onRefresh, refreshing, error }: DateRangeBarProps) {
  const { lang } = useI18n();

  return (
    <div className="bx-range-wrap">
      <div className="bx-range-bar">
        <div className="bx-range-pills" role="group" aria-label={lang === 'ar' ? 'الفترة الزمنية' : 'Date range'}>
          {PRESETS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => onChange({ ...value, range: p.key })}
              className={`bx-range-pill ${value.range === p.key ? 'is-active' : ''}`}
            >
              {p.key === 'custom' && <Calendar size={13} aria-hidden="true" />}
              <span>{lang === 'ar' ? p.ar : p.en}</span>
            </button>
          ))}
        </div>

        {value.range === 'custom' && (
          <div className="bx-range-custom">
            <input
              type="date"
              value={value.from}
              max={value.to || undefined}
              onChange={(e) => onChange({ ...value, from: e.target.value })}
              className="bx-input bx-date-input"
              aria-label={lang === 'ar' ? 'من تاريخ' : 'From date'}
              dir="ltr"
            />
            <span className="bx-range-sep">→</span>
            <input
              type="date"
              value={value.to}
              min={value.from || undefined}
              onChange={(e) => onChange({ ...value, to: e.target.value })}
              className="bx-input bx-date-input"
              aria-label={lang === 'ar' ? 'إلى تاريخ' : 'To date'}
              dir="ltr"
            />
          </div>
        )}

        <button
          type="button"
          className="bx-btn-secondary"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label={lang === 'ar' ? 'تحديث البيانات' : 'Refresh data'}
        >
          <RefreshCw size={14} className={refreshing ? 'bx-spin' : ''} aria-hidden="true" />
          <span>{lang === 'ar' ? 'تحديث' : 'Refresh'}</span>
        </button>
      </div>
      {error && <div className="bx-inline-error">{error}</div>}
    </div>
  );
}
