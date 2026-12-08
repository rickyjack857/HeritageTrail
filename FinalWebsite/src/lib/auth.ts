// Adapted from the supplied auth.js for React and TanStack navigation.
// Academic demo only: accounts last for this browser tab. Never store plaintext passwords.
import type { DemoUser } from './heritage-store';

export const USERS_KEY = 'heritagetrail_users';
export const CURRENT_KEY = 'heritagetrail_current_user';
const GUEST_KEY = 'heritagetrail_guest';
interface DemoAccount { profile: DemoUser; salt: string; verifier: string }

function readSession<T>(key: string, fallback: T): T {
  try { return JSON.parse(window.sessionStorage.getItem(key) ?? 'null') as T ?? fallback; }
  catch { return fallback; }
}
function getUsers(): DemoAccount[] {
  const value = readSession<DemoAccount[]>(USERS_KEY, []);
  return Array.isArray(value) ? value : [];
}
function hex(bytes: Uint8Array) { return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join(''); }
async function passwordVerifier(password: string, salt: string) {
  const key = await window.crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await window.crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return hex(new Uint8Array(bits));
}
export async function registerDemoAccount(profile: Omit<DemoUser, 'mode'>, password: string, confirmPassword: string): Promise<void> {
  if (password !== confirmPassword) throw new Error('Passwords do not match.');
  const email = profile.email.trim().toLowerCase();
  if (getUsers().some(user => user.profile.email === email)) throw new Error('This email is already registered.');
  const salt = hex(window.crypto.getRandomValues(new Uint8Array(16)));
  const verifier = await passwordVerifier(password, salt);
  // Re-read after hashing so simultaneous registrations cannot overwrite one another.
  const users = getUsers();
  if (users.some(user => user.profile.email === email)) throw new Error('This email is already registered.');
  users.push({ profile: { ...profile, name: profile.name.trim(), email, mode: 'member' }, salt, verifier });
  window.sessionStorage.setItem(USERS_KEY, JSON.stringify(users));
}
export async function loginDemoAccount(email: string, password: string): Promise<DemoUser> {
  const account = getUsers().find(user => user.profile.email === email.trim().toLowerCase());
  if (!account || await passwordVerifier(password, account.salt) !== account.verifier) {
    throw new Error('Account not found or password is incorrect. Register first.');
  }
  return account.profile;
}
export function setCurrentDemoUser(user: DemoUser | null) {
  // Remove previous demonstration storage, including any original-script plaintext accounts.
  window.localStorage.removeItem('ht_demo_user');
  window.localStorage.removeItem(USERS_KEY);
  window.localStorage.removeItem(CURRENT_KEY);
  window.sessionStorage.removeItem(GUEST_KEY);
  if (!user) window.sessionStorage.removeItem(CURRENT_KEY);
  else {
    const profile: DemoUser = { name: user.name, email: user.email, mode: user.mode,
      ...(user.mobile ? { mobile: user.mobile } : {}),
      ...(user.location ? { location: user.location } : {}),
      ...(user.category ? { category: user.category } : {}) };
    window.sessionStorage.setItem(CURRENT_KEY, JSON.stringify(profile));
    if (user.mode === 'guest') window.sessionStorage.setItem(GUEST_KEY, 'true');
  }
}
export function getCurrentDemoUser(): DemoUser | null {
  const user = readSession<DemoUser | null>(CURRENT_KEY, null);
  if (user && typeof user.name === 'string' && typeof user.email === 'string' && (user.mode === 'member' || user.mode === 'guest')) return user;
  if (window.sessionStorage.getItem(GUEST_KEY) === 'true') return { name: 'Guest', email: 'guest@heritagetrail.demo', mode: 'guest' };
  return null;
}
