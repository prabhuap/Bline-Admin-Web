import React, { useState } from 'react';
import { ImportantDateItem } from '../types';
import { Plus, Edit2, Trash2, CalendarDays, Clock, Sparkles } from 'lucide-react';

interface ImportantDatesManagerProps {
  importantDates: ImportantDateItem[];
  onAdd: () => void;
  onEdit: (item: ImportantDateItem) => void;
  onDelete: (id: string) => void;
  onSelectForPreview: (item: ImportantDateItem) => void;
  uiLang: 'en' | 'ar';
}

function isFutureOrToday(item: ImportantDateItem): boolean {
  const todayStr = new Date().toISOString().slice(0, 10);
  const end = (item.endDate || item.startDate || '').trim();
  return end >= todayStr;
}

export const ImportantDatesManager: React.FC<ImportantDatesManagerProps> = ({
  importantDates,
  onAdd,
  onEdit,
  onDelete,
  onSelectForPreview,
  uiLang,
}) => {
  const [timeFilter, setTimeFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const isAr = uiLang === 'ar';

  const sorted = [...importantDates].sort((a, b) =>
    a.startDate.localeCompare(b.startDate)
  );

  const filtered = sorted.filter((item) => {
    const future = isFutureOrToday(item);
    if (timeFilter === 'upcoming') return future;
    if (timeFilter === 'past') return !future;
    return true;
  });

  const upcomingCount = importantDates.filter(isFutureOrToday).length;

  const styleBadge = (style: ImportantDateItem['cardStyle']) => {
    switch (style) {
      case 'royal':
        return 'bg-[#4F008C] text-white';
      case 'emerald':
        return 'bg-[#00C48C] text-white';
      case 'violet':
        return 'bg-[#7311D4] text-white';
      default:
        return 'bg-slate-100 text-slate-800 border border-slate-200';
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-brand-purple shrink-0" />
            <span>{isAr ? 'إدارة المناسبات المهمة' : 'Important Dates Calendar'}</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAr
              ? `${upcomingCount} مناسبة قادمة ظاهرة في التطبيق (يتم إخفاء المناسبات المنتهية تلقائياً)`
              : `${upcomingCount} upcoming event(s) visible on mobile (past events are automatically hidden)`}
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[42px] sm:min-h-0 px-4 py-2 bg-[#00C48C] hover:bg-[#00b07d] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إضافة مناسبة' : 'Add Important Date'}</span>
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-3 px-3 sm:mx-0 sm:px-0">
        {(['all', 'upcoming', 'past'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setTimeFilter(tab)}
            className={`px-3 py-1.5 min-h-[36px] sm:min-h-0 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
              timeFilter === tab
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab === 'all'
              ? isAr ? `الكل (${importantDates.length})` : `All (${importantDates.length})`
              : tab === 'upcoming'
              ? isAr ? `القادمة (${upcomingCount})` : `Upcoming (${upcomingCount})`
              : isAr
              ? `المنتهية (${importantDates.length - upcomingCount})`
              : `Past (${importantDates.length - upcomingCount})`}
          </button>
        ))}
      </div>

      {/* Table (stacks cleanly into cards below 640px) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div
          className="responsive-table-wrapper"
          tabIndex={0}
          role="region"
          aria-label={isAr ? 'جدول المناسبات المهمة' : 'Important dates calendar'}
        >
          <table className="responsive-table w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">{isAr ? 'التاريخ' : 'Date'}</th>
                <th className="py-3 px-3">{isAr ? 'المناسبة' : 'Event'}</th>
                <th className="py-3 px-3">{isAr ? 'النمط' : 'Style'}</th>
                <th className="py-3 px-3">{isAr ? 'الحالة' : 'Mobile Status'}</th>
                <th className="py-3 px-4 text-center">{isAr ? 'الإجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                    {isAr ? 'لا توجد مناسبات في هذا القسم' : 'No important dates in this filter.'}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const upcoming = isFutureOrToday(item);
                  const isMultiDay = item.endDate && item.endDate !== item.startDate;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => onSelectForPreview(item)}
                      className="hover:bg-slate-50/80 transition cursor-pointer"
                    >
                      <td data-primary="true" className="py-3 px-4 font-mono whitespace-nowrap">
                        <div className="font-bold text-sm sm:text-xs text-slate-900">{item.startDate}</div>
                        {isMultiDay && (() => {
                          const startDt = new Date(`${item.startDate}T00:00:00`);
                          const endDt = new Date(`${item.endDate}T00:00:00`);
                          const days = Math.max(
                            1,
                            Math.round((endDt.getTime() - startDt.getTime()) / 86400000) + 1
                          );
                          return (
                            <div className="text-[11px] sm:text-[10px] text-slate-500">
                              → {item.endDate}{' '}
                              <span className="font-sans font-semibold text-brand-purple">
                                ({isAr ? `${days} أيام` : `${days} Days`})
                              </span>
                            </div>
                          );
                        })()}
                      </td>
                      <td data-label={isAr ? 'المناسبة' : 'Event'} className="py-3 px-3">
                        <div className="cell-value">
                          <div className="font-bold text-slate-900">{item.titleEn}</div>
                          <div className="text-[11px] text-slate-500 font-cairo">{item.titleAr}</div>
                        </div>
                      </td>
                      <td data-label={isAr ? 'النمط' : 'Style'} className="py-3 px-3">
                        <div className="cell-value">
                          <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${styleBadge(item.cardStyle)}`}>
                            {item.category}
                          </span>
                        </div>
                      </td>
                      <td data-label={isAr ? 'الحالة' : 'Status'} className="py-3 px-3">
                        <div className="cell-value">
                          {upcoming ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                              <Sparkles className="w-3 h-3" />
                              {isAr ? 'ظاهر (قادم)' : 'Visible (Future)'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200 whitespace-nowrap">
                              <Clock className="w-3 h-3" />
                              {isAr ? 'مخفي (منتهي)' : 'Hidden (Past)'}
                            </span>
                          )}
                        </div>
                      </td>
                      <td data-actions="true" className="py-3 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => onEdit(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 sm:p-1.5 text-slate-600 sm:text-slate-500 bg-slate-100 sm:bg-transparent hover:text-brand-purple hover:bg-purple-50 rounded-lg sm:rounded-md text-xs font-semibold transition cursor-pointer"
                            title="Edit Important Date"
                            aria-label={`Edit ${item.titleEn}`}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span className="sm:hidden">{isAr ? 'تعديل' : 'Edit'}</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete "${item.titleEn}"?`)) {
                                onDelete(item.id);
                              }
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-2 sm:p-1.5 text-rose-600 sm:text-slate-500 bg-rose-50 sm:bg-transparent hover:text-red-600 hover:bg-red-50 rounded-lg sm:rounded-md text-xs font-semibold transition cursor-pointer"
                            title="Delete Important Date"
                            aria-label={`Delete ${item.titleEn}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="sm:hidden">{isAr ? 'حذف' : 'Delete'}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
