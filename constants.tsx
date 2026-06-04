
import React from 'react';
import { SourcePlatform, VisualTone } from './types';

export const PLATFORM_CONFIG = {
  [SourcePlatform.GOOGLE]: {
    color: 'bg-[#4285F4]',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg',
    brandColor: '#4285F4'
  },
  [SourcePlatform.WHATSAPP]: {
    color: 'bg-[#25D366]',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
    brandColor: '#25D366'
  },
  [SourcePlatform.FACEBOOK]: {
    color: 'bg-[#1877F2]',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg',
    brandColor: '#1877F2'
  },
  [SourcePlatform.INSTAGRAM]: {
    color: 'bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg',
    brandColor: '#E4405F'
  },
  [SourcePlatform.NONE]: {
    color: 'bg-gray-400',
    logoUrl: '', // No icon for none
    brandColor: '#9CA3AF'
  }
};

export const BRAND_ORANGE = '#FF8A3D';
export const NAVY_BLUE = '#425563';

export const ENVELOPE_COLORS = [
  { name: 'Pumpkin', value: '#FF8A3D' },
  { name: 'Peach', value: '#FFB37C' },
  { name: 'Sky Blue', value: '#3AB0FF' },
  { name: 'Lavender', value: '#A0A0FF' },
  { name: 'Mint', value: '#48D1CC' }
];

export const TONE_CONFIG = {
  [VisualTone.PROFESSIONAL]: 'bg-[#F8F9FA]',
  [VisualTone.CELEBRATION]: 'bg-[#FFF5F7]',
  [VisualTone.MINIMALIST]: 'bg-white'
};