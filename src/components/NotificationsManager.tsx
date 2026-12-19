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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-4 h-4 text-brand-purple" />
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
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#00C48C] hover:bg-[#00b07d] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إشعار جديد' : 'Add Notification'}</span>
        </button>
      </div>

      {/* Notifications Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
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
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                    {isAr ? 'لا توجد إشعارات مرسلة بعد' : 'No notifications sent yet.'}
                  </td>
                </tr>
              ) : (
                notifications.map((item) => {
                  const viewedCount = Object.keys(item.readBy || {}).length;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-bold text-slate-900 truncate">
                          {isAr ? item.titleAr || item.titleEn : item.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">
                          {isAr ? item.bodyAr || item.bodyEn : item.bodyEn}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${typeBadge(
                            item.type
                          )}`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        {item.targetType === 'all' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            <Users className="w-3 h-3" />
                            {isAr ? 'الجميع' : 'All Users'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4F008C] bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                            <UserCheck className="w-3 h-3" />
                            {item.targetUserIds.length}{' '}
                            {isAr ? 'مستخدم' : 'Selected'}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() => setViewingItem(item)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-brand-purple" />
                          <span>
                            {viewedCount} {isAr ? 'مشاهدة' : 'viewed'}
                          </span>
                        </button>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => onEdit(item)}
                            className="p-1.5 text-slate-500 hover:text-brand-purple hover:bg-purple-50 rounded-md transition cursor-pointer"
                            title="Edit Notification"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete "${item.titleEn}"?`)) {
                                onDelete(item.id);
                              }
                            }}
                            className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition cursor-pointer"
                            title="Delete Notification"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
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
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden border border-slate-200">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-brand-purple" />
                  <span>{isAr ? 'المستخدمون الذين شاهدوا الإشعار' : 'Notification Viewers'}</span>
                </h3>
                <p className="text-xs text-slate-500 truncate max-w-sm mt-0.5">
                  {viewingItem.titleEn}
                </p>
              </div>
              <button
                onClick={() => setViewingItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto divide-y divide-slate-100">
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
                    <div key={v.uid} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {displayName}
                        </div>
                        <div className="text-xs text-slate-500 font-mono truncate">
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
