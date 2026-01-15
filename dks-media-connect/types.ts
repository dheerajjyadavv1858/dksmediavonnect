export interface NavItem {
  label: string;
  href: string;
}

export enum ButtonVariant {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  GHOST = 'GHOST'
}

export interface CreatorStats {
  followers: string;
  niche: string;
  engagement: string;
}