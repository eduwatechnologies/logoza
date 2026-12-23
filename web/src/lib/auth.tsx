'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface Account {
  name: string;
  email: string;
  createdAt: string;
}

interface StoredAccount extends Account {
  password: string;
}

interface AuthContextValue {
  user: Account | null;
  /** False until the stored session has been read on the client. */
  ready: boolean;
  signUp: (input: { name: string; email: string; password: string }) => Promise<void>;
  logIn: (input: { email: string; password: string }) => Promise<void>;
  logOut: () => void;
}

/**
 * Mock, client-only auth. Accounts and the session live in localStorage so the
 * dashboard can be built and demoed before the real backend exists. This is not
 * secure storage and must be replaced with server-side sessions before launch.
 */
const ACCOUNTS_KEY = 'logoza.accounts';
const SESSION_KEY = 'logoza.session';

const AuthContext = createContext<AuthContextValue | null>(null);

function readAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StoredAccount[]): void {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function toAccount(account: StoredAccount): Account {
  return { name: account.name, email: account.email, createdAt: account.createdAt };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Account | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const email = window.localStorage.getItem(SESSION_KEY);
    if (email) {
      const match = readAccounts().find((account) => account.email === email);
      if (match) setUser(toAccount(match));
    }
    setReady(true);
  }, []);

  const signUp = useCallback(
    async (input: { name: string; email: string; password: string }): Promise<void> => {
      const email = input.email.trim().toLowerCase();
      const accounts = readAccounts();
      if (accounts.some((account) => account.email === email)) {
        throw new Error('An account with that email already exists.');
      }
      const account: StoredAccount = {
        name: input.name.trim() || email.split('@')[0] || 'there',
        email,
        password: input.password,
        createdAt: new Date().toISOString(),
      };
      writeAccounts([...accounts, account]);
      window.localStorage.setItem(SESSION_KEY, email);
      setUser(toAccount(account));
    },
    []
  );

  const logIn = useCallback(async (input: { email: string; password: string }): Promise<void> => {
    const email = input.email.trim().toLowerCase();
    const match = readAccounts().find((account) => account.email === email);
    if (!match || match.password !== input.password) {
      throw new Error('Incorrect email or password.');
    }
    window.localStorage.setItem(SESSION_KEY, email);
    setUser(toAccount(match));
  }, []);

  const logOut = useCallback((): void => {
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, ready, signUp, logIn, logOut }),
    [user, ready, signUp, logIn, logOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider.');
  return context;
}

/** Renders children only once a session exists; otherwise redirects to /login. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !user) {
      const next =
        pathname && pathname !== '/login' ? `?next=${encodeURIComponent(pathname)}` : '';
      router.replace(`/login${next}`);
    }
  }, [ready, user, router, pathname]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-white/40">
        Loading…
      </div>
    );
  }

  return <>{children}</>;
}
