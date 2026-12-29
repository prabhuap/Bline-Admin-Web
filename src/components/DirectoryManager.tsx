import React, { useState } from 'react';
import { ContactItem, ContactCategory } from '../types';
import { Search, Plus, Edit2, Trash2, Copy, Phone, Mail, ExternalLink, ShieldAlert, Flag } from 'lucide-react';

interface DirectoryManagerProps {
  contacts: ContactItem[];
  selectedContactId?: string;
  pendingReportCounts?: Record<string, number>;
  onAdd: () => void;
  onEdit: (contact: ContactItem) => void;
  onDelete: (id: string) => void;
  onSelectForPreview: (contact: ContactItem) => void;
  uiLang: 'en' | 'ar';
}

const ARABIC_DIGIT_MAP: Record<string, string> = {
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
  '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

function toEnglishDigits(text: string): string {
  return text.replace(/[٠-٩۰-۹]/g, (ch) => ARABIC_DIGIT_MAP[ch] ?? ch);
}

function formatAbbreviation(abbr?: string): string {
  if (!abbr) return '';
  const cleaned = abbr.trim().replace(/^\(+/, '').replace(/\)+$/, '').trim();
  return cleaned ? `(${cleaned})` : '';
}

export const DirectoryManager: React.FC<DirectoryManagerProps> = ({
  contacts,
  selectedContactId,
  pendingReportCounts = {},
  onAdd,
  onEdit,
  onDelete,
  onSelectForPreview,
  uiLang,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ContactCategory>('all');

  const filtered = contacts.filter((c) => {
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    const q = toEnglishDigits(search).toLowerCase().trim();
    const qDigits = q.replace(/\D/g, '');
    const phoneDigits = (c.phone || '').replace(/\D/g, '');
    const intlDigits = (c.internationalPhone || '').replace(/\D/g, '');
    const shortDigits = (c.shortNumber || '').replace(/\D/g, '');
    const waDigits = (c.whatsapp || '').replace(/\D/g, '');
    const matchesQuery =
      !q ||
      c.nameEn.toLowerCase().includes(q) ||
      c.nameAr.toLowerCase().includes(q) ||
      (c.abbreviation && c.abbreviation.toLowerCase().includes(q)) ||
      (c.abbreviationAr && c.abbreviationAr.toLowerCase().includes(q)) ||
      (c.shortNumber && c.shortNumber.toLowerCase().includes(q)) ||
      (c.phone && c.phone.toLowerCase().includes(q)) ||
      (c.internationalPhone && c.internationalPhone.toLowerCase().includes(q)) ||
      (c.email && c.email.toLowerCase().includes(q)) ||
      (qDigits.length > 0 &&
        (shortDigits.includes(qDigits) ||
          phoneDigits.includes(qDigits) ||
          intlDigits.includes(qDigits) ||
          waDigits.includes(qDigits))) ||
      c.descriptionEn.toLowerCase().includes(q) ||
      c.descriptionAr.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const categories: { id: ContactCategory; labelEn: string; labelAr: string }[] = [
    { id: 'all', labelEn: 'All Contacts', labelAr: 'جميع الجهات' },
    { id: 'emergency', labelEn: 'Emergency Reporting', labelAr: 'البلاغات الطارئة' },
    { id: 'government', labelEn: 'Government Sectors', labelAr: 'القطاعات الحكومية' },
    { id: 'privateSector', labelEn: 'Commercial / Private Sectors', labelAr: 'القطاع التجاري / الخاص' },
    { id: 'contactCenters', labelEn: 'Non-Profits Sector', labelAr: 'القطاع غير الربحي' },
  ];

  return (
    <div className="space-y-4">
      {/* Top action bar: Search, Categories & Add button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
        {/* Search */}
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(toEnglishDigits(e.target.value))}
            placeholder={
              uiLang === 'en'
                ? 'Search by entity name, number, or keyword...'
                : 'ابحث عن جهة، وزارة، رقم، أو كلمة...'
            }
            className="w-full text-sm min-h-[42px] sm:min-h-0 pl-9 pr-4 rtl:pl-4 rtl:pr-9 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
          />
        </div>

        {/* Add Contact Button */}
        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[42px] sm:min-h-0 px-4 py-2 bg-[#00C48C] hover:bg-[#00b07d] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{uiLang === 'en' ? 'Add Contact' : 'إضافة جهة جديدة'}</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-3 px-3 sm:mx-0 sm:px-0">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 min-h-[36px] sm:min-h-0 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            {uiLang === 'en' ? cat.labelEn : cat.labelAr}
          </button>
        ))}
        <span className="text-xs text-slate-400 px-2 shrink-0 whitespace-nowrap">
          ({filtered.length} {uiLang === 'en' ? 'entities' : 'جهة'})
        </span>
      </div>

      {/* Contacts Table (stacks cleanly into cards below 640px) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div
          className="responsive-table-wrapper"
          tabIndex={0}
          role="region"
          aria-label={uiLang === 'en' ? 'Directory contacts' : 'دليل جهات الاتصال'}
        >
          <table className="responsive-table w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">{uiLang === 'en' ? 'Entity (English / Arabic)' : 'الجهة'}</th>
                <th className="py-3 px-3">{uiLang === 'en' ? 'Hotline' : 'الرقم'}</th>
                <th className="py-3 px-3">{uiLang === 'en' ? 'Category' : 'الفئة'}</th>
                <th className="py-3 px-3">{uiLang === 'en' ? 'Channels' : 'القنوات'}</th>
                <th className="py-3 px-4 text-center">{uiLang === 'en' ? 'Actions' : 'الإجراءات'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                    {uiLang === 'en'
                      ? 'No directory contacts found matching your criteria.'
                      : 'لا توجد جهات مطابقة للبحث.'}
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr
                    key={c.id}
                    data-selected={selectedContactId === c.id ? 'true' : undefined}
                    onClick={() => onSelectForPreview(c)}
                    className={`transition cursor-pointer group ${
                      selectedContactId === c.id
                        ? 'bg-purple-50/70 sm:border-l-4 sm:border-l-brand-purple'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td data-primary="true" className="py-3 px-4">
                      <div className="font-bold text-sm sm:text-xs text-slate-900 group-hover:text-brand-purple transition flex items-center gap-1.5 flex-wrap">
                        <span>{c.nameEn}</span>
                        {(pendingReportCounts[c.id] || 0) > 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                            <Flag className="w-2.5 h-2.5" />
                            {pendingReportCounts[c.id]}
                          </span>
                        )}
                      </div>
                      {formatAbbreviation(c.abbreviation) && (
                        <div className="text-[11px] font-semibold text-slate-600 leading-tight mt-0.5">
                          {formatAbbreviation(c.abbreviation)}
                        </div>
                      )}
                      <div className="text-[11px] text-slate-500 font-cairo mt-0.5">
                        {c.nameAr}
                      </div>
                      {formatAbbreviation(c.abbreviationAr) && (
                        <div className="text-[10.5px] font-semibold text-slate-600 font-cairo leading-tight">
                          {formatAbbreviation(c.abbreviationAr)}
                        </div>
                      )}
                      <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                        {c.descriptionEn}
                      </div>
                    </td>

                    <td data-label={uiLang === 'en' ? 'Hotline' : 'الرقم'} className="py-3 px-3">
                      <div className="cell-value">
                        {c.shortNumber || c.phone || c.internationalPhone ? (
                          <>
                            <div className="flex items-center justify-end sm:justify-start gap-1 font-mono font-bold text-slate-900 text-sm">
                              <span dir="ltr">{c.shortNumber || c.phone || c.internationalPhone}</span>
                              {c.isEmergency && (
                                <span title="Emergency Hotline">
                                  <ShieldAlert className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                                </span>
                              )}
                            </div>
                            {c.shortNumber && c.phone && (
                              <div className="text-[10px] text-slate-400 font-mono" dir="ltr">
                                {c.phone}
                              </div>
                            )}
                            {c.internationalPhone &&
                              c.internationalPhone !== (c.shortNumber || c.phone) && (
                                <div className="text-[10px] text-slate-500 font-mono" dir="ltr">
                                  Intl: {c.internationalPhone}
                                </div>
                              )}
                          </>
                        ) : c.email ? (
                          <div className="flex items-center justify-end sm:justify-start gap-1.5 text-[11px] font-semibold text-[#00A878]">
                            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="truncate max-w-[180px] sm:max-w-[160px]">{c.email}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </div>
                    </td>

                    <td data-label={uiLang === 'en' ? 'Category' : 'الفئة'} className="py-3 px-3">
                      <div className="cell-value">
                        <span
                          className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider whitespace-nowrap ${
                            c.isEmergency
                              ? 'bg-red-100 text-red-700'
                              : 'bg-[#E6F9F3] text-[#00C48C]'
                          }`}
                        >
                          {c.badgeTextEn}
                        </span>
                      </div>
                    </td>

                    <td data-label={uiLang === 'en' ? 'Channels' : 'القنوات'} className="py-3 px-3">
                      <div className="cell-value flex items-center justify-end sm:justify-start gap-1.5 flex-wrap text-slate-400">
                        {c.email && (
                          <span className="w-6 h-6 sm:w-5 sm:h-5 rounded bg-purple-50 text-[#4F008C] flex items-center justify-center" title={c.email}>
                            <Mail className="w-3 h-3" />
                          </span>
                        )}
                        {c.whatsapp && (
                          <span className="w-6 h-6 sm:w-5 sm:h-5 rounded bg-emerald-50 text-emerald-600 flex items-center justify-center text-[10px] font-bold" title="WhatsApp">
                            WA
                          </span>
                        )}
                        {c.xHandle && (
                          <span className="w-6 h-6 sm:w-5 sm:h-5 rounded bg-slate-100 text-slate-800 flex items-center justify-center text-[10px] font-bold" title="X / Twitter">
                            𝕏
                          </span>
                        )}
                        {c.website && (
                          <a
                            href={c.website}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-6 h-6 sm:w-5 sm:h-5 rounded bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100"
                            title="Official Website"
                            aria-label="Official Website"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {!c.email && !c.whatsapp && !c.xHandle && !c.website && (
                          <span className="text-slate-300">—</span>
                        )}
                      </div>
                    </td>

                    <td data-actions="true" className="py-3 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(c)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 sm:p-1.5 text-slate-600 sm:text-slate-500 bg-slate-100 sm:bg-transparent hover:text-brand-purple hover:bg-purple-50 rounded-lg sm:rounded-md text-xs font-semibold transition cursor-pointer"
                          title="Edit Contact"
                          aria-label={`Edit ${c.nameEn}`}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span className="sm:hidden">{uiLang === 'en' ? 'Edit' : 'تعديل'}</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${c.nameEn}" from directory?`)) {
                              onDelete(c.id);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 sm:p-1.5 text-rose-600 sm:text-slate-500 bg-rose-50 sm:bg-transparent hover:text-red-600 hover:bg-red-50 rounded-lg sm:rounded-md text-xs font-semibold transition cursor-pointer"
                          title="Delete Contact"
                          aria-label={`Delete ${c.nameEn}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="sm:hidden">{uiLang === 'en' ? 'Delete' : 'حذف'}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
