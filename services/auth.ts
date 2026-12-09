import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { useSyncExternalStore } from 'react';
import { User } from '@/types';

/**
 * Local demo authentication (accounts stored on the device, passwords hashed).
 * Replace the bodies of these functions with REST API calls once the backend exists.
 */

interface StoredUser extends User {
  passwordHash: string;
}

interface AuthState {
  ready: boolean;
  user: User | null;
}

const USERS_KEY = 'eposyandu.users';
const SESSION_KEY = 'eposyandu.session';

let users: StoredUser[] = [];
let state: AuthState = { ready: false, user: null };
const listeners = new Set<() => void>();

function setState(next: AuthState) {
  state = next;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

const normalize = (email: string) => email.trim().toLowerCase();

async function hash(email: string, password: string) {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${normalize(email)}:${password}`);
}

function publicUser(u: StoredUser): User {
  const { passwordHash: _ignored, ...rest } = u;
  return rest;
}

async function saveUsers() {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function init() {
  try {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    users = raw ? (JSON.parse(raw) as StoredUser[]) : [];
    const session = await AsyncStorage.getItem(SESSION_KEY);
    const found = session ? users.find((u) => u.email === session) : undefined;
    setState({ ready: true, user: found ? publicUser(found) : null });
  } catch {
    setState({ ready: true, user: null });
  }
}
void init();

export type AuthResult = { ok: true } | { ok: false; error: string };

export async function register(data: Omit<User, 'photo'> & { password: string }): Promise<AuthResult> {
  const email = normalize(data.email);
  if (users.some((u) => u.email === email)) return { ok: false, error: 'Email sudah terdaftar. Silakan login.' };
  const stored: StoredUser = {
    name: data.name.trim(),
    email,
    birthDate: data.birthDate,
    phone: data.phone,
    passwordHash: await hash(email, data.password),
  };
  users = [...users, stored];
  await saveUsers();
  await AsyncStorage.setItem(SESSION_KEY, email);
  setState({ ready: true, user: publicUser(stored) });
  return { ok: true };
}

export async function login(emailInput: string, password: string, remember: boolean): Promise<AuthResult> {
  const email = normalize(emailInput);
  const found = users.find((u) => u.email === email);
  if (!found) return { ok: false, error: 'Akun belum terdaftar. Silakan daftar terlebih dahulu.' };
  if (found.passwordHash !== (await hash(email, password))) return { ok: false, error: 'Password salah.' };
  if (remember) await AsyncStorage.setItem(SESSION_KEY, email);
  else await AsyncStorage.removeItem(SESSION_KEY);
  setState({ ready: true, user: publicUser(found) });
  return { ok: true };
}

export async function logout() {
  await AsyncStorage.removeItem(SESSION_KEY);
  setState({ ready: true, user: null });
}

export async function updateProfile(patch: Partial<Omit<User, 'email'>>): Promise<void> {
  if (!state.user) return;
  const email = state.user.email;
  users = users.map((u) => (u.email === email ? { ...u, ...patch } : u));
  await saveUsers();
  const found = users.find((u) => u.email === email);
  if (found) setState({ ready: true, user: publicUser(found) });
}

/** Changes a password. When `current` is given it must match (logged-in flow). */
export async function resetPassword(emailInput: string, newPassword: string, current?: string): Promise<AuthResult> {
  const email = normalize(emailInput);
  const found = users.find((u) => u.email === email);
  if (!found) return { ok: false, error: 'Email tidak ditemukan.' };
  if (current !== undefined && found.passwordHash !== (await hash(email, current))) {
    return { ok: false, error: 'Password lama salah.' };
  }
  const passwordHash = await hash(email, newPassword);
  users = users.map((u) => (u.email === email ? { ...u, passwordHash } : u));
  await saveUsers();
  return { ok: true };
}

export function useAuth(): AuthState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}
