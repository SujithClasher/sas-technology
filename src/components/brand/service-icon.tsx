import {
  Building2,
  Code2,
  Database,
  FileText,
  Frame,
  Globe,
  Layers,
  Layout,
  Megaphone,
  MonitorSmartphone,
  MousePointerClick,
  Package,
  Palette,
  PenTool,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const ICON_MAP: Record<ServiceItem["icon"], LucideIcon> = {
  megaphone: Megaphone,
  "file-text": FileText,
  search: Search,
  "mouse-pointer-click": MousePointerClick,
  "share-2": Share2,
  users: Users,
  target: Target,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  "code-2": Code2,
  smartphone: Smartphone,
  globe: Globe,
  terminal: Terminal,
  database: Database,
  "shopping-bag": ShoppingBag,
  layers: Layers,
  store: Store,
  "building-2": Building2,
  package: Package,
  sparkles: Sparkles,
  layout: Layout,
  "monitor-smartphone": MonitorSmartphone,
  zap: Zap,
  "pen-tool": PenTool,
  rocket: Rocket,
  palette: Palette,
  frame: Frame,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem["icon"];
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
