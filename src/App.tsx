import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DirectoryManager } from './components/DirectoryManager';
import { ContactModal } from './components/ContactModal';
import { EventsManager } from './components/EventsManager';
import { EventModal } from './components/EventModal';
import { ReportsManager } from './components/ReportsManager';
import { ImportantDatesManager } from './components/ImportantDatesManager';
import { ImportantDateModal } from './components/ImportantDateModal';
import { NotificationsManager } from './components/NotificationsManager';
import { NotificationModal } from './components/NotificationModal';
import { LivePreview } from './components/LivePreview';
import { PublicInfoPage } from './components/PublicInfoPage';
import {
  AdminLogin,
  isAdminSessionActive,
  setAdminSessionActive,
} from './components/AdminLogin';
import { DataService } from './services/firebase';
import { ContactItem, EventItem, ContactReportItem, ReportStatus, ImportantDateItem, NotificationItem, AppUserItem } from './types';
import { BookOpen, Calendar, Flag, CalendarDays, Bell } from 'lucide-react';

function detectPublicPage(): 'admin' | 'privacy' | 'terms' | 'support' {
  if (typeof window === 'undefined') return 'admin';
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const queryPage = (params.get('page') || '').toLowerCase();
  if (path.includes('privacy') || queryPage === 'privacy') return 'privacy';
  if (path.includes('terms') || queryPage === 'terms') return 'terms';
  if (path.includes('support') || queryPage === 'support') return 'support';
  return 'admin';
}

export const App: React.FC = () => {
  const [publicPage, setPublicPage] = useState<'admin' | 'privacy' | 'terms' | 'support'>(detectPublicPage);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(isAdminSessionActive);
  const [activeTab, setActiveTab] = useState<'directory' | 'events' | 'importantDates' | 'notifications' | 'reports'>('directory');
  const [uiLang, setUiLang] = useState<'en' | 'ar'>('en');

  // Data States
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [importantDates, setImportantDates] = useState<ImportantDateItem[]>([]);
  const [reports, setReports] = useState<ContactReportItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [users, setUsers] = useState<AppUserItem[]>([]);
  const [initialLoading, setInitialLoading] = useState<boolean>(true);

  // Modals
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactItem | null>(null);
  const [reviewingReport, setReviewingReport] = useState<ContactReportItem | null>(null);

  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  const [importantDateModalOpen, setImportantDateModalOpen] = useState(false);
  const [editingImportantDate, setEditingImportantDate] = useState<ImportantDateItem | null>(null);

  const [notificationModalOpen, setNotificationModalOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<NotificationItem | null>(null);

  // Previews
  const [previewContact, setPreviewContact] = useState<Partial<ContactItem> | null>(null);
  const [previewEvent, setPreviewEvent] = useState<Partial<EventItem> | null>(null);

  const loadData = async (showLoadingScreen = false) => {
    if (showLoadingScreen) setInitialLoading(true);
    try {
      const [c, e, d, r, n, u] = await Promise.all([
        DataService.fetchContacts(),
        DataService.fetchEvents(),
        DataService.fetchImportantDates(),
        DataService.fetchReports(),
        DataService.fetchNotifications(),
        DataService.fetchUsers(),
      ]);
      setContacts(c);
      setEvents(e);
      setImportantDates(d);
      setReports(r);
      setNotifications(n);
      setUsers(u);
      if (c.length > 0 && !previewContact) {
        setPreviewContact(c[0]);
      }
      if (e.length > 0 && !previewEvent) {
        setPreviewEvent(e[0]);
      }
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      if (showLoadingScreen) setInitialLoading(false);
    }
  };

  const navigatePublicPage = (next: 'admin' | 'privacy' | 'terms' | 'support') => {
    setPublicPage(next);
    if (typeof window !== 'undefined') {
      const targetUrl =
        next === 'privacy'
          ? '?page=privacy'
          : next === 'terms'
          ? '?page=terms'
          : next === 'support'
          ? '?page=support'
          : window.location.pathname;
      window.history.pushState({}, '', targetUrl);
    }
  };

  useEffect(() => {
    const onPopState = () => setPublicPage(detectPublicPage());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (publicPage === 'admin' && isAuthenticated) {
      loadData(true);
    }
  }, [publicPage, isAuthenticated]);

  if (publicPage === 'privacy' || publicPage === 'terms' || publicPage === 'support') {
    return (
      <PublicInfoPage
        page={publicPage}
        onSwitchPage={(p) => navigatePublicPage(p)}
      />
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  // Contact Actions — In-place line-item updates with zero full-page refresh
  const handleSaveContact = async (contact: ContactItem) => {
    // 1. Optimistically update only the line item in local state
    setContacts((prev) => {
      const index = prev.findIndex((c) => c.id === contact.id);
      if (index >= 0) {
        const next = [...prev];
        next[index] = contact;
        return next;
      }
      return [contact, ...prev];
    });
    setPreviewContact(contact);

    // 2. Persist to Firestore in background without full-page reloads
    try {
      await DataService.saveContact(contact);
      if (reviewingReport && reviewingReport.contactId === contact.id) {
        await handleUpdateReportStatus(reviewingReport, 'resolved');
        setReviewingReport(null);
      }
    } catch (err) {
      console.error('Failed to sync contact with Firestore:', err);
      await loadData(false);
    }
  };

  const handleUpdateReportStatus = async (
    report: ContactReportItem,
    status: ReportStatus
  ) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === report.id
          ? { ...r, status, updatedAt: new Date().toISOString() }
          : r
      )
    );
    try {
      await DataService.updateReportStatus(report.id, report.contactId, status);
    } catch (err) {
      console.error('Failed to update report status:', err);
      await loadData(false);
    }
  };

  const handleReviewAndFixReport = (report: ContactReportItem) => {
    const existing = contacts.find((c) => c.id === report.contactId);
    const contactToEdit = existing || report.contactData;
    setReviewingReport(report);
    setEditingContact(contactToEdit);
    setPreviewContact(contactToEdit);
    setContactModalOpen(true);
  };

  const handleDeleteContact = async (id: string) => {
    // 1. Instantly remove line item from local state
    setContacts((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (previewContact?.id === id) {
        setPreviewContact(filtered[0] || null);
      }
      return filtered;
    });

    // 2. Persist to Firestore in background
    try {
      await DataService.deleteContact(id);
    } catch (err) {
      console.error('Failed to delete contact from Firestore:', err);
      await loadData(false);
    }
  };

  // Event Actions — In-place line-item updates with zero full-page refresh
  const handleSaveEvent = async (event: EventItem) => {
    setEvents((prev) => {
      const index = prev.findIndex((e) => e.id === event.id);
      if (index >= 0) {
        const next = [...prev];
        next[index] = event;
        return next;
      }
      return [event, ...prev];
    });
    setPreviewEvent(event);

    try {
      await DataService.saveEvent(event);
    } catch (err) {
      console.error('Failed to save event to Firestore:', err);
      await loadData(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    setEvents((prev) => {
      const filtered = prev.filter((e) => e.id !== id);
      if (previewEvent?.id === id) {
        setPreviewEvent(filtered[0] || null);
      }
      return filtered;
    });

    try {
      await DataService.deleteEvent(id);
    } catch (err) {
      console.error('Failed to delete event from Firestore:', err);
      await loadData(false);
    }
  };

  // Important Dates Actions
  const handleSaveImportantDate = async (item: ImportantDateItem) => {
    setImportantDates((prev) => {
      const index = prev.findIndex((d) => d.id === item.id);
      if (index >= 0) {
        const next = [...prev];
        next[index] = item;
        return next;
      }
      return [item, ...prev];
    });

    try {
      await DataService.saveImportantDate(item);
    } catch (err) {
      console.error('Failed to save important date to Firestore:', err);
      await loadData(false);
    }
  };

  const handleDeleteImportantDate = async (id: string) => {
    setImportantDates((prev) => prev.filter((d) => d.id !== id));

    try {
      await DataService.deleteImportantDate(id);
    } catch (err) {
      console.error('Failed to delete important date from Firestore:', err);
      await loadData(false);
    }
  };

  // Notifications Actions
  const handleSaveNotification = async (item: NotificationItem) => {
    setNotifications((prev) => {
      const idx = prev.findIndex((n) => n.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = item;
        return next;
      }
      return [item, ...prev];
    });

    try {
      await DataService.saveNotification(item);
    } catch (err) {
      console.error('Failed to save notification to Firestore:', err);
      await loadData(false);
    }
  };

  const handleDeleteNotification = async (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));

    try {
      await DataService.deleteNotification(id);
    } catch (err) {
      console.error('Failed to delete notification from Firestore:', err);
      await loadData(false);
    }
  };

  // Seed baseline
  const handleSeed = async () => {
    if (confirm('Reset directory and events to the official Saudi government & enterprise baseline?')) {
      await DataService.seedAll();
      await loadData(false);
      alert('Database seeded successfully!');
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 flex flex-col font-sans ${uiLang === 'ar' ? 'rtl font-cairo' : 'ltr'}`}>
      {/* Top Header */}
      <Header
        contactsCount={contacts.length}
        eventsCount={events.length}
        onRefresh={() => loadData(false)}
        onSeed={handleSeed}
        onLogout={() => {
          setAdminSessionActive(false);
          setIsAuthenticated(false);
        }}
        uiLang={uiLang}
        setUiLang={setUiLang}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation Tabs (Directory, Events, and Reported Issues) */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse border-b border-slate-200 mb-6 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('directory')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'directory'
                ? 'bg-brand-purple text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{uiLang === 'en' ? 'Directory Contacts' : 'دليل جهات الاتصال'}</span>
            <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded-full">{contacts.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'events'
                ? 'bg-brand-purple text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{uiLang === 'en' ? 'Explore Events' : 'فعاليات استكشف'}</span>
            <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded-full">{events.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('importantDates')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'importantDates'
                ? 'bg-brand-purple text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>{uiLang === 'en' ? 'Important Dates' : 'المناسبات المهمة'}</span>
            <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded-full">{importantDates.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'notifications'
                ? 'bg-brand-purple text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>{uiLang === 'en' ? 'Notifications' : 'الإشعارات'}</span>
            <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded-full">{notifications.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'reports'
                ? 'bg-brand-purple text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Flag className="w-4 h-4" />
            <span>{uiLang === 'en' ? 'Reported Issues' : 'بلاغات الأخطاء'}</span>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                reports.filter((r) => r.status === 'pending').length > 0
                  ? 'bg-amber-400 text-slate-900'
                  : 'bg-white/20'
              }`}
            >
              {reports.filter((r) => r.status === 'pending').length}
            </span>
          </button>
        </div>

        {/* Tab Content */}
        {initialLoading ? (
          <div className="py-20 text-center text-slate-400 text-sm">
            Loading directory & events data...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Content Pane: Table or Grid */}
            <div className="lg:col-span-8">
              {activeTab === 'directory' && (
                <DirectoryManager
                  contacts={contacts}
                  selectedContactId={previewContact?.id}
                  pendingReportCounts={reports
                    .filter((r) => r.status === 'pending')
                    .reduce<Record<string, number>>((acc, r) => {
                      acc[r.contactId] = (acc[r.contactId] || 0) + 1;
                      return acc;
                    }, {})}
                  onAdd={() => {
                    setReviewingReport(null);
                    setEditingContact(null);
                    setContactModalOpen(true);
                  }}
                  onEdit={(c) => {
                    setReviewingReport(null);
                    setEditingContact(c);
                    setPreviewContact(c);
                    setContactModalOpen(true);
                  }}
                  onDelete={handleDeleteContact}
                  onSelectForPreview={(c) => setPreviewContact(c)}
                  uiLang={uiLang}
                />
              )}

              {activeTab === 'events' && (
                <EventsManager
                  events={events}
                  onAdd={() => {
                    setEditingEvent(null);
                    setEventModalOpen(true);
                  }}
                  onEdit={(e) => {
                    setEditingEvent(e);
                    setPreviewEvent(e);
                    setEventModalOpen(true);
                  }}
                  onDelete={handleDeleteEvent}
                  onSelectForPreview={(e) => setPreviewEvent(e)}
                  uiLang={uiLang}
                />
              )}

              {activeTab === 'importantDates' && (
                <ImportantDatesManager
                  importantDates={importantDates}
                  onAdd={() => {
                    setEditingImportantDate(null);
                    setImportantDateModalOpen(true);
                  }}
                  onEdit={(item) => {
                    setEditingImportantDate(item);
                    setImportantDateModalOpen(true);
                  }}
                  onDelete={handleDeleteImportantDate}
                  onSelectForPreview={() => {}}
                  uiLang={uiLang}
                />
              )}

              {activeTab === 'notifications' && (
                <NotificationsManager
                  notifications={notifications}
                  users={users}
                  onAdd={() => {
                    setEditingNotification(null);
                    setNotificationModalOpen(true);
                  }}
                  onEdit={(n) => {
                    setEditingNotification(n);
                    setNotificationModalOpen(true);
                  }}
                  onDelete={handleDeleteNotification}
                  uiLang={uiLang}
                />
              )}

              {activeTab === 'reports' && (
                <ReportsManager
                  reports={reports}
                  onReviewAndFix={handleReviewAndFixReport}
                  onUpdateStatus={handleUpdateReportStatus}
                  onSelectForPreview={(r) => {
                    const existing = contacts.find((c) => c.id === r.contactId);
                    setPreviewContact(existing || r.contactData);
                  }}
                  uiLang={uiLang}
                />
              )}
            </div>

            {/* Right Pane: Sticky Live Preview matching Flutter mobile design */}
            <div className="hidden lg:block lg:col-span-4 sticky top-20">
              <LivePreview
                contactPreview={previewContact}
                eventPreview={previewEvent}
                activeTab={
                  activeTab === 'events'
                    ? 'events'
                    : activeTab === 'importantDates'
                    ? 'importantDates'
                    : 'directory'
                }
                allContacts={contacts}
                importantDates={importantDates}
              />
            </div>
          </div>
        )}
      </main>

      {/* Contact Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => {
          setContactModalOpen(false);
          setReviewingReport(null);
        }}
        onSave={handleSaveContact}
        initialData={editingContact}
        activeReport={reviewingReport}
        onFormChange={(partial) => setPreviewContact(partial)}
      />

      {/* Event Modal */}
      <EventModal
        isOpen={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
        onSave={handleSaveEvent}
        initialData={editingEvent}
        onFormChange={(partial) => setPreviewEvent(partial)}
      />

      {/* Important Date Modal */}
      <ImportantDateModal
        isOpen={importantDateModalOpen}
        onClose={() => setImportantDateModalOpen(false)}
        onSave={handleSaveImportantDate}
        initialData={editingImportantDate}
      />

      {/* Notification Modal */}
      <NotificationModal
        isOpen={notificationModalOpen}
        onClose={() => setNotificationModalOpen(false)}
        onSave={handleSaveNotification}
        initialData={editingNotification}
        users={users}
      />

      {/* Footer Links for Privacy Policy & Support */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-200 mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <span>Bline KSA Admin Portal</span>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigatePublicPage('privacy')}
            className="hover:text-[#4F008C] font-medium underline cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => navigatePublicPage('terms')}
            className="hover:text-[#4F008C] font-medium underline cursor-pointer"
          >
            Terms &amp; Conditions
          </button>
          <button
            onClick={() => navigatePublicPage('support')}
            className="hover:text-[#4F008C] font-medium underline cursor-pointer"
          >
            Support
          </button>
        </div>
      </footer>
    </div>
  );
};
