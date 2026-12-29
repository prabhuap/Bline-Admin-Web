import React, { useState, useEffect } from 'react';
import { ContactItem, ContactCategory, ContactReportItem } from '../types';
import { X, Check, AlertCircle, Phone, Globe, ShieldAlert, Flag } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contact: ContactItem) => void;
  initialData?: ContactItem | null;
  activeReport?: ContactReportItem | null;
  onFormChange?: (contact: Partial<ContactItem>) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  activeReport,
  onFormChange,
}) => {
  const [formData, setFormData] = useState<ContactItem>({
    id: '',
    nameEn: '',
    nameAr: '',
    abbreviation: '',
    abbreviationAr: '',
    shortNumber: '',
    category: 'government',
    descriptionEn: '',
    descriptionAr: '',
    badgeTextEn: '',
    badgeTextAr: '',
    phone: '',
    internationalPhone: '',
    whatsapp: '',
    xHandle: '',
    instagramHandle: '',
    snapchatHandle: '',
    email: '',
    website: '',
    location: '',
    workingHoursEn: 'Sun - Thu / 08:00 am - 04:00 pm',
    workingHoursAr: 'الأحد - الخميس / 08:00 ص - 04:00 م',
    isEmergency: false,
    iconName: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        id: `contact-${Date.now()}`,
        nameEn: '',
        nameAr: '',
        abbreviation: '',
        abbreviationAr: '',
        shortNumber: '',
        category: 'government',
        descriptionEn: '',
        descriptionAr: '',
        badgeTextEn: 'INFO',
        badgeTextAr: 'معلومات',
        phone: '',
        internationalPhone: '',
        whatsapp: '',
        xHandle: '',
        instagramHandle: '',
        snapchatHandle: '',
        email: '',
        website: '',
        location: '',
        workingHoursEn: 'Sun - Thu / 08:00 am - 04:00 pm',
        workingHoursAr: 'الأحد - الخميس / 08:00 ص - 04:00 م',
        isEmergency: false,
        iconName: '',
      });
    }
  }, [initialData, isOpen]);

  const updateField = (field: keyof ContactItem, value: any) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (onFormChange) {
      onFormChange(updated);
    }
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.nameEn.trim()) errs.nameEn = 'English name is required';
    if (!formData.nameAr.trim()) errs.nameAr = 'Arabic name is required';
    const hasPhone = formData.phone.trim().length > 0;
    const hasIntl = (formData.internationalPhone || '').trim().length > 0;
    const hasShort = (formData.shortNumber || '').trim().length > 0;
    const hasEmail = (formData.email || '').trim().length > 0;
    if (!hasPhone && !hasIntl && !hasShort && !hasEmail) {
      errs.phone = 'Provide a local/international phone, hotline number, or email address';
      errs.email = 'Provide an email address or a phone/hotline number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[94dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 bg-slate-50 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {initialData ? 'Edit Directory Contact' : 'Add New Directory Contact'}
            </h2>
            <p className="text-xs text-slate-500">
              Enter bilingual details in English and Arabic. Changes sync directly to Firestore.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-200 transition shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6 overscroll-contain">
          {activeReport && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <Flag className="w-4 h-4 text-amber-600" />
                <span>Reviewing User Misinformation Report</span>
              </div>
              {activeReport.reportedFields.length > 0 && (
                <p className="text-xs text-amber-800">
                  <strong>Reported Fields:</strong> {activeReport.reportedFields.join(', ')}
                </p>
              )}
              {activeReport.description && (
                <p className="text-xs text-amber-900 bg-white/70 rounded-lg p-2 border border-amber-200/70">
                  {activeReport.description}
                </p>
              )}
            </div>
          )}
          {/* Dual-Pane Bilingual Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 bg-slate-50/60 p-3.5 sm:p-5 rounded-xl border border-slate-200">
            {/* English Column (LTR) */}
            <div className="space-y-4" dir="ltr">
              <div className="flex items-center gap-1.5 pb-2 border-b border-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">English (LTR)</h3>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Official Entity Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nameEn}
                  onChange={(e) => updateField('nameEn', e.target.value)}
                  placeholder="e.g. Ministry of Interior"
                  className={`w-full text-sm px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.nameEn ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.nameEn && <p className="text-xs text-red-500 mt-1">{errors.nameEn}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description / Service Focus
                </label>
                <textarea
                  rows={2}
                  value={formData.descriptionEn}
                  onChange={(e) => updateField('descriptionEn', e.target.value)}
                  placeholder="e.g. Civil Defense, Passports & Unified Emergency Operations"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Badge Label (Caps)
                </label>
                <input
                  type="text"
                  value={formData.badgeTextEn}
                  onChange={(e) => updateField('badgeTextEn', e.target.value.toUpperCase())}
                  placeholder="e.g. SECURITY, HEALTH, COMMERCE"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>
            </div>

            {/* Arabic Column (RTL) */}
            <div className="space-y-4" dir="rtl">
              <div className="flex items-center gap-1.5 pb-2 border-b border-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-cairo">العربية (RTL)</h3>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  اسم الجهة الرسمي <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) => updateField('nameAr', e.target.value)}
                  placeholder="مثال: وزارة الداخلية"
                  className={`w-full text-sm px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo ${
                    errors.nameAr ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.nameAr && <p className="text-xs text-red-500 mt-1 font-cairo">{errors.nameAr}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  الوصف ونطاق الخدمة
                </label>
                <textarea
                  rows={2}
                  value={formData.descriptionAr}
                  onChange={(e) => updateField('descriptionAr', e.target.value)}
                  placeholder="مثال: الدفاع المدني، الجوازات، والعمليات الأمنية الموحدة"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  نص الشارة التعريفية
                </label>
                <input
                  type="text"
                  value={formData.badgeTextAr}
                  onChange={(e) => updateField('badgeTextAr', e.target.value)}
                  placeholder="مثال: أمن، صحة، تجارة"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo"
                />
              </div>
            </div>
          </div>

          {/* Unified Contact & Category Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Numbers, Categories & Channels
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Abbreviation (English) <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.abbreviation || ''}
                  onChange={(e) => updateField('abbreviation', e.target.value)}
                  placeholder="e.g. SAMI"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Shown below the English entity name in parentheses, e.g. (SAMI).
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Abbreviation (Arabic) <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={formData.abbreviationAr || ''}
                  onChange={(e) => updateField('abbreviationAr', e.target.value)}
                  placeholder="مثال: سامي"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white font-cairo focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Shown below the Arabic entity name in parentheses, e.g. (سامي).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Hotline Number <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.shortNumber || ''}
                  onChange={(e) => updateField('shortNumber', e.target.value)}
                  placeholder="e.g. 937, 911, 1900"
                  className="w-full text-sm px-3 py-2 rounded-lg border font-mono font-bold bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => updateField('category', e.target.value as ContactCategory)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                >
                  <option value="emergency">Emergency Reporting (البلاغات الطارئة)</option>
                  <option value="government">Government Sectors (القطاعات الحكومية)</option>
                  <option value="privateSector">Commercial / Private Sectors (القطاع التجاري / الخاص)</option>
                  <option value="contactCenters">Non-Profits Sector (القطاع غير الربحي)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Local / Direct Phone <span className="text-slate-400 font-normal">(or Email)</span>
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="e.g. 920001234 or 0112944444"
                  className={`w-full text-sm px-3 py-2 rounded-lg border font-mono bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.phone ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  International Contact Number <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.internationalPhone || ''}
                  onChange={(e) => updateField('internationalPhone', e.target.value)}
                  placeholder="e.g. +966 11 294 4444"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>
            </div>

            {/* Social & Digital Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp Support
                </label>
                <input
                  type="text"
                  value={formData.whatsapp || ''}
                  onChange={(e) => updateField('whatsapp', e.target.value)}
                  placeholder="e.g. +966920005937"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  X / Twitter Handle
                </label>
                <input
                  type="text"
                  value={formData.xHandle || ''}
                  onChange={(e) => updateField('xHandle', e.target.value)}
                  placeholder="e.g. @SaudiMOH937"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Official Inquiries Email <span className="text-slate-400 font-normal">(or Phone)</span>
                </label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="e.g. info@entity.gov.sa"
                  className={`w-full text-sm px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.email ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Instagram Handle <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.instagramHandle || ''}
                  onChange={(e) => updateField('instagramHandle', e.target.value)}
                  placeholder="e.g. saudimoh"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Snapchat Handle <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.snapchatHandle || ''}
                  onChange={(e) => updateField('snapchatHandle', e.target.value)}
                  placeholder="e.g. saudi_moh"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Official Website URL
                </label>
                <input
                  type="url"
                  value={formData.website || ''}
                  onChange={(e) => updateField('website', e.target.value)}
                  placeholder="e.g. https://www.moh.gov.sa"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Customer Center Working Times (EN)
                </label>
                <input
                  type="text"
                  value={formData.workingHoursEn || ''}
                  onChange={(e) => updateField('workingHoursEn', e.target.value)}
                  placeholder="e.g. 24/7 (All Days)"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div dir="rtl">
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  أوقات عمل مركز العملاء (AR)
                </label>
                <input
                  type="text"
                  value={formData.workingHoursAr || ''}
                  onChange={(e) => updateField('workingHoursAr', e.target.value)}
                  placeholder="مثال: على مدار الساعة (24/7)"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo"
                />
              </div>
            </div>

            {/* Emergency Priority Toggle */}
            <div className="flex items-center gap-3 p-3 bg-red-50/50 rounded-xl border border-red-100">
              <input
                type="checkbox"
                id="isEmergency"
                checked={formData.isEmergency || false}
                onChange={(e) => updateField('isEmergency', e.target.checked)}
                className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
              />
              <label htmlFor="isEmergency" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer">
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>Mark as National Emergency Hotline (Red badge & top priority list sorting)</span>
              </label>
            </div>
          </div>

          </div>

          {/* Sticky Footer Actions */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-3 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:px-6 sm:py-4 border-t border-slate-200 bg-slate-50 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 text-sm font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 sm:py-2 text-sm font-semibold rounded-lg bg-[#00C48C] hover:bg-[#00b07d] text-white flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save to Directory</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
