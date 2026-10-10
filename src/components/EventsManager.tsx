import React, { useState } from 'react';
import { EventItem, EventCategory } from '../types';
import { Plus, Edit2, Trash2, Calendar, MapPin, ExternalLink, Sparkles } from 'lucide-react';

interface EventsManagerProps {
  events: EventItem[];
  onAdd: () => void;
  onEdit: (event: EventItem) => void;
  onDelete: (id: string) => void;
  onSelectForPreview: (event: EventItem) => void;
  uiLang: 'en' | 'ar';
}

export const EventsManager: React.FC<EventsManagerProps> = ({
  events,
  onAdd,
  onEdit,
  onDelete,
  onSelectForPreview,
  uiLang,
}) => {
  const [filterCat, setFilterCat] = useState<string>('all');

  const filtered = events.filter((e) => {
    return filterCat === 'all' || e.category === filterCat;
  });

  const getGradientClass = (theme: string) => {
    switch (theme) {
      case 'leap':
        return 'from-blue-600 via-indigo-700 to-cyan-600';
      case 'hero':
        return 'from-purple-900 via-brand-purple to-indigo-800';
      case 'iktva':
        return 'from-amber-600 to-orange-700';
      case 'navy':
        return 'from-slate-900 to-blue-950';
      case 'emerald':
        return 'from-emerald-800 to-teal-600';
      case 'gold':
        return 'from-amber-800 via-amber-700 to-yellow-600';
      default:
        return 'from-slate-800 to-slate-950';
    }
  };

  return (
    <div className="space-y-4">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            {uiLang === 'en' ? 'Saudi Events & Important Dates' : 'الفعاليات والمناسبات الوطنية'}
          </h2>
          <p className="text-xs text-slate-500">
            {uiLang === 'en'
              ? 'Conferences, national holidays, and summits displayed in Explore and Discover sections.'
              : 'المؤتمرات والمناسبات الوطنية المعروضة في شاشتي استكشف واكتشف المزيد.'}
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#00C48C] hover:bg-[#00b07d] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{uiLang === 'en' ? 'Add Event' : 'إضافة فعالية جديدة'}</span>
        </button>
      </div>

      {/* Grid of Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((e) => (
          <div
            key={e.id}
            onClick={() => onSelectForPreview(e)}
            className={`bg-gradient-to-r ${getGradientClass(
              e.gradientTheme
            )} text-white rounded-xl p-5 shadow-sm border border-white/10 hover:shadow-md transition cursor-pointer relative group flex flex-col justify-between min-h-[170px]`}
          >
            {/* Top row */}
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold tracking-tight">{e.titleEn}</h3>
                    {e.isPromoted && (
                      <span className="flex items-center gap-0.5 text-[9px] font-bold bg-white/20 text-white px-1.5 py-0.5 rounded-full">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>Promoted</span>
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-white/80 font-cairo font-semibold mt-0.5">
                    {e.titleAr}
                  </div>
                </div>

                <span className="text-[10px] font-bold bg-black/25 px-2.5 py-1 rounded-full whitespace-nowrap">
                  {e.dateDisplayEn}
                </span>
              </div>

              <p className="text-xs text-white/90 line-clamp-2 mt-2 font-normal">
                {e.descriptionEn}
              </p>
            </div>

            {/* Bottom row */}
            <div className="flex items-center justify-between pt-3 border-t border-white/15 text-xs text-white/80 mt-3">
              <div className="flex items-center gap-1 truncate max-w-[240px]">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">{e.venueEn}</span>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-1.5" onClick={(ev) => ev.stopPropagation()}>
                {e.website && (
                  <a
                    href={e.website}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 bg-white/15 hover:bg-white/25 rounded-md transition text-white"
                    title="Visit Website"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => onEdit(e)}
                  className="p-1.5 bg-white/15 hover:bg-white/25 rounded-md transition text-white"
                  title="Edit Event"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete event "${e.titleEn}"?`)) {
                      onDelete(e.id);
                    }
                  }}
                  className="p-1.5 bg-red-500/40 hover:bg-red-500/60 rounded-md transition text-white"
                  title="Delete Event"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
