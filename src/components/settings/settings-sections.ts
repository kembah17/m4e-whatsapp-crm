import {
  Coins,
  FileText,
  MessageSquare,
  LayoutGrid,
  Palette,
  PlugZap,
  Receipt,
  Shield,
  Tags,
  User,
  UsersRound,
  GitBranch,
  Timer,
  Zap,
  Globe,
  RefreshCw,
  ShieldCheck,
  Award,
  UserPlus,
  Crown,
  Headphones,
  Boxes,
  Gauge,
  type LucideIcon,
} from 'lucide-react';

/**
 * Settings information architecture for the redesigned page.
 *
 * The flat tab strip became a grouped left rail with a new Overview
 * landing. The URL query param stays `?tab=` (deep-linkable, and it
 * keeps the existing links in sidebar.tsx / header.tsx working) — we
 * just map the old values onto the new sections.
 */
export const SETTINGS_SECTIONS = [
  'overview',
  'profile',
  'security',
  'appearance',
  'whatsapp',
  'costs',
  'sms',
  'channels',
  'frequency-caps',
  'templates',
  'fields',
  'item-types',
  'deals',
  'recency',
  'branches',
  'quick-replies',
  'members',
  'website-sync',
  'trust-score',
  'invoicing',
  'loyalty-settings',
  'referral-settings',
  'tier-access',
  'support-settings',
] as const;

export type SettingsSection = (typeof SETTINGS_SECTIONS)[number];

export const DEFAULT_SECTION: SettingsSection = 'overview';

/** Rail grouping. `adminOnly` items are hidden for non-admins. */
export interface SectionMeta {
  id: SettingsSection;
  label: string;
  icon: LucideIcon;
  group: 'top' | 'account' | 'workspace';
}

export const SECTION_META: Record<SettingsSection, SectionMeta> = {
  overview: { id: 'overview', label: 'Overview', icon: LayoutGrid, group: 'top' },
  profile: { id: 'profile', label: 'Your profile', icon: User, group: 'account' },
  security: { id: 'security', label: 'Login & security', icon: Shield, group: 'account' },
  appearance: { id: 'appearance', label: 'Appearance', icon: Palette, group: 'account' },
  whatsapp: { id: 'whatsapp', label: 'WhatsApp', icon: PlugZap, group: 'workspace' },
  costs: { id: 'costs', label: 'WhatsApp Costs', icon: Receipt, group: 'workspace' },
  sms: { id: 'sms', label: 'SMS', icon: MessageSquare, group: 'workspace' },
  channels: { id: 'channels', label: 'Channels', icon: Globe, group: 'workspace' },
  'frequency-caps': { id: 'frequency-caps', label: 'Broadcast caps', icon: Gauge, group: 'workspace' },
  templates: { id: 'templates', label: 'Templates', icon: FileText, group: 'workspace' },
  fields: { id: 'fields', label: 'Fields & tags', icon: Tags, group: 'workspace' },
  'item-types': { id: 'item-types', label: 'Item types', icon: Boxes, group: 'workspace' },
  deals: { id: 'deals', label: 'Deals & currency', icon: Coins, group: 'workspace' },
  recency: { id: 'recency', label: 'Recency & segments', icon: Timer, group: 'workspace' },
  branches: { id: 'branches', label: 'Branches', icon: GitBranch, group: 'workspace' },
  'quick-replies': { id: 'quick-replies', label: 'Quick replies', icon: Zap, group: 'workspace' },
  members: { id: 'members', label: 'Team members', icon: UsersRound, group: 'workspace' },
  'website-sync': { id: 'website-sync', label: 'Website sync', icon: RefreshCw, group: 'workspace' },
  'trust-score': { id: 'trust-score', label: 'Trust Score', icon: ShieldCheck, group: 'workspace' },
  'invoicing': { id: 'invoicing', label: 'Invoicing', icon: FileText, group: 'workspace' },
  'loyalty-settings': { id: 'loyalty-settings', label: 'Loyalty Programme', icon: Award, group: 'workspace' },
  'referral-settings': { id: 'referral-settings', label: 'Referral Programme', icon: UserPlus, group: 'workspace' },
  'tier-access': { id: 'tier-access', label: 'Plan & Features', icon: Crown, group: 'workspace' },
  'support-settings': { id: 'support-settings', label: 'Support Desk', icon: Headphones, group: 'workspace' },
};

export const RAIL_GROUPS: { label: string | null; group: SectionMeta['group'] }[] = [
  { label: null, group: 'top' },
  { label: 'Account', group: 'account' },
  { label: 'Workspace', group: 'workspace' },
];

function isSection(value: string | null): value is SettingsSection {
  return !!value && (SETTINGS_SECTIONS as readonly string[]).includes(value);
}

/**
 * Resolve a raw `?tab=` value to a section. Legacy tabs from the old
 * flat layout collapse onto their new home (Tags + Custom fields → the
 * merged "Fields & tags" section). Anything unknown falls back to the
 * Overview landing.
 */
export function resolveSection(raw: string | null): SettingsSection {
  if (raw === 'tags' || raw === 'custom-fields') return 'fields';
  if (isSection(raw)) return raw;
  return DEFAULT_SECTION;
}
