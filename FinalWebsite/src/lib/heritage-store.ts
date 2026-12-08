import { useEffect, useState } from "react";
import { getCurrentDemoUser, setCurrentDemoUser } from "@/lib/auth";

export interface DemoUser {
  name: string;
  email: string;
  mobile?: string;
  location?: string;
  category?: string;
  mode: "member" | "guest";
}

export interface DemoBooking {
  refNumber: string;
  visitorName: string;
  email: string;
  mobile: string;
  siteSlug: string;
  siteName: string;
  visitDate: string;
  visitors: number;
  visitorCategory: "Student" | "Family" | "Other";
  specialRequest?: string;
  createdAt: string;
}

export interface FeedbackEntry {
  id: string;
  name: string;
  email: string;
  siteName: string;
  rating: number;
  comment: string;
  date: string;
}

const KEYS = {
  user: "ht_demo_user",
  favourites: "ht_favourites",
  recent: "ht_recent_sites",
  bookings: "ht_demo_bookings",
  feedback: "ht_demo_feedback",
} as const;

const SYNC_EVENT = "heritagetrail:store";

const STARTER_FEEDBACK: FeedbackEntry[] = [
  {
    id: "fb-1",
    name: "Ananya Krishnan",
    email: "ananya.demo@example.edu",
    siteName: "Brihadeeswarar Temple",
    rating: 5,
    comment: "Having the temple etiquette guidelines right next to visiting hours made our student trip respectful and smooth.",
    date: "14 Nov 2026",
  },
  {
    id: "fb-2",
    name: "Karthik Nair",
    email: "karthik.demo@example.edu",
    siteName: "Mysore Palace",
    rating: 5,
    comment: "The visit planner and pass calculator helped our group budget passes and a local guide ahead of time.",
    date: "19 Nov 2026",
  },
  {
    id: "fb-3",
    name: "Meera Deshmukh",
    email: "meera.demo@example.edu",
    siteName: "Hampi Heritage Site",
    rating: 4,
    comment: "Clear category filters and inspiring photography—easy to discover lesser-known cultural villages too.",
    date: "23 Nov 2026",
  },
];

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(SYNC_EVENT));
}

export function generateBookingRef(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `HT-2026-${rand}`;
}

export function setDemoUser(user: DemoUser | null) {
  if (typeof window === "undefined") return;
  setCurrentDemoUser(user);
  window.dispatchEvent(new Event(SYNC_EVENT));
}

export function toggleFavouriteSite(slug: string): boolean {
  const current = readJson<string[]>(KEYS.favourites, []);
  const exists = current.includes(slug);
  const next = exists ? current.filter((id) => id !== slug) : [slug, ...current];
  writeJson(KEYS.favourites, next);
  return !exists;
}

export function recordRecentSite(slug: string) {
  const current = readJson<string[]>(KEYS.recent, []);
  const next = [slug, ...current.filter((id) => id !== slug)].slice(0, 6);
  writeJson(KEYS.recent, next);
}

export function saveDemoBooking(booking: DemoBooking) {
  const current = readJson<DemoBooking[]>(KEYS.bookings, []);
  writeJson(KEYS.bookings, [booking, ...current]);
}

export function saveFeedbackEntry(entry: FeedbackEntry) {
  const current = readJson<FeedbackEntry[]>(KEYS.feedback, STARTER_FEEDBACK);
  writeJson(KEYS.feedback, [entry, ...current]);
}

export function useHeritageStore() {
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [recentSites, setRecentSites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [feedback, setFeedback] = useState<FeedbackEntry[]>(STARTER_FEEDBACK);

  useEffect(() => {
    const load = () => {
      setUser(getCurrentDemoUser());
      setFavourites(readJson<string[]>(KEYS.favourites, []));
      setRecentSites(readJson<string[]>(KEYS.recent, []));
      setBookings(readJson<DemoBooking[]>(KEYS.bookings, []));
      setFeedback(readJson<FeedbackEntry[]>(KEYS.feedback, STARTER_FEEDBACK));
      setHydrated(true);
    };
    load();
    window.addEventListener(SYNC_EVENT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener(SYNC_EVENT, load);
      window.removeEventListener("storage", load);
    };
  }, []);

  return { hydrated, user, favourites, recentSites, bookings, feedback };
}