export type ContactCategory = 'all' | 'government' | 'privateSector' | 'contactCenters' | 'emergency';

export interface ContactItem {
  id: string;
  nameEn: string;
  nameAr: string;
  shortNumber?: string;
  category: ContactCategory;
  descriptionEn: string;
  descriptionAr: string;
  badgeTextEn: string;
  badgeTextAr: string;
  phone: string;
  whatsapp?: string;
  xHandle?: string;
  instagramHandle?: string;
  snapchatHandle?: string;
  email?: string;
  website?: string;
  location?: string;
  isEmergency?: boolean;
  iconName?: string;
  updatedAt?: string;
}

export type EventCategory = 'conference' | 'national_day' | 'exhibition' | 'forum' | 'holiday';

export type EventGradient = 'leap' | 'hero' | 'iktva' | 'navy' | 'emerald' | 'gold';

export interface EventItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: EventCategory;
  descriptionEn: string;
  descriptionAr: string;
  startDate: string;
  endDate: string;
  dateDisplayEn: string;
  dateDisplayAr: string;
  venueEn: string;
  venueAr: string;
  website?: string;
  gradientTheme: EventGradient;
  isPromoted?: boolean;
  updatedAt?: string;
}
