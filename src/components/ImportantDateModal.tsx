import React, { useState, useEffect } from 'react';
import { ImportantDateItem, ImportantDateCategory, ImportantDateCardStyle } from '../types';
import { X, Check } from 'lucide-react';

interface ImportantDateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: ImportantDateItem) => void;
  initialData?: ImportantDateItem | null;
}

export const ImportantDateModal: React.FC<ImportantDateModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const [formData, setFormData] = useState<ImportantDateItem>({
    id: '',
    titleEn: '',
    titleAr: '',
    startDate: '',
    endDate: '',
    category: 'international',
    cardStyle: 'neutral',
    descriptionEn: '',
    descriptionAr: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        id: `important-date-${Date.now()}`,
        titleEn: '',
        titleAr: '',
        startDate: today,
        endDate: today,
        category: 'international',
        cardStyle: 'neutral',
        descriptionEn: '',
        descriptionAr: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const updateField = (field: keyof ImportantDateItem, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.titleEn.trim()) errs.titleEn = 'English event title is required';
    if (!formData.startDate.trim()) errs.startDate = 'Start date is required';
    const effectiveEnd = formData.endDate.trim() || formData.startDate.trim();
    if (effectiveEnd < formData.startDate.trim()) {
      errs.endDate = 'End date cannot be earlier than start date';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...formData,
      endDate: formData.endDate.trim() || formData.startDate.trim(),
      titleAr: formData.titleAr.trim() || formData.titleEn.trim(),
    });
    onClose();
  };

  if (!isOpen) return null;

  const styleOptions: { id: ImportantDateCardStyle; label: string; dotClass: string }[] = [
    { id: 'royal', label: 'Royal Purple (National)', dotClass: 'bg-[#4F008C]' },
    { id: 'emerald', label: 'Emerald Mint (Religious)', dotClass: 'bg-[#00C48C]' },
    { id: 'violet', label: 'Violet (Holiday / Break)', dotClass: 'bg-[#7311D4]' },
    { id: 'neutral', label: 'Clean Surface (International)', dotClass: 'bg-slate-200 border border-slate-300' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-3xl w-full max-h-[94dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 bg-slate-50 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {initialData ? 'Edit Important Date' : 'Add Important Date'}
            </h2>
            <p className="text-xs text-slate-500">
              Future dates appear chronologically in the mobile Important Dates timeline.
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 overscroll-contain">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 bg-slate-50/70 p-3.5 sm:p-4 rounded-xl border border-slate-200">
            <div className="space-y-3" dir="ltr">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 pb-1 border-b border-slate-200">
                English
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Event Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.titleEn}
                  onChange={(e) => updateField('titleEn', e.target.value)}
                  placeholder="e.g. Saudi Founding Day"
                  className={`w-full text-sm px-3 py-2 rounded-lg border bg-white ${
                    errors.titleEn ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                {errors.titleEn && <p className="text-xs text-red-500 mt-1">{errors.titleEn}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.descriptionEn || ''}
                  onChange={(e) => updateField('descriptionEn', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white"
                />
              </div>
            </div>

            <div className="space-y-3" dir="rtl">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 pb-1 border-b border-slate-200 font-cairo">
                العربية
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  اسم المناسبة
                </label>
                <input
                  type="text"
                  value={formData.titleAr}
                  onChange={(e) => updateField('titleAr', e.target.value)}
                  placeholder="مثال: يوم التأسيس السعودي"
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white font-cairo"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 font-cairo">
                  الوصف (اختياري)
                </label>
                <textarea
                  rows={2}
                  value={formData.descriptionAr || ''}
                  onChange={(e) => updateField('descriptionAr', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white font-cairo"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => updateField('startDate', e.target.value)}
                className={`w-full text-sm px-3 py-2 rounded-lg border bg-white ${
                  errors.startDate ? 'border-red-400' : 'border-slate-300'
                }`}
              />
              {errors.startDate && <p className="text-xs text-red-500 mt-1">{errors.startDate}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => updateField('endDate', e.target.value)}
                className={`w-full text-sm px-3 py-2 rounded-lg border bg-white ${
                  errors.endDate ? 'border-red-400' : 'border-slate-300'
                }`}
              />
              {errors.endDate && <p className="text-xs text-red-500 mt-1">{errors.endDate}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => updateField('category', e.target.value as ImportantDateCategory)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="international">International Day</option>
                <option value="national">Saudi National Day</option>
                <option value="holiday">Holiday / Break</option>
                <option value="religious">Religious Occasion</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Timeline Card Color Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {styleOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('cardStyle', opt.id)}
                  className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                    formData.cardStyle === opt.id
                      ? 'border-brand-purple bg-purple-50 text-brand-purple ring-2 ring-brand-purple/20'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-sm flex-shrink-0 ${opt.dotClass}`} />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          </div>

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
              <span>Save Important Date</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
