export type ContactCategory = 'all' | 'government' | 'privateSector' | 'contactCenters' | 'emergency';

export interface ContactItem {
  id: string;
  nameEn: string;
  nameAr: string;
  abbreviation?: string;
  abbreviationAr?: string;
  shortNumber?: string;
  category: ContactCategory;
  descriptionEn: string;
  descriptionAr: string;
  badgeTextEn: string;
  badgeTextAr: string;
  phone: string;
  internationalPhone?: string;
  whatsapp?: string;
  xHandle?: string;
  instagramHandle?: string;
  snapchatHandle?: string;
  email?: string;
  website?: string;
  location?: string;
  workingHoursEn?: string;
  workingHoursAr?: string;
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

export type ReportStatus = 'pending' | 'resolved' | 'dismissed';

export interface ContactReportItem {
  id: string;
  contactId: string;
  contactNameEn: string;
  contactNameAr: string;
  contactData: ContactItem;
  reportedFields: string[];
  description: string;
  reporterName?: string;
  reporterPhone?: string;
  status: ReportStatus;
  createdAt: string;
  updatedAt?: string;
}

export type ImportantDateCategory = 'national' | 'holiday' | 'religious' | 'international';

export type ImportantDateCardStyle = 'royal' | 'emerald' | 'violet' | 'neutral';

export interface ImportantDateItem {
  id: string;
  titleEn: string;
  titleAr: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  category: ImportantDateCategory;
  cardStyle: ImportantDateCardStyle;
  descriptionEn?: string;
  descriptionAr?: string;
  updatedAt?: string;
}

export type NotificationType = 'info' | 'alert' | 'event' | 'update';

export interface NotificationViewer {
  uid: string;
  name?: string;
  phone?: string;
  readAt: string;
}

export interface NotificationItem {
  id: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
  type: NotificationType;
  targetType: 'all' | 'selected';
  targetUserIds: string[];
  readBy: Record<string, NotificationViewer>;
  deletedBy: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface AppUserItem {
  uid: string;
  customName?: string;
  displayNameEn?: string;
  phoneNumber?: string;
  formattedPhone?: string;
  jobTitle?: string;
  company?: string;
  email?: string;
}
