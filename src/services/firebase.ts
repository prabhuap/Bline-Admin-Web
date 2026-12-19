import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  Firestore,
} from 'firebase/firestore';
import { ContactItem, EventItem, ContactReportItem, ReportStatus, ImportantDateItem, NotificationItem, AppUserItem } from '../types';
import { INITIAL_CONTACTS, INITIAL_EVENTS, INITIAL_IMPORTANT_DATES } from '../data/seedData';

// Firebase configuration from environment
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

const isConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== 'YOUR_API_KEY'
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

if (isConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    db = getFirestore(app);
    console.log('[Firebase] Initialized Firestore successfully with project:', firebaseConfig.projectId);
  } catch (err) {
    console.warn('[Firebase] Initialization error, falling back to local persistent store:', err);
    db = null;
  }
} else {
  console.info('[Firebase] No credentials found in .env; operating in Local Persistent Store mode with seed data.');
}

// Local Storage Keys
const LOCAL_CONTACTS_KEY = 'bline_contacts_store';
const LOCAL_EVENTS_KEY = 'bline_events_store';
const LOCAL_REPORTS_KEY = 'bline_contact_reports_store';
const LOCAL_IMPORTANT_DATES_KEY = 'bline_important_dates_store';
const LOCAL_NOTIFICATIONS_KEY = 'bline_notifications_store';

function getLocalContacts(): ContactItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_CONTACTS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_CONTACTS_KEY, JSON.stringify(INITIAL_CONTACTS));
      return INITIAL_CONTACTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_CONTACTS;
  }
}

function setLocalContacts(items: ContactItem[]): void {
  localStorage.setItem(LOCAL_CONTACTS_KEY, JSON.stringify(items));
}

function getLocalEvents(): EventItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_EVENTS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(INITIAL_EVENTS));
      return INITIAL_EVENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_EVENTS;
  }
}

function setLocalEvents(items: EventItem[]): void {
  localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(items));
}

function getLocalReports(): ContactReportItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_REPORTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function setLocalReports(items: ContactReportItem[]): void {
  localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(items));
}

function getLocalImportantDates(): ImportantDateItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_IMPORTANT_DATES_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_IMPORTANT_DATES_KEY, JSON.stringify(INITIAL_IMPORTANT_DATES));
      return INITIAL_IMPORTANT_DATES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_IMPORTANT_DATES;
  }
}

function setLocalImportantDates(items: ImportantDateItem[]): void {
  localStorage.setItem(LOCAL_IMPORTANT_DATES_KEY, JSON.stringify(items));
}

function getLocalNotifications(): NotificationItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_NOTIFICATIONS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function setLocalNotifications(items: NotificationItem[]): void {
  localStorage.setItem(LOCAL_NOTIFICATIONS_KEY, JSON.stringify(items));
}

// Unified Service APIs
export const DataService = {
  isLiveFirestore(): boolean {
    return db !== null;
  },

  getProjectName(): string {
    return firebaseConfig.projectId || 'Local Persistent Store';
  },

  // Contacts
  async fetchContacts(): Promise<ContactItem[]> {
    if (db) {
      try {
        const colRef = collection(db, 'contacts');
        const snap = await getDocs(colRef);
        if (snap.empty) {
          // Auto-seed if collection is completely empty
          await this.seedAll();
          return INITIAL_CONTACTS;
        }
        return snap.docs.map(d => ({ ...d.data(), id: d.id } as ContactItem));
      } catch (err) {
        console.error('[Firebase] Error fetching contacts from Firestore:', err);
        return getLocalContacts();
      }
    }
    return getLocalContacts();
  },

  async saveContact(contact: ContactItem): Promise<void> {
    const itemWithTimestamp: ContactItem = {
      ...contact,
      updatedAt: new Date().toISOString(),
    };

    if (db) {
      try {
        const docRef = doc(db, 'contacts', contact.id);
        await setDoc(docRef, itemWithTimestamp, { merge: true });
        return;
      } catch (err) {
        console.error('[Firebase] Error saving contact to Firestore, saving locally:', err);
      }
    }

    const current = getLocalContacts();
    const index = current.findIndex(c => c.id === contact.id);
    if (index >= 0) {
      current[index] = itemWithTimestamp;
    } else {
      current.unshift(itemWithTimestamp);
    }
    setLocalContacts(current);
  },

  async deleteContact(id: string): Promise<void> {
    if (db) {
      try {
        const docRef = doc(db, 'contacts', id);
        await deleteDoc(docRef);
        return;
      } catch (err) {
        console.error('[Firebase] Error deleting contact from Firestore:', err);
      }
    }

    const current = getLocalContacts().filter(c => c.id !== id);
    setLocalContacts(current);
  },

  // Events
  async fetchEvents(): Promise<EventItem[]> {
    if (db) {
      try {
        const colRef = collection(db, 'events');
        const snap = await getDocs(colRef);
        if (snap.empty) {
          await this.seedAll();
          return INITIAL_EVENTS;
        }
        return snap.docs.map(d => ({ ...d.data(), id: d.id } as EventItem));
      } catch (err) {
        console.error('[Firebase] Error fetching events from Firestore:', err);
        return getLocalEvents();
      }
    }
    return getLocalEvents();
  },

  async saveEvent(event: EventItem): Promise<void> {
    const itemWithTimestamp: EventItem = {
      ...event,
      updatedAt: new Date().toISOString(),
    };

    if (db) {
      try {
        const docRef = doc(db, 'events', event.id);
        await setDoc(docRef, itemWithTimestamp, { merge: true });
        return;
      } catch (err) {
        console.error('[Firebase] Error saving event to Firestore, saving locally:', err);
      }
    }

    const current = getLocalEvents();
    const index = current.findIndex(e => e.id === event.id);
    if (index >= 0) {
      current[index] = itemWithTimestamp;
    } else {
      current.unshift(itemWithTimestamp);
    }
    setLocalEvents(current);
  },

  async deleteEvent(id: string): Promise<void> {
    if (db) {
      try {
        const docRef = doc(db, 'events', id);
        await deleteDoc(docRef);
        return;
      } catch (err) {
        console.error('[Firebase] Error deleting event from Firestore:', err);
      }
    }

    const current = getLocalEvents().filter(e => e.id !== id);
    setLocalEvents(current);
  },

  // Contact Misinformation Reports
  async fetchReports(): Promise<ContactReportItem[]> {
    if (db) {
      try {
        const colRef = collection(db, 'contact_reports');
        const snap = await getDocs(colRef);
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as ContactReportItem));
        items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        return items;
      } catch (err) {
        console.error('[Firebase] Error fetching contact reports from Firestore:', err);
        return getLocalReports();
      }
    }
    return getLocalReports();
  },

  async updateReportStatus(
    reportId: string,
    contactId: string,
    status: ReportStatus
  ): Promise<void> {
    const updatedAt = new Date().toISOString();

    if (db) {
      try {
        await setDoc(
          doc(db, 'contact_reports', reportId),
          { status, updatedAt },
          { merge: true }
        );
        if (contactId) {
          await setDoc(
            doc(db, 'contacts', contactId, 'reports', reportId),
            { status, updatedAt },
            { merge: true }
          ).catch(() => {});
        }
        return;
      } catch (err) {
        console.error('[Firebase] Error updating report status in Firestore:', err);
      }
    }

    const current = getLocalReports();
    const updated = current.map(r =>
      r.id === reportId ? { ...r, status, updatedAt } : r
    );
    setLocalReports(updated);
  },

  // Important Dates
  async fetchImportantDates(): Promise<ImportantDateItem[]> {
    if (db) {
      try {
        const colRef = collection(db, 'important_dates');
        const snap = await getDocs(colRef);
        if (snap.empty) {
          for (const d of INITIAL_IMPORTANT_DATES) {
            await setDoc(doc(db, 'important_dates', d.id), d);
          }
          return INITIAL_IMPORTANT_DATES;
        }
        return snap.docs.map(d => ({ ...d.data(), id: d.id } as ImportantDateItem));
      } catch (err) {
        console.error('[Firebase] Error fetching important dates from Firestore:', err);
        return getLocalImportantDates();
      }
    }
    return getLocalImportantDates();
  },

  async saveImportantDate(item: ImportantDateItem): Promise<void> {
    const itemWithTimestamp: ImportantDateItem = {
      ...item,
      updatedAt: new Date().toISOString(),
    };

    if (db) {
      try {
        await setDoc(doc(db, 'important_dates', item.id), itemWithTimestamp, { merge: true });
        return;
      } catch (err) {
        console.error('[Firebase] Error saving important date to Firestore:', err);
      }
    }

    const current = getLocalImportantDates();
    const index = current.findIndex(d => d.id === item.id);
    if (index >= 0) {
      current[index] = itemWithTimestamp;
    } else {
      current.unshift(itemWithTimestamp);
    }
    setLocalImportantDates(current);
  },

  async deleteImportantDate(id: string): Promise<void> {
    if (db) {
      try {
        await deleteDoc(doc(db, 'important_dates', id));
        return;
      } catch (err) {
        console.error('[Firebase] Error deleting important date from Firestore:', err);
      }
    }

    const current = getLocalImportantDates().filter(d => d.id !== id);
    setLocalImportantDates(current);
  },

  // App Users (for targeted notifications)
  async fetchUsers(): Promise<AppUserItem[]> {
    if (!db) return [];
    try {
      const snap = await getDocs(collection(db, 'users'));
      return snap.docs.map(d => ({
        uid: d.id,
        ...(d.data() as Omit<AppUserItem, 'uid'>),
      }));
    } catch (err) {
      console.error('[Firebase] Error fetching users from Firestore:', err);
      return [];
    }
  },

  // Notifications
  async fetchNotifications(): Promise<NotificationItem[]> {
    if (db) {
      try {
        const snap = await getDocs(collection(db, 'notifications'));
        const items = snap.docs.map(d => ({
          ...(d.data() as NotificationItem),
          id: d.id,
          readBy: (d.data().readBy as NotificationItem['readBy']) || {},
          deletedBy: (d.data().deletedBy as string[]) || [],
          targetUserIds: (d.data().targetUserIds as string[]) || [],
        }));
        items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        return items;
      } catch (err) {
        console.error('[Firebase] Error fetching notifications from Firestore:', err);
        return getLocalNotifications();
      }
    }
    return getLocalNotifications();
  },

  async saveNotification(item: NotificationItem): Promise<void> {
    const payload: NotificationItem = {
      ...item,
      updatedAt: new Date().toISOString(),
    };

    if (db) {
      try {
        await setDoc(doc(db, 'notifications', item.id), payload, { merge: true });
        return;
      } catch (err) {
        console.error('[Firebase] Error saving notification to Firestore:', err);
      }
    }

    const current = getLocalNotifications();
    const idx = current.findIndex(n => n.id === item.id);
    if (idx >= 0) {
      current[idx] = payload;
    } else {
      current.unshift(payload);
    }
    setLocalNotifications(current);
  },

  async deleteNotification(id: string): Promise<void> {
    if (db) {
      try {
        await deleteDoc(doc(db, 'notifications', id));
        return;
      } catch (err) {
        console.error('[Firebase] Error deleting notification from Firestore:', err);
      }
    }
    const current = getLocalNotifications().filter(n => n.id !== id);
    setLocalNotifications(current);
  },

  // Re-seed all data to default baseline
  async seedAll(): Promise<void> {
    if (db) {
      try {
        for (const c of INITIAL_CONTACTS) {
          await setDoc(doc(db, 'contacts', c.id), c);
        }
        for (const e of INITIAL_EVENTS) {
          await setDoc(doc(db, 'events', e.id), e);
        }
        for (const d of INITIAL_IMPORTANT_DATES) {
          await setDoc(doc(db, 'important_dates', d.id), d);
        }
      } catch (err) {
        console.error('[Firebase] Error seeding Firestore:', err);
      }
    }
    setLocalContacts(INITIAL_CONTACTS);
    setLocalEvents(INITIAL_EVENTS);
    setLocalImportantDates(INITIAL_IMPORTANT_DATES);
  },

  // Export JSON backup
  exportJsonBackup(): string {
    const payload = {
      exportedAt: new Date().toISOString(),
      contacts: getLocalContacts(),
      events: getLocalEvents(),
      importantDates: getLocalImportantDates(),
      reports: getLocalReports(),
    };
    return JSON.stringify(payload, null, 2);
  },

  // Import JSON backup
  async importJsonBackup(rawJson: string): Promise<{ contactsCount: number; eventsCount: number }> {
    const parsed = JSON.parse(rawJson);
    const contacts: ContactItem[] = parsed.contacts || [];
    const events: EventItem[] = parsed.events || [];
    const importantDates: ImportantDateItem[] = parsed.importantDates || [];

    if (db) {
      for (const c of contacts) {
        await setDoc(doc(db, 'contacts', c.id), c);
      }
      for (const e of events) {
        await setDoc(doc(db, 'events', e.id), e);
      }
      for (const d of importantDates) {
        await setDoc(doc(db, 'important_dates', d.id), d);
      }
    }

    setLocalContacts(contacts);
    setLocalEvents(events);
    if (importantDates.length > 0) {
      setLocalImportantDates(importantDates);
    }
    return { contactsCount: contacts.length, eventsCount: events.length };
  },
};
