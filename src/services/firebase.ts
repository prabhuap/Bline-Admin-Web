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
import { ContactItem, EventItem } from '../types';
import { INITIAL_CONTACTS, INITIAL_EVENTS } from '../data/seedData';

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
      } catch (err) {
        console.error('[Firebase] Error seeding Firestore:', err);
      }
    }
    setLocalContacts(INITIAL_CONTACTS);
    setLocalEvents(INITIAL_EVENTS);
  },

  // Export JSON backup
  exportJsonBackup(): string {
    const payload = {
      exportedAt: new Date().toISOString(),
      contacts: getLocalContacts(),
      events: getLocalEvents(),
    };
    return JSON.stringify(payload, null, 2);
  },

  // Import JSON backup
  async importJsonBackup(rawJson: string): Promise<{ contactsCount: number; eventsCount: number }> {
    const parsed = JSON.parse(rawJson);
    const contacts: ContactItem[] = parsed.contacts || [];
    const events: EventItem[] = parsed.events || [];

    if (db) {
      for (const c of contacts) {
        await setDoc(doc(db, 'contacts', c.id), c);
      }
      for (const e of events) {
        await setDoc(doc(db, 'events', e.id), e);
      }
    }

    setLocalContacts(contacts);
    setLocalEvents(events);
    return { contactsCount: contacts.length, eventsCount: events.length };
  },
};
