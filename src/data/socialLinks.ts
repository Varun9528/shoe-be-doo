export type SocialIconKey =
  | 'instagram'
  | 'facebook'
  | 'whatsapp'
  | 'youtube'
  | 'pinterest'
  | 'snapchat'
  | 'x'
  | 'telegram'
  | 'website'
  | 'maps';

export interface SocialLinkItem {
  id: string;
  platform: string;
  label: string;
  description: string;
  url: string;
  icon: SocialIconKey;
  enabled: boolean;
  displayOrder: number;
}

export interface StoreSocialConfig {
  storeName: string;
  tagline: string;
  introduction: string;
  subtitle: string;
}

export const STORE_SOCIAL_INFO: StoreSocialConfig = {
  storeName: 'SHOE BE DOO',
  tagline: 'STEP INTO YOUR STYLE.',
  introduction: 'FOLLOW OUR SNEAKER WORLD.',
  subtitle: 'Official social channels for drops, lookbooks, unboxings, and showroom updates.',
};

/**
 * Configurable social media links for SHOE BE DOO (/social).
 * Add an official URL and set enabled: true when ready to activate any channel.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    label: 'Lookbook & Daily Drops',
    description: 'Studio plates, on-foot styling, and curated wall releases.',
    url: '',
    icon: 'instagram',
    enabled: false,
    displayOrder: 1,
  },
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    label: 'Direct Showroom Inquiry',
    description: 'Connect directly with the SHOE BE DOO showroom desk.',
    url: '',
    icon: 'whatsapp',
    enabled: false,
    displayOrder: 2,
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    label: 'Unboxings & Close-Ups',
    description: 'Detailed silhouette walkthroughs and material studies.',
    url: '',
    icon: 'youtube',
    enabled: false,
    displayOrder: 3,
  },
  {
    id: 'maps',
    platform: 'Google Maps / Store Location',
    label: 'Visit The Physical Showroom',
    description: 'Open verified storefront directions once configured.',
    url: '',
    icon: 'maps',
    enabled: false,
    displayOrder: 4,
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    label: 'Community & Events',
    description: 'Showroom announcements and seasonal highlights.',
    url: '',
    icon: 'facebook',
    enabled: false,
    displayOrder: 5,
  },
  {
    id: 'pinterest',
    platform: 'Pinterest',
    label: 'Sneaker Moodboards',
    description: 'Curated editorial photography and rotation inspiration.',
    url: '',
    icon: 'pinterest',
    enabled: false,
    displayOrder: 6,
  },
  {
    id: 'snapchat',
    platform: 'Snapchat',
    label: 'Showroom Snaps',
    description: 'Behind-the-scenes unboxings and fresh shelf previews.',
    url: '',
    icon: 'snapchat',
    enabled: false,
    displayOrder: 7,
  },
  {
    id: 'x',
    platform: 'X / Twitter',
    label: 'Real-Time Drop Alerts',
    description: 'Instant notices on newly curated arrivals.',
    url: '',
    icon: 'x',
    enabled: false,
    displayOrder: 8,
  },
  {
    id: 'telegram',
    platform: 'Telegram',
    label: 'Broadcast Channel',
    description: 'Direct updates on archive pairs and releases.',
    url: '',
    icon: 'telegram',
    enabled: false,
    displayOrder: 9,
  },
  {
    id: 'website',
    platform: 'Official Website',
    label: 'Online Sneaker Showroom',
    description: 'Explore all forty curated models across eight brands.',
    url: '',
    icon: 'website',
    enabled: false,
    displayOrder: 10,
  },
];
