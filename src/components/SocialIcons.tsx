import React from 'react';
import { Globe, MapPin } from 'lucide-react';
import { SocialIconKey } from '../data/socialLinks';

interface SocialPlatformIconProps {
  icon: SocialIconKey;
  className?: string;
}

export const SocialPlatformIcon: React.FC<SocialPlatformIconProps> = ({
  icon,
  className = 'h-5 w-5',
}) => {
  switch (icon) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.6h2.55l.38-2.95H13.5V8.56c0-.86.24-1.44 1.47-1.44h1.57V4.48A21 21 0 0 0 14.25 4.36c-2.27 0-3.82 1.38-3.82 3.92v2.17H7.88v2.95h2.55V21h3.07Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M20 11.7A8.3 8.3 0 0 1 7.8 19l-4.1 1.1 1.1-4A8.3 8.3 0 1 1 20 11.7Z" />
          <path d="M9.4 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.5c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3 0 .5.4.7 1 1.4 1.8 1.8.2.1.4.1.5 0l.6-.5c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5v.5c0 .4-.3.8-.7 1-.6.3-1.4.4-2.5 0-1.6-.6-3.4-2.2-4.2-3.9-.5-1-.4-1.9 0-2.6Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="2.2" y="5.2" width="19.6" height="13.6" rx="4" />
          <path d="m10 9.2 5.4 2.8-5.4 2.8V9.2Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.2 2.5C6.9 2.5 4 6.1 4 9.9c0 1.8.95 4 2.48 4.7.23.1.35.06.4-.15l.33-1.35c.04-.15.02-.28-.08-.4-.5-.6-.9-1.68-.9-2.7 0-2.6 1.97-5.1 5.33-5.1 2.9 0 4.94 1.98 4.94 4.82 0 3.2-1.62 5.42-3.72 5.42-1.16 0-2.03-.96-1.75-2.14.33-1.4.98-2.92.98-3.93 0-.9-.48-1.66-1.48-1.66-1.18 0-2.13 1.22-2.13 2.86 0 1.04.35 1.75.35 1.75l-1.42 6.02c-.36 1.56-.05 3.47-.02 3.66.02.1.14.13.2.05.08-.11 1.15-1.7 1.48-2.98l.63-2.46c.33.63 1.3 1.16 2.33 1.16 3.06 0 5.28-2.82 5.28-6.32 0-3.36-2.75-6.15-6.83-6.15Z" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3.2c-2.6 0-4.4 1.9-4.4 4.6v2.1c-.5-.2-1.1-.1-1.4.3-.3.4-.2 1 .3 1.3.5.3.9.5 1 .8.1.4-.3 1.1-1.3 1.8-.8.5-1.7.8-2.4 1 .4.7 1.3 1.1 2.3 1.3.4.1.6.4.6.8.1.4.4.7.9.7.6 0 1.3-.3 2.1-.3.8 0 1.4.7 2.3.7.9 0 1.5-.7 2.3-.7.8 0 1.5.3 2.1.3.5 0 .8-.3.9-.7 0-.4.2-.7.6-.8 1-.2 1.9-.6 2.3-1.3-.7-.2-1.6-.5-2.4-1-1-.7-1.4-1.4-1.3-1.8.1-.3.5-.5 1-.8.5-.3.6-.9.3-1.3-.3-.4-.9-.5-1.4-.3V7.8c0-2.7-1.8-4.6-4.4-4.6Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.24 3H21l-6.02 6.88L22 21h-5.54l-4.34-5.68L7.15 21H4.39l6.44-7.36L2 3h5.68l3.92 5.18L18.24 3Zm-.97 16.34h1.53L6.82 4.58H5.18l12.09 14.76Z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M21 4.2 3.2 11.1c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.2c.2.6 1 .8 1.5.3l2.6-2.5 4.7 3.5c.6.4 1.5.1 1.7-.7L22.3 5.5c.2-.9-.5-1.6-1.3-1.3Z" />
          <path d="m8 14.3 9.7-6.9-7.1 8.5-.3 3" />
        </svg>
      );
    case 'maps':
      return <MapPin className={className} aria-hidden="true" />;
    case 'website':
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
};
