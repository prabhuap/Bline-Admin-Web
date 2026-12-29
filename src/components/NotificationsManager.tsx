import React, { useState } from 'react';
import { NotificationItem, AppUserItem } from '../types';
import { Plus, Bell, Users, UserCheck, Eye, Edit2, Trash2, X } from 'lucide-react';

interface NotificationsManagerProps {
  notifications: NotificationItem[];
  users: AppUserItem[];
  onAdd: () => void;
  onEdit: (item: NotificationItem) => void;
  onDelete: (id: string) => void;
  uiLang: 'en' | 'ar';
}

export const NotificationsManager: React.FC<NotificationsManagerProps> = ({
  notifications,
  users,
  onAdd,
  onEdit,
  onDelete,
  uiLang,
}) => {
  const [viewingItem, setViewingItem] = useState<NotificationItem | null>(null);
  const isAr = uiLang === 'ar';

  const typeBadge = (type: NotificationItem['type']) => {
    switch (type) {
      case 'alert':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'event':
        return 'bg-purple-50 text-[#4F008C] border-purple-200';
      case 'update':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  const viewersList = viewingItem ? Object.values(viewingItem.readBy || {}) : [];
  viewersList.sort((a, b) => (b.readAt || '').localeCompare(a.readAt || ''));

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-4 h-4 text-brand-purple shrink-0" />
            <span>{isAr ? 'إدارة الإشعارات' : 'User Notifications'}</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAr
              ? `إرسال إشعارات لجميع المستخدمين أو مستخدمين محددين (${users.length} مستخدم مسجل)`
              : `Send notifications to all or selected users (${users.length} registered user(s))`}
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[42px] sm:min-h-0 px-4 py-2 bg-[#00C48C] hover:bg-[#00b07d] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إشعار جديد' : 'Add Notification'}</span>
        </button>
      </div>

      {/* Notifications Table (stacks cleanly into cards below 640px) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div
          className="responsive-table-wrapper"
          tabIndex={0}
          role="region"
          aria-label={isAr ? 'جدول الإشعارات' : 'User notifications'}
        >
          <table className="responsive-table w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">{isAr ? 'الإشعار' : 'Notification'}</th>
                <th className="py-3 px-3">{isAr ? 'النوع' : 'Type'}</th>
                <th className="py-3 px-3">{isAr ? 'الجمهور' : 'Target'}</th>
                <th className="py-3 px-3">{isAr ? 'المشاهدات' : 'Viewed By'}</th>
                <th className="py-3 px-4 text-center">{isAr ? 'الإجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {notifications.length === 0 ? (
                <tr className="empty-row">
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                    {isAr ? 'لا توجد إشعارات مرسلة بعد' : 'No notifications sent yet.'}
                  </td>
                </tr>
              ) : (
                notifications.map((item) => {
                  const viewedCount = Object.keys(item.readBy || {}).length;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      <td data-primary="true" className="py-3 px-4 sm:max-w-xs">
                        <div className="font-bold text-sm sm:text-xs text-slate-900 sm:truncate">
                          {isAr ? item.titleAr || item.titleEn : item.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-500 line-clamp-2 sm:line-clamp-1 mt-0.5">
                          {isAr ? item.bodyAr || item.bodyEn : item.bodyEn}
                        </div>
                      </td>
                      <td data-label={isAr ? 'النوع' : 'Type'} className="py-3 px-3">
                        <div className="cell-value">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${typeBadge(
                              item.type
                            )}`}
                          >
                            {item.type}
                          </span>
                        </div>
                      </td>
                      <td data-label={isAr ? 'الجمهور' : 'Target'} className="py-3 px-3">
                        <div className="cell-value">
                          {item.targetType === 'all' ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 whitespace-nowrap">
                              <Users className="w-3 h-3" />
                              {isAr ? 'الجميع' : 'All Users'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4F008C] bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200 whitespace-nowrap">
                              <UserCheck className="w-3 h-3" />
                              {item.targetUserIds.length}{' '}
                              {isAr ? 'مستخدم' : 'Selected'}
                            </span>
                          )}
                        </div>
                      </td>
                      <td data-label={isAr ? 'المشاهدات' : 'Viewed By'} className="py-3 px-3">
                        <div className="cell-value">
                          <button
                            onClick={() => setViewingItem(item)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer whitespace-nowrap"
                          >
                            <Eye className="w-3.5 h-3.5 text-brand-purple" />
                            <span>
                              {viewedCount} {isAr ? 'مشاهدة' : 'viewed'}
                            </span>
                          </button>
                        </div>
                      </td>
                      <td data-actions="true" className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => onEdit(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 sm:p-1.5 text-slate-600 sm:text-slate-500 bg-slate-100 sm:bg-transparent hover:text-brand-purple hover:bg-purple-50 rounded-lg sm:rounded-md text-xs font-semibold transition cursor-pointer"
                            title="Edit Notification"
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
                            title="Delete Notification"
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

      {/* Viewers Modal */}
      {viewingItem && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain"
          onClick={() => setViewingItem(null)}
        >
          <div
            className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-lg w-full max-h-[88dvh] flex flex-col overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 border-b border-slate-200 bg-slate-50 shrink-0">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-brand-purple shrink-0" />
                  <span>{isAr ? 'المستخدمون الذين شاهدوا الإشعار' : 'Notification Viewers'}</span>
                </h3>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {viewingItem.titleEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingItem(null)}
                aria-label="Close viewers"
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto divide-y divide-slate-100 overscroll-contain pb-[max(1.25rem,env(safe-area-inset-bottom,0px))]">
              {viewersList.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  {isAr
                    ? 'لم يشاهد أي مستخدم هذا الإشعار بعد.'
                    : 'No users have viewed this notification yet.'}
                </div>
              ) : (
                viewersList.map((v) => {
                  const matchedUser = users.find((u) => u.uid === v.uid);
                  const displayName =
                    v.name ||
                    matchedUser?.customName ||
                    matchedUser?.displayNameEn ||
                    'Bline Member';
                  const displayPhone =
                    v.phone ||
                    matchedUser?.formattedPhone ||
                    matchedUser?.phoneNumber ||
                    v.uid;
                  return (
                    <div key={v.uid} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {displayName}
                        </div>
                        <div className="text-xs text-slate-500 font-mono truncate" dir="ltr">
                          {displayPhone}
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-400 whitespace-nowrap">
                        {v.readAt ? new Date(v.readAt).toLocaleString() : ''}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
