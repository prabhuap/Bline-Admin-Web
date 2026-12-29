import React, { useState } from 'react';
import { ContactItem, EventItem, ImportantDateItem } from '../types';
import {
  Phone,
  MessageCircle,
  ExternalLink,
  Mail,
  MapPin,
  Clock,
  Copy,
  Contact,
  ChevronRight,
  Share2,
  Calendar,
  Globe,
  Search,
  SlidersHorizontal,
  Building2,
  LayoutGrid,
  Bell,
  MoreHorizontal,
  Compass,
  X,
  Camera,
  AtSign,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  HeartHandshake,
  Flag,
} from 'lucide-react';

interface LivePreviewProps {
  contactPreview?: Partial<ContactItem> | null;
  eventPreview?: Partial<EventItem> | null;
  activeTab?: 'directory' | 'events' | 'importantDates';
  allContacts?: ContactItem[];
  importantDates?: ImportantDateItem[];
}

export const LivePreview: React.FC<LivePreviewProps> = ({
  contactPreview,
  eventPreview,
  activeTab = 'directory',
  allContacts = [],
  importantDates = [],
}) => {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [viewMode, setViewMode] = useState<'directory' | 'sheet' | 'home'>('directory');

  const isAr = lang === 'ar';

  // Default baseline contact matching screenshot if none selected
  const defaultContact: ContactItem = {
    id: 'amer-199099',
    nameEn: 'Amer — Gov Contact Center',
    nameAr: 'آمر — مركز الاتصال الوطني الموحد',
    shortNumber: '199099',
    category: 'contactCenters',
    descriptionEn: 'Unified Electronic Government Inquiries',
    descriptionAr: 'الرد على استفسارات التعاملات الإلكترونية الحكومية',
    badgeTextEn: 'DIGITAL GOV',
    badgeTextAr: 'حكومة رقمية',
    phone: '199099',
    whatsapp: '+966112948888',
    xHandle: '@Amer_Center',
    instagramHandle: 'amer_gov',
    snapchatHandle: 'amer_center',
    email: 'info@199099.gov.sa',
    website: 'amer.gov.sa',
    workingHoursEn: '24/7 (All Days)',
    workingHoursAr: 'على مدار الساعة (24/7)',
    isEmergency: false,
  };

  const c: ContactItem = {
    ...defaultContact,
    ...(contactPreview || {}),
  } as ContactItem;

  const hasWhatsapp = Boolean(
    c.whatsapp &&
      c.whatsapp.trim() &&
      !['null', 'n/a', 'none', '-', '—'].includes(c.whatsapp.trim().toLowerCase()) &&
      /\d/.test(c.whatsapp)
  );

  const formatAbbreviation = (abbr?: string) => {
    if (!abbr) return '';
    const cleaned = abbr.trim().replace(/^\(+/, '').replace(/\)+$/, '').trim();
    return cleaned ? `(${cleaned})` : '';
  };

  const localizedAbbreviation = formatAbbreviation(
    isAr ? c.abbreviationAr || c.abbreviation : c.abbreviation || c.abbreviationAr
  );

  const hasSocial = Boolean(
    c.xHandle?.trim() || c.instagramHandle?.trim() || c.snapchatHandle?.trim() || hasWhatsapp
  );

  // Baseline contact cards matching Screenshot 1
  const baselineCards: {
    id: string;
    nameEn: string;
    nameAr: string;
    shortNumber: string;
    isEmergency?: boolean;
    badgeEn?: string;
    badgeAr?: string;
  }[] = [
    {
      id: 'amer',
      nameEn: 'Amer — Gov Contact Center',
      nameAr: 'آمر — مركز الاتصال الوطني الموحد',
      shortNumber: '199099',
    },
    {
      id: '911',
      nameEn: 'Unified Emergency Center (911)',
      nameAr: 'المركز الوطني للعمليات الأمنية (911)',
      shortNumber: '911',
      isEmergency: true,
      badgeEn: 'EMERGENCY',
      badgeAr: 'طوارئ',
    },
    {
      id: '1900',
      nameEn: 'Ministry of Commerce',
      nameAr: 'وزارة التجارة',
      shortNumber: '1900',
    },
    {
      id: '937',
      nameEn: 'Ministry of Health',
      nameAr: 'وزارة الصحة',
      shortNumber: '937',
    },
    {
      id: '199033',
      nameEn: 'Najm for Insurance Services',
      nameAr: 'شركة نجم لخدمات التأمين',
      shortNumber: '199033',
    },
    {
      id: '900',
      nameEn: 'stc — Customer Care',
      nameAr: 'إس تي سي — العناية بالعملاء',
      shortNumber: '900',
    },
  ];

  // Helper to extract clean domain/handle text
  const cleanHandle = (val?: string, fallback = '') => {
    if (!val) return fallback;
    return val.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  };

  // 9 channels matching Screenshot 2
  const channels = [
    {
      id: 'x',
      nameEn: 'X / Twitter',
      nameAr: 'منصة إكس',
      subEn: c.xHandle || '@Amer_Center',
      subAr: c.xHandle || '@Amer_Center',
      bgClass: 'bg-black text-white',
      icon: <span className="font-extrabold text-sm leading-none">𝕏</span>,
    },
    {
      id: 'instagram',
      nameEn: 'Instagram',
      nameAr: 'إنستغرام',
      subEn: c.instagramHandle ? `@${c.instagramHandle}` : 'Official Feed',
      subAr: c.instagramHandle ? `@${c.instagramHandle}` : 'الحساب الرسمي',
      bgClass: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white',
      icon: <Camera className="w-4 h-4" />,
    },
    {
      id: 'website',
      nameEn: 'Website',
      nameAr: 'الموقع الرسمي',
      subEn: cleanHandle(c.website, 'amer.gov.sa'),
      subAr: cleanHandle(c.website, 'amer.gov.sa'),
      bgClass: 'bg-[#2563EB] text-white',
      icon: <Globe className="w-4 h-4" />,
    },
    {
      id: 'email',
      nameEn: 'Email Support',
      nameAr: 'البريد الإلكتروني',
      subEn: c.email || 'info@199099.gov.sa',
      subAr: c.email || 'info@199099.gov.sa',
      bgClass: 'bg-[#F59E0B] text-white',
      icon: <Mail className="w-4 h-4" />,
    },
    {
      id: 'snapchat',
      nameEn: 'Snapchat',
      nameAr: 'سناب شات',
      subEn: c.snapchatHandle ? `@${c.snapchatHandle}` : 'Stories',
      subAr: c.snapchatHandle ? `@${c.snapchatHandle}` : 'قصص رسمية',
      bgClass: 'bg-[#FFFC00] text-black',
      icon: <MessageSquare className="w-4 h-4" />,
    },
    {
      id: 'whatsapp',
      nameEn: 'WhatsApp',
      nameAr: 'واتساب',
      subEn: 'Direct Chat',
      subAr: 'محادثة فورية',
      bgClass: 'bg-[#25D366] text-white',
      icon: <MessageCircle className="w-4 h-4" />,
    },
    {
      id: 'sms',
      nameEn: 'SMS Support',
      nameAr: 'رسائل SMS',
      subEn: c.shortNumber || '199099',
      subAr: c.shortNumber || '199099',
      bgClass: 'bg-[#7C3AED] text-white',
      icon: <Phone className="w-4 h-4" />,
    },
    {
      id: 'location',
      nameEn: 'Locations',
      nameAr: 'الفروع والمواقع',
      subEn: 'Nearest HQ',
      subAr: 'المقر الرئيسي',
      bgClass: 'bg-[#0D9488] text-white',
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: 'share',
      nameEn: 'Share Card',
      nameAr: 'مشاركة البطاقة',
      subEn: 'Send vCard',
      subAr: 'إرسال جهة اتصال',
      bgClass: 'bg-[#334155] text-white',
      icon: <Share2 className="w-4 h-4" />,
    },
  ];

  return (
    <div className="bg-slate-900 p-3 sm:p-5 rounded-3xl shadow-2xl flex flex-col items-center w-full max-w-[360px] mx-auto select-none">
      {/* Top Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 text-slate-400 text-xs mb-3 px-1">
        <span className="font-bold tracking-wider text-slate-300 text-[11px] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          LIVE PREVIEW
        </span>

        {/* View Mode & Language Toggles */}
        <div className="flex items-center gap-2">
          {activeTab === 'directory' && (
            <div className="flex items-center bg-slate-800 rounded-full p-0.5 text-[10px]">
              <button
                onClick={() => setViewMode('directory')}
                className={`px-2 py-0.5 rounded-full font-medium transition cursor-pointer ${
                  viewMode === 'directory'
                    ? 'bg-brand-purple text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Cards
              </button>
              <button
                onClick={() => setViewMode('sheet')}
                className={`px-2 py-0.5 rounded-full font-medium transition cursor-pointer ${
                  viewMode === 'sheet'
                    ? 'bg-brand-purple text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sheet
              </button>
              <button
                onClick={() => setViewMode('home')}
                className={`px-2 py-0.5 rounded-full font-medium transition cursor-pointer ${
                  viewMode === 'home'
                    ? 'bg-brand-purple text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Home
              </button>
            </div>
          )}

          <button
            onClick={() => setLang(isAr ? 'en' : 'ar')}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-white px-2 py-1 rounded-full text-[10px] font-medium transition cursor-pointer"
            title="Toggle Preview Language"
          >
            <Globe className="w-3 h-3 text-emerald-400" />
            {isAr ? 'English' : 'عربي'}
          </button>
        </div>
      </div>

      {/* Mobile Device Frame */}
      <div
        className="w-full max-w-[324px] bg-[#f8f9fa] rounded-[36px] shadow-2xl border-4 border-slate-700 relative overflow-hidden flex flex-col min-h-[600px] sm:min-h-[640px] text-slate-900"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top Status Bar (Matches Screenshot: 9:11, icons) */}
        <div className="pt-2 px-4 flex justify-between items-center text-[11px] text-slate-700 font-bold z-20">
          <span>9:11</span>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-2.5 border border-slate-700 rounded-xs inline-block relative">
              <span className="absolute inset-0.5 bg-slate-700 rounded-2xs" />
            </span>
            <div className="w-4 h-2.5 border border-slate-700 rounded-sm p-[1px] flex items-center">
              <div className="w-2.5 h-full bg-slate-800 rounded-xs" />
            </div>
          </div>
        </div>

        {/* Directory / Home Screen View */}
        {activeTab === 'directory' && viewMode === 'home' ? (
          <div className="flex-1 flex flex-col pt-3 px-3 relative overflow-hidden">
            <div className="flex items-center justify-between px-1 mb-3">
              <div>
                <div className="text-[10px] text-slate-400 font-medium">
                  {isAr ? 'مرحباً بعودتك' : 'Welcome back'}
                </div>
                <h1 className="text-base font-extrabold text-slate-900 tracking-tight font-sans">
                  Bline KSA
                </h1>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#E6F9F3] text-[#00A878] border border-[#00C48C]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C48C]" />
                {isAr ? 'متاح' : 'Available'}
              </span>
            </div>

            <div className="text-xs font-extrabold text-slate-900 px-1 mb-2">
              {isAr ? 'الخدمات' : 'Services'}
            </div>

            {/* Horizontal scrollable compact Service Cards (Release view: launched features only) */}
            <div className="flex items-stretch gap-2 overflow-x-auto no-scrollbar pb-2">
              <div className="w-[96px] h-[84px] flex-shrink-0 bg-white rounded-xl border border-slate-200/80 p-2.5 flex flex-col justify-between shadow-2xs">
                <div className="w-7 h-7 rounded-lg bg-[#E6F9F3] flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-[#00C48C]" />
                </div>
                <div className="text-[10px] font-bold text-slate-900 leading-tight line-clamp-2">
                  {isAr ? 'المناسبات المهمة' : 'Important Dates'}
                </div>
              </div>
            </div>
            <p className="text-[9px] text-slate-400 px-1 mt-1">
              {isAr
                ? 'الميزات القادمة مخفية في إصدار المتجر.'
                : 'Coming-soon services are hidden in release builds.'}
            </p>
          </div>
        ) : activeTab === 'directory' ? (
          <div className="flex-1 flex flex-col pt-3 px-3 relative overflow-hidden">
            {/* Title Header */}
            <h1 className="text-base font-extrabold text-slate-900 px-1 mb-3 tracking-tight font-sans">
              {isAr ? 'دليل معلومات الاتصال' : 'Contact Information Directory'}
            </h1>

            {/* Search Bar (Matches Screenshot 1) */}
            <div className="relative flex items-center mb-3">
              <div className="w-full flex items-center bg-white border border-slate-200/90 rounded-2xl px-3 py-2 shadow-xs">
                <Search className="w-4 h-4 text-slate-400 flex-shrink-0 mr-2 rtl:mr-0 rtl:ml-2" />
                <span className="text-[11px] text-slate-400 truncate flex-1">
                  {isAr
                    ? 'ابحث عن الجهات أو الوزارات أو الأرقام...'
                    : 'Search entities, ministries, or number...'}
                </span>
                <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Filter Pills (Matches Screenshot 1) */}
            <div className="flex items-center gap-1.5 mb-3 overflow-x-hidden">
              {/* All Numbers Pill (Active Deep Purple) */}
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-[#3B1257] text-white rounded-full text-[10px] font-bold shadow-xs flex-shrink-0">
                <LayoutGrid className="w-3 h-3" />
                <span>{isAr ? 'جميع الأرقام' : 'All Numbers'}</span>
              </div>

              {/* Emergency Reporting Pill */}
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-semibold border border-slate-200 flex-shrink-0">
                <ShieldAlert className="w-3 h-3 text-slate-500" />
                <span>{isAr ? 'البلاغات الطارئة' : 'Emergency Reporting'}</span>
              </div>

              {/* Government Sectors Pill */}
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-semibold border border-slate-200 flex-shrink-0">
                <Building2 className="w-3 h-3 text-slate-500" />
                <span>{isAr ? 'القطاعات الحكومية' : 'Government Sectors'}</span>
              </div>

              {/* Commercial / Private Sectors Pill */}
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-semibold border border-slate-200 flex-shrink-0">
                <Building2 className="w-3 h-3 text-slate-500" />
                <span>{isAr ? 'القطاع التجاري / الخاص' : 'Commercial / Private Sectors'}</span>
              </div>

              {/* Non-Profits Sector Pill */}
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-semibold border border-slate-200 flex-shrink-0">
                <HeartHandshake className="w-3 h-3 text-slate-500" />
                <span>{isAr ? 'القطاع غير الربحي' : 'Non-Profits Sector'}</span>
              </div>
            </div>

            {/* Contact Cards List (Matches Screenshot 1) */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-16">
              {/* Active Selected Card from Editor */}
              <div
                onClick={() => setViewMode('sheet')}
                className={`bg-white rounded-xl p-3 border transition cursor-pointer shadow-xs hover:border-brand-purple ${
                  c.isEmergency
                    ? 'border-red-300 bg-red-50/10'
                    : 'border-slate-200 ring-2 ring-brand-purple/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0 pr-2 rtl:pr-0 rtl:pl-2">
                    <div className="text-[12px] font-bold text-slate-900 truncate">
                      {isAr ? c.nameAr || c.nameEn : c.nameEn || c.nameAr}
                    </div>
                    {localizedAbbreviation && (
                      <div className={`text-[10px] font-semibold text-slate-600 leading-tight truncate ${isAr ? 'font-cairo' : ''}`}>
                        {localizedAbbreviation}
                      </div>
                    )}

                    <div className="flex items-center gap-2 mt-0.5">
                      {c.shortNumber || c.phone || c.internationalPhone ? (
                        <span
                          className={`text-lg font-black tracking-tight ${
                            c.isEmergency ? 'text-red-600' : 'text-slate-900'
                          }`}
                        >
                          {c.shortNumber || c.phone || c.internationalPhone}
                        </span>
                      ) : c.email ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#00A878] truncate">
                          <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{c.email}</span>
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">
                          {isAr ? 'عرض التفاصيل' : 'View details'}
                        </span>
                      )}
                      {c.isEmergency && (
                        <span className="text-[8px] font-bold text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                          {isAr ? c.badgeTextAr || 'طوارئ' : c.badgeTextEn || 'EMERGENCY'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Vertical Divider & Chevron */}
                  <div className="flex items-center pl-2 rtl:pl-0 rtl:pr-2 border-l rtl:border-l-0 rtl:border-r border-slate-100">
                    <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                  </div>
                </div>
              </div>

              {/* Remaining Baseline Cards */}
              {baselineCards
                .filter((b) => b.shortNumber !== c.shortNumber)
                .slice(0, 4)
                .map((b) => (
                  <div
                    key={b.id}
                    onClick={() => setViewMode('sheet')}
                    className={`bg-white rounded-xl p-3 border border-slate-200 shadow-xs cursor-pointer hover:border-slate-300 transition ${
                      b.isEmergency ? 'border-red-200 bg-red-50/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0 pr-2 rtl:pr-0 rtl:pl-2">
                        <div className="text-[12px] font-bold text-slate-900 truncate">
                          {isAr ? b.nameAr : b.nameEn}
                        </div>

                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className={`text-lg font-black tracking-tight ${
                              b.isEmergency ? 'text-red-600' : 'text-slate-900'
                            }`}
                          >
                            {b.shortNumber}
                          </span>
                          {b.isEmergency && (
                            <span className="text-[8px] font-bold text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                              {isAr ? b.badgeAr : b.badgeEn}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center pl-2 rtl:pl-0 rtl:pr-2 border-l rtl:border-l-0 rtl:border-r border-slate-100">
                        <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Contact Details Bottom Sheet Overlay (Matches new example design) */}
            {viewMode === 'sheet' && (
              <div 
                onClick={() => setViewMode('directory')}
                className="absolute inset-0 z-30 flex flex-col justify-end bg-black/50 backdrop-blur-[1px] animate-fadeIn"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-t-[32px] p-4 shadow-2xl animate-slideUp flex flex-col max-h-[90%] overflow-y-auto no-scrollbar"
                  dir={isAr ? 'rtl' : 'ltr'}
                >
                  {/* Top Drag Handle */}
                  <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mt-1 mb-4 flex-shrink-0" />

                  {/* Header Row: Title & Dark Squircle Share Button (matches Screenshot) */}
                  <div className="flex items-center justify-between gap-3 pb-3 flex-shrink-0">
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[17px] font-extrabold text-slate-900 truncate">
                        {isAr ? c.nameAr || c.nameEn : c.nameEn || c.nameAr}
                      </h2>
                      {localizedAbbreviation && (
                        <div className={`text-xs font-semibold text-slate-600 truncate ${isAr ? 'font-cairo' : ''}`}>
                          {localizedAbbreviation}
                        </div>
                      )}
                    </div>

                    {/* Dark Squircle Share Button */}
                    <button
                      className="w-10 h-10 rounded-2xl bg-[#2C3240] hover:bg-slate-900 text-white flex items-center justify-center transition shadow-xs flex-shrink-0 cursor-pointer"
                      title="Share Contact"
                      onClick={() => {
                        const displayName = isAr ? c.nameAr || c.nameEn : c.nameEn || c.nameAr;
                        const label = localizedAbbreviation ? `${displayName} ${localizedAbbreviation}` : displayName;
                        alert(`Share contact: ${label} (${c.shortNumber || c.phone || c.internationalPhone || c.email || ''})`);
                      }}
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Contact Detail Cards (Vertical Stack matching screenshot) */}
                  <div className="space-y-2.5 flex-shrink-0">
                    {/* 1. Contact Center - only if shortNumber exists */}
                    {c.shortNumber && c.shortNumber.trim() && (
                      <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {isAr ? 'مركز الاتصال:' : 'Contact Center:'}
                          </div>
                          <div className="text-sm font-bold text-slate-900 mt-0.5">
                            {c.shortNumber}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Phone className="w-4 h-4" />
                          <Copy className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}

                    {/* 2. Email */}
                    {c.email && (
                      <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {isAr ? 'البريد الإلكتروني: (الأحد - الخميس / 08:00 ص - 04:00 م)' : 'Email: (Sun - Thu / 08:00 am - 04:00 pm)'}
                          </div>
                          <div className="text-sm font-bold text-slate-900 mt-0.5">
                            {c.email}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Mail className="w-4 h-4" />
                          <Copy className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}

                    {/* 3. WhatsApp Direct */}
                    {hasWhatsapp && (
                      <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {isAr ? 'واتساب المباشر: (24/7)' : 'WhatsApp Direct: (24/7)'}
                          </div>
                          <div className="text-sm font-bold text-slate-900 mt-0.5">
                            {c.whatsapp}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <MessageSquare className="w-4 h-4" />
                          <Copy className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}

                    {/* 4. Official Website */}
                    {c.website && (
                      <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {isAr ? 'الموقع الإلكتروني الرسمي:' : 'Official Website:'}
                          </div>
                          <div className="text-sm font-bold text-slate-900 mt-0.5">
                            {cleanHandle(c.website)}
                          </div>
                        </div>
                        <Globe className="w-4 h-4 text-slate-400" />
                      </div>
                    )}

                    {/* 5. Customer Center Working Times */}
                    <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-500 font-medium">
                          {isAr ? 'أوقات عمل مركز العملاء:' : 'Customer Center Working Times:'}
                        </div>
                        <div className="text-sm font-bold text-slate-900 mt-0.5">
                          {isAr
                            ? c.workingHoursAr || 'الأحد - الخميس / 08:00 ص - 04:00 م'
                            : c.workingHoursEn || 'Sun - Thu / 08:00 am - 04:00 pm'}
                        </div>
                      </div>
                      <Clock className="w-4 h-4 text-slate-400" />
                    </div>

                    {/* 6. Local / Direct Phone (if phone is different from shortNumber) */}
                    {c.phone && c.phone !== c.shortNumber && (
                      <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {c.internationalPhone?.trim()
                              ? isAr
                                ? 'رقم الاتصال المحلي / المباشر:'
                                : 'Local / Direct Phone:'
                              : isAr
                              ? 'رقم الاتصال المباشر / الدولي:'
                              : 'Direct / International Phone:'}
                          </div>
                          <div className="text-sm font-bold text-slate-900 mt-0.5">
                            {c.phone}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Phone className="w-4 h-4" />
                          <Copy className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}

                    {/* 7. International Contact Number */}
                    {c.internationalPhone?.trim() && (
                      <div className="bg-[#F6F7F9] rounded-2xl px-4 py-2.5 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {isAr ? 'رقم الاتصال الدولي:' : 'International Contact Number:'}
                          </div>
                          <div className="text-sm font-bold text-slate-900 mt-0.5" dir="ltr">
                            {c.internationalPhone}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Phone className="w-4 h-4" />
                          <Copy className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Social Media Section (only rendered when entity has verified social channels) */}
                  {hasSocial && (
                    <div className="bg-[#F6F7F9] rounded-2xl p-4 mt-3 mb-2 flex-shrink-0">
                      <div className="text-xs font-semibold text-slate-700 mb-3">
                        {isAr ? 'وسائل التواصل الاجتماعي:' : 'Social Media:'}
                      </div>

                      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
                        {/* X / Twitter */}
                        {c.xHandle?.trim() && (
                          <div className="w-[88px] h-[92px] bg-white rounded-2xl shadow-xs border border-slate-100 flex flex-col items-center justify-center p-2 flex-shrink-0">
                            <div className="w-9 h-9 bg-black text-white rounded-xl flex items-center justify-center font-bold text-sm leading-none shadow-xs">
                              𝕏
                            </div>
                            <span className="text-[10px] font-bold text-slate-800 mt-2 truncate w-full text-center">
                              {c.xHandle}
                            </span>
                          </div>
                        )}

                        {/* Instagram */}
                        {c.instagramHandle?.trim() && (
                          <div className="w-[88px] h-[92px] bg-white rounded-2xl shadow-xs border border-slate-100 flex flex-col items-center justify-center p-2 flex-shrink-0">
                            <div className="w-9 h-9 bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white rounded-xl flex items-center justify-center shadow-xs">
                              <Camera className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-800 mt-2 truncate w-full text-center">
                              @{c.instagramHandle.replace(/^@/, '')}
                            </span>
                          </div>
                        )}

                        {/* Snapchat */}
                        {c.snapchatHandle?.trim() && (
                          <div className="w-[88px] h-[92px] bg-white rounded-2xl shadow-xs border border-slate-100 flex flex-col items-center justify-center p-2 flex-shrink-0">
                            <div className="w-9 h-9 bg-[#FFFC00] text-black rounded-xl flex items-center justify-center shadow-xs">
                              <MessageSquare className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-800 mt-2 truncate w-full text-center">
                              @{c.snapchatHandle.replace(/^@/, '')}
                            </span>
                          </div>
                        )}

                        {/* WhatsApp */}
                        {hasWhatsapp && (
                          <div className="w-[88px] h-[92px] bg-white rounded-2xl shadow-xs border border-slate-100 flex flex-col items-center justify-center p-2 flex-shrink-0">
                            <div className="w-9 h-9 bg-[#25D366] text-white rounded-xl flex items-center justify-center shadow-xs">
                              <MessageCircle className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-800 mt-2 truncate w-full text-center">
                              {isAr ? 'واتساب' : 'WhatsApp'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Report Misinformation Button Preview */}
                  <div className="mt-3 w-full py-2 px-3 rounded-xl border border-red-200 bg-red-50/60 text-red-600 text-[11px] font-semibold flex items-center justify-center gap-1.5 flex-shrink-0">
                    <Flag className="w-3.5 h-3.5" />
                    <span>{isAr ? 'الإبلاغ عن معلومات غير صحيحة' : 'Report Incorrect Info'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activeTab === 'importantDates' ? (
          /* Important Dates Timeline Preview */
          <div className="flex-1 flex flex-col pt-3 px-3 relative overflow-hidden">
            <h1 className="text-base font-extrabold text-slate-900 px-1 mb-2 tracking-tight font-sans">
              {isAr ? 'المناسبات المهمة' : 'Important Dates'}
            </h1>
            <div className="flex items-center text-[9px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-2 mb-3">
              <span className="w-10">{isAr ? 'التاريخ' : 'DATE'}</span>
              <span className="w-5" />
              <span className="flex-1">{isAr ? 'المناسبات' : 'EVENTS'}</span>
            </div>
            <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar pb-16">
              {importantDates
                .filter((d) => (d.endDate || d.startDate) >= new Date().toISOString().slice(0, 10))
                .sort((a, b) => a.startDate.localeCompare(b.startDate))
                .slice(0, 6)
                .map((item, idx) => {
                  const dt = new Date(`${item.startDate}T00:00:00`);
                  const day = String(dt.getDate()).padStart(2, '0');
                  const weekday = dt
                    .toLocaleDateString(isAr ? 'ar-SA' : 'en-US', { weekday: 'short' })
                    .toUpperCase();
                  const isMultiDay = Boolean(item.endDate && item.endDate !== item.startDate);
                  let rangeLabel = '';
                  if (isMultiDay) {
                    const endDt = new Date(`${item.endDate}T00:00:00`);
                    const days = Math.max(1, Math.round((endDt.getTime() - dt.getTime()) / 86400000) + 1);
                    const locale = isAr ? 'ar-SA' : 'en-US';
                    const startMonth = dt.toLocaleDateString(locale, { month: 'short' });
                    const endMonth = endDt.toLocaleDateString(locale, { month: 'short' });
                    if (dt.getFullYear() === endDt.getFullYear() && dt.getMonth() === endDt.getMonth()) {
                      rangeLabel = isAr
                        ? `${dt.getDate()}-${endDt.getDate()} ${startMonth} (${days} أيام)`
                        : `${startMonth} ${dt.getDate()}-${endDt.getDate()} (${days} Days)`;
                    } else {
                      rangeLabel = isAr
                        ? `${dt.getDate()} ${startMonth} - ${endDt.getDate()} ${endMonth} (${days} أيام)`
                        : `${startMonth} ${dt.getDate()} - ${endMonth} ${endDt.getDate()} (${days} Days)`;
                    }
                  }
                  const cardBg =
                    item.cardStyle === 'royal'
                      ? 'bg-[#4F008C] text-white'
                      : item.cardStyle === 'emerald'
                      ? 'bg-[#00C48C] text-white'
                      : item.cardStyle === 'violet'
                      ? 'bg-[#7311D4] text-white'
                      : 'bg-white text-slate-900 border border-slate-200';
                  return (
                    <div key={item.id} className="flex items-stretch gap-1">
                      <div className="w-10 pt-1">
                        <div className="text-sm font-extrabold leading-none text-slate-900">
                          {day}
                        </div>
                        <div className="text-[8px] font-bold text-slate-400 mt-0.5">
                          {weekday}
                        </div>
                      </div>
                      <div className="w-5 flex flex-col items-center relative">
                        <div className="w-px bg-slate-200 absolute top-0 bottom-0" />
                        <div
                          className={`mt-2 z-10 rounded-full ${
                            idx === 0
                              ? 'w-2.5 h-2.5 bg-[#00C48C] ring-2 ring-[#E6F9F3]'
                              : 'w-2 h-2 bg-white border-2 border-slate-300'
                          }`}
                        />
                      </div>
                      <div className={`flex-1 rounded-lg px-3 py-2.5 text-[11px] font-semibold shadow-2xs flex items-center justify-between gap-2 ${cardBg}`}>
                        <span>{isAr ? item.titleAr || item.titleEn : item.titleEn}</span>
                        {rangeLabel && (
                          <span className="text-[9px] opacity-85 whitespace-nowrap">
                            {rangeLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ) : (
          /* Events Screen Preview */
          <div className="flex-1 flex flex-col pt-3 px-3 relative overflow-hidden">
            <h1 className="text-base font-extrabold text-slate-900 px-1 mb-3 tracking-tight font-sans">
              {isAr ? 'الفعاليات والمناسبات' : 'National Events & Dates'}
            </h1>

            {/* Event Card Preview */}
            <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar pb-16">
              <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-cyan-700 text-white rounded-2xl p-4 shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {eventPreview?.category || 'CONFERENCE'}
                    </span>
                    <h3 className="text-sm font-extrabold mt-1">
                      {isAr
                        ? eventPreview?.titleAr || 'مؤتمر ليب العالمي ٢٠٢٥'
                        : eventPreview?.titleEn || 'LEAP 2025'}
                    </h3>
                  </div>
                  <span className="text-[9px] bg-white/20 px-2 py-1 rounded-lg font-bold">
                    {isAr
                      ? eventPreview?.dateDisplayAr || '٩ - ١٢ فبراير'
                      : eventPreview?.dateDisplayEn || 'Feb 9 - 12'}
                  </span>
                </div>

                <p className="text-[10px] text-white/80 mt-2 line-clamp-2">
                  {isAr
                    ? eventPreview?.descriptionAr ||
                      'التقنية والذكاء الاصطناعي العالمي — نحو عوالم جديدة'
                    : eventPreview?.descriptionEn ||
                      'Global Tech & AI Summit — Into New Worlds'}
                </p>

                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-white/10 text-[9px]">
                  <span className="flex items-center gap-1 text-white/80 truncate max-w-[180px]">
                    <MapPin className="w-3 h-3 flex-shrink-0" />
                    {isAr
                      ? eventPreview?.venueAr || 'مركز الرياض للمعارض — ملهم'
                      : eventPreview?.venueEn || 'Riyadh Exhibition Center — Malham'}
                  </span>
                  <span className="bg-[#00C48C] hover:bg-[#00b07d] text-white font-bold px-2.5 py-1 rounded-md text-[9px] shadow-xs">
                    {isAr ? 'عرض' : 'View'}
                  </span>
                </div>
              </div>

              {/* Secondary baseline event preview card */}
              <div className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white rounded-2xl p-4 shadow-md opacity-90">
                <div className="flex justify-between items-start">
                  <h3 className="text-xs font-bold">
                    {isAr ? 'ملتقى بيبان ٢٤' : 'Biban 24 Forum'}
                  </h3>
                  <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded">
                    Nov 5 - 9
                  </span>
                </div>
                <p className="text-[9px] text-white/70 mt-1 line-clamp-1">
                  Saudi Global SME & Entrepreneurship Forum
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation Bar (Matches Both Screenshots) */}
        <div className="mt-auto bg-white border-t border-slate-200/80 px-2 py-1.5 flex items-center justify-around text-[9px] text-slate-400 z-10">
          <div className="flex flex-col items-center gap-0.5">
            <LayoutGrid className="w-4 h-4 text-slate-400" />
            <span>{isAr ? 'الرئيسية' : 'Home'}</span>
          </div>

          <div className="flex flex-col items-center gap-0.5 text-[#3B1257]">
            <Building2 className="w-4 h-4 text-[#3B1257]" />
            <span className="font-bold">{isAr ? 'الدليل' : 'Directory'}</span>
          </div>

          <div className="flex flex-col items-center gap-0.5">
            <Compass className="w-4 h-4 text-slate-400" />
            <span>{isAr ? 'استكشف' : 'Explore'}</span>
          </div>

          <div className="flex flex-col items-center gap-0.5 relative">
            <Bell className="w-4 h-4 text-slate-400" />
            <span className="w-1.5 h-1.5 bg-[#00C48C] rounded-full absolute top-0 right-2" />
            <span>{isAr ? 'تنبيهات' : 'Notifications'}</span>
          </div>

          <div className="flex flex-col items-center gap-0.5">
            <MoreHorizontal className="w-4 h-4 text-slate-400" />
            <span>{isAr ? 'المزيد' : 'More'}</span>
          </div>
        </div>

        {/* Android/iOS Bottom Home Indicator Line */}
        <div className="w-28 h-1 bg-slate-900 rounded-full mx-auto my-1 z-10 flex-shrink-0" />
      </div>
    </div>
  );
};
