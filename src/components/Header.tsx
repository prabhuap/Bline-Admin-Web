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
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src="/bline_logo.png" alt="Bline Logo" className="h-9 w-auto object-contain" />
            <div className="border-l border-slate-200 pl-3 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-3">
              <h1 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                Bline Console
                <span className="text-xs px-2 py-0.5 rounded font-medium bg-purple-50 text-brand-purple border border-purple-100">
                  Directory & Events
                </span>
              </h1>
              <p className="text-xs text-slate-500">
                {uiLang === 'en' ? 'Saudi Unified Business Directory Management' : 'إدارة الدليل الرقمي الموحد للأعمال'}
              </p>
            </div>
          </div>

          {/* Quick Metrics & Storage Status */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            {/* Storage Status Badge */}
            <div className="hidden md:flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1 rounded-full text-xs font-medium border bg-slate-50 text-slate-700 border-slate-200">
              <div className={`w-2 h-2 rounded-full ${isFirestore ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-slate-500" />
                {isFirestore ? `Firestore: ${projectName}` : 'Local Firestore Store'}
              </span>
            </div>

            {/* Counts Badge */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
              <span><strong>{contactsCount}</strong> Contacts</span>
              <span>•</span>
              <span><strong>{eventsCount}</strong> Events</span>
            </div>

            {/* Language Switcher */}
            <button
              onClick={() => setUiLang(uiLang === 'en' ? 'ar' : 'en')}
              className="flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
              title="Toggle Portal Language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-purple" />
              <span>{uiLang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Seed / Reset Baseline */}
            <button
              onClick={onSeed}
              className="flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
              title="Reset data to official Saudi directory baseline"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">{uiLang === 'en' ? 'Reset Seed' : 'إعادة ضبط'}</span>
            </button>

            {/* Export Backup */}
            <button
              onClick={handleExport}
              className="flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
              title="Export JSON Backup"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">{uiLang === 'en' ? 'Export' : 'تصدير'}</span>
            </button>

            {/* Import Backup */}
            <label className="flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer transition">
              <Upload className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">{uiLang === 'en' ? 'Import' : 'استيراد'}</span>
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>

            {/* Sign Out */}
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold rounded border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 transition cursor-pointer"
                title={uiLang === 'en' ? 'Sign Out' : 'تسجيل الخروج'}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{uiLang === 'en' ? 'Sign Out' : 'خروج'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
