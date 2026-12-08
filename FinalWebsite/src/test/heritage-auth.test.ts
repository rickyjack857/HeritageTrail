import { webcrypto } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CURRENT_KEY, USERS_KEY, getCurrentDemoUser, loginDemoAccount, registerDemoAccount, setCurrentDemoUser } from '@/lib/auth';

const profile = { name: 'Demo Visitor', email: 'visitor@example.test', mobile: '9876543210', location: 'Tamil Nadu', category: 'Temples' };
const demoPassword = 'MadeUpDemo123';
beforeEach(() => {
  vi.stubGlobal('crypto', webcrypto);
  window.sessionStorage.clear();
  window.localStorage.clear();
});
describe('supplied auth.js integration', () => {
  it('rejects mismatched password confirmation without creating an account', async () => {
    await expect(registerDemoAccount(profile, demoPassword, 'DifferentDemo')).rejects.toThrow('Passwords do not match.');
    expect(sessionStorage.getItem(USERS_KEY)).toBeNull();
  });
  it('rejects duplicate emails regardless of case and whitespace', async () => {
    await registerDemoAccount(profile, demoPassword, demoPassword);
    await expect(registerDemoAccount({ ...profile, email: ' VISITOR@EXAMPLE.TEST ' }, demoPassword, demoPassword)).rejects.toThrow('This email is already registered.');
    expect(JSON.parse(sessionStorage.getItem(USERS_KEY) ?? '[]')).toHaveLength(1);
  });
  it('requires registration before login', async () => {
    await expect(loginDemoAccount(profile.email, demoPassword)).rejects.toThrow('Account not found or password is incorrect. Register first.');
  });
  it('rejects an incorrect password for a registered account', async () => {
    await registerDemoAccount(profile, demoPassword, demoPassword);
    await expect(loginDemoAccount(profile.email, 'WrongDemo')).rejects.toThrow('Account not found or password is incorrect. Register first.');
  });
  it('logs in with normalized email and preserves registered profile fields', async () => {
    await registerDemoAccount(profile, demoPassword, demoPassword);
    const user = await loginDemoAccount(' VISITOR@EXAMPLE.TEST ', demoPassword);
    setCurrentDemoUser(user);
    expect(getCurrentDemoUser()).toEqual({ ...profile, mode: 'member' });
  });
  it('never persists plaintext passwords or credentials in localStorage', async () => {
    await registerDemoAccount(profile, demoPassword, demoPassword);
    setCurrentDemoUser(await loginDemoAccount(profile.email, demoPassword));
    expect(sessionStorage.getItem(USERS_KEY)).not.toContain(demoPassword);
    expect(sessionStorage.getItem(CURRENT_KEY)).not.toContain(demoPassword);
    expect(localStorage.length).toBe(0);
  });
  it('keeps guest access for the session and removes it on logout', () => {
    setCurrentDemoUser({ name: 'Guest', email: 'guest@heritagetrail.demo', mode: 'guest' });
    expect(getCurrentDemoUser()?.mode).toBe('guest');
    expect(sessionStorage.getItem('heritagetrail_guest')).toBe('true');
    setCurrentDemoUser(null);
    expect(getCurrentDemoUser()).toBeNull();
    expect(sessionStorage.getItem(CURRENT_KEY)).toBeNull();
    expect(sessionStorage.getItem('heritagetrail_guest')).toBeNull();
  });
});
