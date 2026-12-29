import React, { useState } from 'react';
import { ContactReportItem, ReportStatus } from '../types';
import { Flag, CheckCircle2, XCircle, Wrench, Clock, Phone, Mail, MessageSquare, Globe } from 'lucide-react';

interface ReportsManagerProps {
  reports: ContactReportItem[];
  onReviewAndFix: (report: ContactReportItem) => void;
  onUpdateStatus: (report: ContactReportItem, status: ReportStatus) => void;
  onSelectForPreview: (report: ContactReportItem) => void;
  uiLang: 'en' | 'ar';
}

const FIELD_LABELS: Record<string, { en: string; ar: string }> = {
  phone: { en: 'Phone / Contact Center', ar: 'الرقم / مركز الاتصال' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
  website: { en: 'Official Website', ar: 'الموقع الإلكتروني' },
  working_hours: { en: 'Working Times', ar: 'أوقات العمل' },
  social_media: { en: 'Social Media', ar: 'وسائل التواصل' },
  other: { en: 'Other', ar: 'أخرى' },
};

export const ReportsManager: React.FC<ReportsManagerProps> = ({
  reports,
  onReviewAndFix,
  onUpdateStatus,
  onSelectForPreview,
  uiLang,
}) => {
  const [filter, setFilter] = useState<'all' | ReportStatus>('all');
  const isAr = uiLang === 'ar';

  const filtered = reports.filter((r) => filter === 'all' || r.status === filter);
  const pendingCount = reports.filter((r) => r.status === 'pending').length;

  const statusBadge = (status: ReportStatus) => {
    switch (status) {
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            {isAr ? 'تمت المعالجة' : 'Resolved'}
          </span>
        );
      case 'dismissed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            <XCircle className="w-3 h-3" />
            {isAr ? 'مرفوض' : 'Dismissed'}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3" />
            {isAr ? 'قيد المراجعة' : 'Pending Review'}
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Flag className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              {isAr ? 'بلاغات تصحيح بيانات جهات الاتصال' : 'Contact Misinformation Reports'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAr
              ? `${pendingCount} بلاغ بانتظار المراجعة والتحديث`
              : `${pendingCount} pending report(s) awaiting admin review & correction`}
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:mx-0 sm:px-0 sm:flex-wrap">
          {(['all', 'pending', 'resolved', 'dismissed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 min-h-[34px] sm:min-h-0 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                filter === tab
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab === 'all'
                ? isAr ? 'الكل' : 'All'
                : tab === 'pending'
                ? isAr ? 'قيد المراجعة' : 'Pending'
                : tab === 'resolved'
                ? isAr ? 'تمت المعالجة' : 'Resolved'
                : isAr ? 'مرفوض' : 'Dismissed'}
            </button>
          ))}
        </div>
      </div>

      {/* Reports List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Flag className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-600">
            {isAr ? 'لا توجد بلاغات في هذا القسم' : 'No contact reports in this view'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {isAr
              ? 'ستظهر هنا بلاغات المستخدمين عند الإبلاغ عن أخطاء في بيانات الاتصال.'
              : 'User reports submitted from the mobile Contact Details sheet will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((report) => (
            <div
              key={report.id}
              onClick={() => onSelectForPreview(report)}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:border-brand-purple/50 transition cursor-pointer space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-slate-900">
                      {isAr ? report.contactNameAr || report.contactNameEn : report.contactNameEn}
                    </h3>
                    {statusBadge(report.status)}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 break-all">
                    {isAr ? 'معرف الجهة:' : 'Contact ID:'}{' '}
                    <span className="font-mono">{report.contactId}</span>
                    {report.createdAt && (
                      <> • {new Date(report.createdAt).toLocaleString()}</>
                    )}
                  </p>
                </div>
              </div>

              {/* Reported Fields */}
              {report.reportedFields && report.reportedFields.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {report.reportedFields.map((f) => (
                    <span
                      key={f}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-purple-50 text-brand-purple border border-purple-100"
                    >
                      {FIELD_LABELS[f]
                        ? isAr
                          ? FIELD_LABELS[f].ar
                          : FIELD_LABELS[f].en
                        : f}
                    </span>
                  ))}
                </div>
              )}

              {/* User Description */}
              {report.description && (
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg p-3 text-xs text-slate-800">
                  <span className="font-bold text-amber-900 block mb-0.5">
                    {isAr ? 'ملاحظة المستخدم:' : 'User Report Note:'}
                  </span>
                  {report.description}
                </div>
              )}

              {/* Reported Contact Data Snapshot */}
              {report.contactData && (
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200/70 text-[11px] text-slate-600 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono">
                      {report.contactData.shortNumber || report.contactData.phone || report.contactData.internationalPhone || '—'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{report.contactData.email || '—'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono">{report.contactData.whatsapp || '—'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{report.contactData.website || '—'}</span>
                  </div>
                </div>
              )}

              {/* Reporter metadata & Admin Actions */}
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-[11px] text-slate-500">
                  {report.reporterName || report.reporterPhone ? (
                    <span>
                      {isAr ? 'المُبلّغ:' : 'Reported by:'}{' '}
                      <strong>{report.reporterName || 'Bline User'}</strong>
                      {report.reporterPhone ? ` (${report.reporterPhone})` : ''}
                    </span>
                  ) : (
                    <span>{isAr ? 'مستخدم تطبيق بيلاين' : 'Bline App User'}</span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => onReviewAndFix(report)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg bg-brand-purple hover:bg-purple-800 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>{isAr ? 'مراجعة وتصحيح' : 'Review & Fix'}</span>
                  </button>

                  {report.status !== 'resolved' && (
                    <button
                      onClick={() => onUpdateStatus(report, 'resolved')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 sm:py-1.5 rounded-lg bg-[#00C48C] hover:bg-[#00b07d] text-white text-xs font-semibold transition cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تم الحل' : 'Mark Resolved'}</span>
                    </button>
                  )}

                  {report.status === 'pending' && (
                    <button
                      onClick={() => onUpdateStatus(report, 'dismissed')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 sm:py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{isAr ? 'رفض' : 'Dismiss'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
