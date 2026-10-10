import React, { useState, useEffect } from 'react';
import { ContactItem, ContactCategory } from '../types';
import { X, Check, AlertCircle, Phone, Globe, ShieldAlert } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contact: ContactItem) => void;
  initialData?: ContactItem | null;
  onFormChange?: (contact: Partial<ContactItem>) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  onFormChange,
}) => {
  const [formData, setFormData] = useState<ContactItem>({
    id: '',
    nameEn: '',
    nameAr: '',
    shortNumber: '',
    category: 'government',
    descriptionEn: '',
    descriptionAr: '',
    badgeTextEn: '',
    badgeTextAr: '',
    phone: '',
    whatsapp: '',
    xHandle: '',
    instagramHandle: '',
    snapchatHandle: '',
    email: '',
    website: '',
    location: '',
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
        shortNumber: '',
        category: 'government',
        descriptionEn: '',
        descriptionAr: '',
        badgeTextEn: 'INFO',
        badgeTextAr: 'معلومات',
        phone: '',
        whatsapp: '',
        xHandle: '',
        instagramHandle: '',
        snapchatHandle: '',
        email: '',
        website: '',
        location: 'Riyadh, Saudi Arabia',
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
    if (!formData.shortNumber.trim()) errs.shortNumber = 'Short hotline number is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {initialData ? 'Edit Directory Contact' : 'Add New Directory Contact'}
            </h2>
            <p className="text-xs text-slate-500">
              Enter bilingual details in English and Arabic. Changes sync directly to Firestore.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Dual-Pane Bilingual Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/60 p-5 rounded-xl border border-slate-200">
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Hotline Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.shortNumber}
                  onChange={(e) => updateField('shortNumber', e.target.value)}
                  placeholder="e.g. 937, 911, 1900"
                  className={`w-full text-sm px-3 py-2 rounded-lg border font-mono font-bold bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.shortNumber ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.shortNumber && <p className="text-xs text-red-500 mt-1">{errors.shortNumber}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Dialing Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="e.g. 937 or +966112944444"
                  className={`w-full text-sm px-3 py-2 rounded-lg border font-mono bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.phone ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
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
                  <option value="government">Government (حكومي)</option>
                  <option value="privateSector">Private Sector (القطاع الخاص)</option>
                  <option value="contactCenters">Contact Centers (مراكز الاتصال)</option>
                  <option value="emergency">Emergency (الطوارئ)</option>
                </select>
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
                  Official Inquiries Email
                </label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="e.g. info@entity.gov.sa"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  Location / HQ Address
                </label>
                <input
                  type="text"
                  value={formData.location || ''}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="e.g. Riyadh, Saudi Arabia"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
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

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#00C48C] hover:bg-[#00b07d] text-white flex items-center gap-1.5 shadow-sm transition"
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
