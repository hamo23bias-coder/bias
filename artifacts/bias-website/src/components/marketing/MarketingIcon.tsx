import {
  Compass,
  Share2,
  Megaphone,
  Search,
  PenTool,
  Palette,
  Clapperboard,
  Mic,
  Users,
  Target,
  BarChart3,
  Bot,
} from 'lucide-react';
import type { MarketingIconName } from '@/data/marketingData';

interface MarketingIconProps {
  name: MarketingIconName;
  size?: number;
  className?: string;
}

const ICONS = {
  Compass,
  Share2,
  Megaphone,
  Search,
  PenTool,
  Palette,
  Clapperboard,
  Mic,
  Users,
  Target,
  BarChart3,
  Bot,
} as const;

export function MarketingIcon({ name, size = 20, className }: MarketingIconProps) {
  const Icon = ICONS[name];
  return <Icon size={size} strokeWidth={1.9} className={className} aria-hidden="true" />;
}
