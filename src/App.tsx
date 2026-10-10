import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DirectoryManager } from './components/DirectoryManager';
import { ContactModal } from './components/ContactModal';
import { EventsManager } from './components/EventsManager';
import { EventModal } from './components/EventModal';
import { LivePreview } from './components/LivePreview';
import { DataService } from './services/firebase';
import { ContactItem, EventItem } from './types';
import { BookOpen, Calendar } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'directory' | 'events'>('directory');
  const [uiLang, setUiLang] = useState<'en' | 'ar'>('en');

  // Data States
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [initialLoading, setInitialLoading] = useState<boolean>(true);

  // Modals
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactItem | null>(null);

  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  // Previews
  const [previewContact, setPreviewContact] = useState<Partial<ContactItem> | null>(null);
  const [previewEvent, setPreviewEvent] = useState<Partial<EventItem> | null>(null);

  const loadData = async (showLoadingScreen = false) => {
    if (showLoadingScreen) setInitialLoading(true);
    try {
      const [c, e] = await Promise.all([
        DataService.fetchContacts(),
        DataService.fetchEvents(),
      ]);
      setContacts(c);
      setEvents(e);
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

  useEffect(() => {
    loadData(true);
  }, []);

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
    } catch (err) {
      console.error('Failed to sync contact with Firestore:', err);
      await loadData(false);
    }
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
        uiLang={uiLang}
        setUiLang={setUiLang}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation Tabs (Directory and Events only) */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse border-b border-slate-200 mb-6 pb-2">
          <button
            onClick={() => setActiveTab('directory')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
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
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
              activeTab === 'events'
                ? 'bg-brand-purple text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{uiLang === 'en' ? 'Events & Important Dates' : 'الفعاليات والمناسبات'}</span>
            <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded-full">{events.length}</span>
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
                  onAdd={() => {
                    setEditingContact(null);
                    setContactModalOpen(true);
                  }}
                  onEdit={(c) => {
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
            </div>

            {/* Right Pane: Sticky Live Preview matching Flutter mobile design */}
            <div className="hidden lg:block lg:col-span-4 sticky top-20">
              <LivePreview
                contactPreview={previewContact}
                eventPreview={previewEvent}
                activeTab={activeTab}
                allContacts={contacts}
              />
            </div>
          </div>
        )}
      </main>

      {/* Contact Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        onSave={handleSaveContact}
        initialData={editingContact}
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
    </div>
  );
};
