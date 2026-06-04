
export enum SourcePlatform {
  GOOGLE = 'Google',
  WHATSAPP = 'WhatsApp',
  FACEBOOK = 'Facebook',
  INSTAGRAM = 'Instagram',
  NONE = 'None'
}

export enum VisualTone {
  PROFESSIONAL = 'Professional',
  CELEBRATION = 'Celebration',
  MINIMALIST = 'Minimalist'
}

export interface ReviewData {
  companyName: string;
  reviewerName: string;
  reviewDate: string;
  logoUrl: string | null;
  platform: SourcePlatform;
  reviewText: string;
  rating: number;
  tone: VisualTone;
  envelopeColor: string;
  handle?: string;
}

export type Step = 1 | 2 | 3 | 4;