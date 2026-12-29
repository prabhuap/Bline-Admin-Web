import React from 'react';
import { Database, Download, Upload, RefreshCw, Globe, LogOut } from 'lucide-react';
import { DataService } from '../services/firebase';

interface HeaderProps {
  contactsCount: number;
  eventsCount: number;
  onRefresh: () => void;
  onSeed: () => void;
  onLogout?: () => void;
  uiLang: 'en' | 'ar';
  setUiLang: (lang: 'en' | 'ar') => void;
}

export const Header: React.FC<HeaderProps> = ({
  contactsCount,
  eventsCount,
  onRefresh,
  onSeed,
  onLogout,
  uiLang,
  setUiLang,
}) => {
  const isFirestore = DataService.isLiveFirestore();
  const projectName = DataService.getProjectName();

  const handleExport = () => {
    const data = DataService.exportJsonBackup();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bline_directory_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        const res = await DataService.importJsonBackup(text);
        alert(`Successfully imported ${res.contactsCount} contacts and ${res.eventsCount} events!`);
        onRefresh();
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm pt-[env(safe-area-inset-top,0px)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 lg:py-0">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between lg:min-h-16">
          {/* Top Row on Mobile: Brand + Primary Actions */}
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <img
                src="/bline_logo.png"
                alt="Bline Logo"
                className="h-8 sm:h-9 w-auto object-contain shrink-0"
              />
              <div className="border-l border-slate-200 pl-2.5 sm:pl-3 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-2.5 sm:rtl:pr-3 min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight flex items-center gap-1.5 flex-wrap leading-tight">
                  <span className="truncate">Bline Console</span>
                  <span className="hidden sm:inline-flex text-[11px] px-2 py-0.5 rounded font-medium bg-purple-50 text-brand-purple border border-purple-100 whitespace-nowrap">
                    Directory &amp; Events
                  </span>
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                  {uiLang === 'en'
                    ? 'Saudi Unified Business Directory'
                    : 'إدارة الدليل الرقمي الموحد للأعمال'}
                </p>
              </div>
            </div>

            {/* Mobile quick language + logout on same top row */}
            <div className="flex items-center gap-1.5 shrink-0 lg:hidden">
              <button
                onClick={() => setUiLang(uiLang === 'en' ? 'ar' : 'en')}
                className="flex items-center gap-1 px-2.5 min-h-[38px] text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer"
                title="Toggle Portal Language"
                aria-label="Toggle Portal Language"
              >
                <Globe className="w-3.5 h-3.5 text-brand-purple shrink-0" />
                <span>{uiLang === 'en' ? 'عربي' : 'EN'}</span>
              </button>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="flex items-center justify-center min-w-[38px] min-h-[38px] px-2.5 text-xs font-semibold rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 transition cursor-pointer"
                  title={uiLang === 'en' ? 'Sign Out' : 'تسجيل الخروج'}
                  aria-label={uiLang === 'en' ? 'Sign Out' : 'تسجيل الخروج'}
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>

          {/* Utility Row on Mobile / Right Toolbar on Desktop */}
          <div className="flex items-center justify-between lg:justify-end gap-2 flex-wrap border-t border-slate-100 pt-2 lg:border-t-0 lg:pt-0">
            {/* Storage Status Badge */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium border bg-slate-50 text-slate-700 border-slate-200 shrink-0">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isFirestore ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                }`}
              />
              <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500 shrink-0" />
              <span className="truncate max-w-[140px] sm:max-w-none">
                {isFirestore ? `${projectName}` : 'Local Store'}
              </span>
            </div>

            {/* Counts Badge (tablet+) */}
            <div className="hidden xl:flex items-center gap-2 text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg shrink-0">
              <span><strong>{contactsCount}</strong> Contacts</span>
              <span>•</span>
              <span><strong>{eventsCount}</strong> Events</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              {/* Language Switcher (desktop) */}
              <button
                onClick={() => setUiLang(uiLang === 'en' ? 'ar' : 'en')}
                className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer whitespace-nowrap"
                title="Toggle Portal Language"
              >
                <Globe className="w-3.5 h-3.5 text-brand-purple shrink-0" />
                <span>{uiLang === 'en' ? 'العربية' : 'English'}</span>
              </button>

              {/* Seed / Reset Baseline */}
              <button
                onClick={onSeed}
                className="flex items-center gap-1 px-2.5 min-h-[36px] lg:min-h-0 lg:py-1.5 text-xs font-semibold rounded-lg lg:rounded border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer whitespace-nowrap"
                title="Reset data to official Saudi directory baseline"
                aria-label={uiLang === 'en' ? 'Reset Seed' : 'إعادة ضبط'}
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="hidden sm:inline">{uiLang === 'en' ? 'Reset' : 'إعادة ضبط'}</span>
              </button>

              {/* Export Backup */}
              <button
                onClick={handleExport}
                className="flex items-center gap-1 px-2.5 min-h-[36px] lg:min-h-0 lg:py-1.5 text-xs font-semibold rounded-lg lg:rounded border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer whitespace-nowrap"
                title="Export JSON Backup"
                aria-label={uiLang === 'en' ? 'Export Backup' : 'تصدير'}
              >
                <Download className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="hidden sm:inline">{uiLang === 'en' ? 'Export' : 'تصدير'}</span>
              </button>

              {/* Import Backup */}
              <label
                className="flex items-center gap-1 px-2.5 min-h-[36px] lg:min-h-0 lg:py-1.5 text-xs font-semibold rounded-lg lg:rounded border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer transition whitespace-nowrap"
                title="Import JSON Backup"
                aria-label={uiLang === 'en' ? 'Import Backup' : 'استيراد'}
              >
                <Upload className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="hidden sm:inline">{uiLang === 'en' ? 'Import' : 'استيراد'}</span>
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>

              {/* Sign Out (desktop) */}
              {onLogout && (
                <button
                  onClick={onLogout}
                  className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 transition cursor-pointer whitespace-nowrap"
                  title={uiLang === 'en' ? 'Sign Out' : 'تسجيل الخروج'}
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" />
                  <span>{uiLang === 'en' ? 'Sign Out' : 'خروج'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
