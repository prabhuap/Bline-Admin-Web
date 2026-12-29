import React, { useState, useEffect } from 'react';
import { EventItem, EventCategory, EventGradient } from '../types';
import { X, Check, Calendar, MapPin, Sparkles } from 'lucide-react';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: EventItem) => void;
  initialData?: EventItem | null;
  onFormChange?: (event: Partial<EventItem>) => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  onFormChange,
}) => {
  const [formData, setFormData] = useState<EventItem>({
    id: '',
    titleEn: '',
    titleAr: '',
    category: 'conference',
    descriptionEn: '',
    descriptionAr: '',
    startDate: '',
    endDate: '',
    dateDisplayEn: '',
    dateDisplayAr: '',
    venueEn: '',
    venueAr: '',
    website: '',
    gradientTheme: 'leap',
    isPromoted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        id: `event-${Date.now()}`,
        titleEn: '',
        titleAr: '',
        category: 'conference',
        descriptionEn: '',
        descriptionAr: '',
        startDate: new Date().toISOString().slice(0, 10),
        endDate: new Date().toISOString().slice(0, 10),
        dateDisplayEn: 'Upcoming',
        dateDisplayAr: 'قريباً',
        venueEn: 'Riyadh, Saudi Arabia',
        venueAr: 'الرياض، المملكة العربية السعودية',
        website: '',
        gradientTheme: 'leap',
        isPromoted: true,
      });
    }
  }, [initialData, isOpen]);

  const updateField = (field: keyof EventItem, value: any) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (onFormChange) {
      onFormChange(updated);
    }
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.titleEn.trim()) errs.titleEn = 'English title is required';
    if (!formData.titleAr.trim()) errs.titleAr = 'Arabic title is required';
    if (!formData.dateDisplayEn.trim()) errs.dateDisplayEn = 'Display date label is required';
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

  const gradientOptions: { id: EventGradient; label: string; previewClass: string }[] = [
    { id: 'leap', label: 'LEAP Blue/Cyan', previewClass: 'from-blue-600 to-cyan-500' },
    { id: 'hero', label: 'Biban Purple', previewClass: 'from-purple-800 to-indigo-600' },
    { id: 'iktva', label: 'iktva Orange', previewClass: 'from-amber-600 to-orange-500' },
    { id: 'navy', label: 'Navy Professional', previewClass: 'from-slate-900 to-blue-900' },
    { id: 'emerald', label: 'Saudi Emerald', previewClass: 'from-emerald-700 to-teal-500' },
    { id: 'gold', label: 'Founding Gold', previewClass: 'from-amber-700 to-yellow-600' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[94dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 bg-slate-50 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {initialData ? 'Edit Event / Important Date' : 'Add New Event / Important Date'}
            </h2>
            <p className="text-xs text-slate-500">
              Manage national conferences, exhibitions, and Saudi holidays in both English and Arabic.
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
                  Event Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.titleEn}
                  onChange={(e) => updateField('titleEn', e.target.value)}
                  placeholder="e.g. Cityscape Global 2026"
                  className={`w-full text-sm px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.titleEn ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.titleEn && <p className="text-xs text-red-500 mt-1">{errors.titleEn}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description / Theme
                </label>
                <textarea
                  rows={2}
                  value={formData.descriptionEn}
                  onChange={(e) => updateField('descriptionEn', e.target.value)}
                  placeholder="e.g. The Largest Global Real Estate & Infrastructure Exhibition"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Display Date (e.g. "Feb 9 - 12") <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.dateDisplayEn}
                  onChange={(e) => updateField('dateDisplayEn', e.target.value)}
                  placeholder="e.g. Nov 11 - 14"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Venue & City
                </label>
                <input
                  type="text"
                  value={formData.venueEn}
                  onChange={(e) => updateField('venueEn', e.target.value)}
                  placeholder="e.g. Riyadh Exhibition Center — Malham"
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
                  عنوان الفعالية / المناسبة <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.titleAr}
                  onChange={(e) => updateField('titleAr', e.target.value)}
                  placeholder="مثال: معرض سيتي سكيب العالمي"
                  className={`w-full text-sm px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo ${
                    errors.titleAr ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.titleAr && <p className="text-xs text-red-500 mt-1 font-cairo">{errors.titleAr}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  الوصف والمحاور الرئيسية
                </label>
                <textarea
                  rows={2}
                  value={formData.descriptionAr}
                  onChange={(e) => updateField('descriptionAr', e.target.value)}
                  placeholder="مثال: المعرض العقاري الدولي الأكبر في العالم بالرياض"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  عرض التاريخ بالعربية (مثال: "١١ - ١٤ نوفمبر")
                </label>
                <input
                  type="text"
                  value={formData.dateDisplayAr}
                  onChange={(e) => updateField('dateDisplayAr', e.target.value)}
                  placeholder="مثال: ١١ - ١٤ نوفمبر"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  المقر والمدينة
                </label>
                <input
                  type="text"
                  value={formData.venueAr}
                  onChange={(e) => updateField('venueAr', e.target.value)}
                  placeholder="مثال: واجهة الرياض للمعارض والمؤتمرات"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20 font-cairo"
                />
              </div>
            </div>
          </div>

          {/* Configuration & Theme */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Schedule, Category & Gradient Theme
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => updateField('category', e.target.value as EventCategory)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                >
                  <option value="conference">Conference (مؤتمر تقني/دولي)</option>
                  <option value="national_day">National Occasion (مناسبة وطنية)</option>
                  <option value="exhibition">Exhibition (معرض دولي)</option>
                  <option value="forum">Forum (منتدى اقتصادي)</option>
                  <option value="holiday">Holiday (إجازة رسمية)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => updateField('startDate', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                >
                </input>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => updateField('endDate', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                >
                </input>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Website / Registration URL
              </label>
              <input
                type="url"
                value={formData.website || ''}
                onChange={(e) => updateField('website', e.target.value)}
                placeholder="e.g. https://onegiantleap.com"
                className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
              />
            </div>

            {/* Gradient Theme Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Card Gradient Theme
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {gradientOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('gradientTheme', opt.id)}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-semibold transition text-left cursor-pointer ${
                      formData.gradientTheme === opt.id
                        ? 'border-brand-purple bg-purple-50 text-brand-purple ring-2 ring-brand-purple/20'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md bg-gradient-to-r ${opt.previewClass} shadow-xs flex-shrink-0`} />
                    <span className="truncate">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Promoted Toggle */}
            <div className="flex items-center gap-3 p-3 bg-purple-50/50 rounded-xl border border-purple-100">
              <input
                type="checkbox"
                id="isPromoted"
                checked={formData.isPromoted || false}
                onChange={(e) => updateField('isPromoted', e.target.checked)}
                className="w-4 h-4 text-brand-purple rounded focus:ring-brand-purple"
              />
              <label htmlFor="isPromoted" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer">
                <Sparkles className="w-4 h-4 text-brand-purple" />
                <span>Feature in Mobile Home Screen "Discover More" carousel</span>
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
              <span>Save Event</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
