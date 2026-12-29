import React, { useState, useEffect } from 'react';
import { NotificationItem, NotificationType, AppUserItem } from '../types';
import { X, Users, UserCheck, Search } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: NotificationItem) => void;
  initialData?: NotificationItem | null;
  users: AppUserItem[];
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  users,
}) => {
  const [titleEn, setTitleEn] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const [bodyAr, setBodyAr] = useState('');
  const [type, setType] = useState<NotificationType>('info');
  const [targetType, setTargetType] = useState<'all' | 'selected'>('all');
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitleEn(initialData.titleEn || '');
      setTitleAr(initialData.titleAr || '');
      setBodyEn(initialData.bodyEn || '');
      setBodyAr(initialData.bodyAr || '');
      setType(initialData.type || 'info');
      setTargetType(initialData.targetType || 'all');
      setSelectedUserIds(initialData.targetUserIds || []);
    } else {
      setTitleEn('');
      setTitleAr('');
      setBodyEn('');
      setBodyAr('');
      setType('info');
      setTargetType('all');
      setSelectedUserIds([]);
    }
    setUserSearch('');
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const toggleUser = (uid: string) => {
    setSelectedUserIds((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid]
    );
  };

  const filteredUsers = users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (u.customName || '').toLowerCase().includes(q) ||
      (u.displayNameEn || '').toLowerCase().includes(q) ||
      (u.phoneNumber || '').toLowerCase().includes(q) ||
      (u.formattedPhone || '').toLowerCase().includes(q) ||
      u.uid.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() && !titleAr.trim()) {
      setError('Please enter a notification title.');
      return;
    }
    if (!bodyEn.trim() && !bodyAr.trim()) {
      setError('Please enter a notification message.');
      return;
    }
    if (targetType === 'selected' && selectedUserIds.length === 0) {
      setError('Please select at least one target user or switch to All Users.');
      return;
    }

    const item: NotificationItem = {
      id: initialData?.id || `notif-${Date.now()}`,
      titleEn: titleEn.trim() || titleAr.trim(),
      titleAr: titleAr.trim() || titleEn.trim(),
      bodyEn: bodyEn.trim() || bodyAr.trim(),
      bodyAr: bodyAr.trim() || bodyEn.trim(),
      type,
      targetType,
      targetUserIds: targetType === 'selected' ? selectedUserIds : [],
      readBy: initialData?.readBy || {},
      deletedBy: initialData?.deletedBy || [],
      createdAt: initialData?.createdAt || new Date().toISOString(),
    };
    onSave(item);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[94dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 bg-slate-50 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {initialData ? 'Edit Notification' : 'Send New Notification'}
            </h2>
            <p className="text-xs text-slate-500">
              Broadcast to all users or target specific registered users.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto overscroll-contain">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Title (English) *
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Service Update"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Title (Arabic)
              </label>
              <input
                type="text"
                dir="rtl"
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="مثال: تحديث الخدمة"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple font-cairo"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Message (English) *
              </label>
              <textarea
                rows={3}
                value={bodyEn}
                onChange={(e) => setBodyEn(e.target.value)}
                placeholder="Enter notification details..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Message (Arabic)
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={bodyAr}
                onChange={(e) => setBodyAr(e.target.value)}
                placeholder="أدخل تفاصيل الإشعار..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple font-cairo"
              />
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Notification Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['info', 'update', 'alert', 'event'] as NotificationType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`py-2 px-3 rounded-lg text-xs font-bold capitalize border transition cursor-pointer ${
                    type === t
                      ? 'bg-[#4F008C] text-white border-[#4F008C]'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Target Audience
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setTargetType('all')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  targetType === 'all'
                    ? 'bg-[#E6F9F3] text-[#00A878] border-[#00C48C]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>All Users</span>
              </button>
              <button
                type="button"
                onClick={() => setTargetType('selected')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  targetType === 'selected'
                    ? 'bg-purple-50 text-[#4F008C] border-[#4F008C]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Selected Users ({selectedUserIds.length})</span>
              </button>
            </div>
          </div>

          {/* User Picker when Selected Users */}
          {targetType === 'selected' && (
            <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/70 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search users by name, phone, or UID..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div className="max-h-44 overflow-y-auto divide-y divide-slate-100 bg-white rounded-lg border border-slate-200">
                {filteredUsers.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No registered users found.
                  </div>
                ) : (
                  filteredUsers.map((u) => {
                    const checked = selectedUserIds.includes(u.uid);
                    const name = u.customName || u.displayNameEn || 'Bline Member';
                    const phone = u.formattedPhone || u.phoneNumber || u.uid;
                    return (
                      <label
                        key={u.uid}
                        className="flex items-center gap-3 px-3 py-2 hover:bg-slate-50 cursor-pointer text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleUser(u.uid)}
                          className="rounded text-[#4F008C] focus:ring-[#4F008C]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 truncate">{name}</div>
                          <div className="text-[11px] text-slate-500 font-mono truncate">
                            {phone}
                          </div>
                        </div>
                      </label>
                    );
                  })
                )}
              </div>
            </div>
          )}

          </div>

          {/* Sticky Footer */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:px-6 sm:py-4 border-t border-slate-200 bg-slate-50 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 text-sm sm:text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 sm:py-2 text-sm sm:text-xs font-bold text-white bg-[#00C48C] hover:bg-[#00b07d] rounded-lg shadow-xs transition cursor-pointer"
            >
              {initialData ? 'Save Changes' : 'Send Notification'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
