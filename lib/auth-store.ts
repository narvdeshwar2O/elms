import { UserRole } from "./mock-data";

const SESSION_KEY = "knpi_erp_session_v1";
const USERS_KEY = "knpi_erp_users_v1";

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  course?: string;
}

interface StoredAccount extends AuthUser {
  password: string;
}

export function getSession(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function setSession(user: AuthUser | null) {
  try {
    if (user) window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function registerAccount(account: StoredAccount): { ok: boolean; error?: string } {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const list: StoredAccount[] = raw ? JSON.parse(raw) : [];
    if (list.some((u) => u.email.toLowerCase() === account.email.toLowerCase())) {
      return { ok: false, error: "An account with this email already exists." };
    }
    window.localStorage.setItem(USERS_KEY, JSON.stringify([...list, account]));
    setSession({ name: account.name, email: account.email, role: account.role, course: account.course });
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not create account." };
  }
}

export function verifyAccount(email: string, password: string): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const list: StoredAccount[] = raw ? JSON.parse(raw) : [];
    const match = list.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!match) return null;
    const user: AuthUser = { name: match.name, email: match.email, role: match.role, course: match.course };
    setSession(user);
    return user;
  } catch {
    return null;
  }
}
