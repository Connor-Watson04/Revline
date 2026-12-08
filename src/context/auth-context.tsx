import { createContext, useContext, useState, type ReactNode } from 'react';
import testAccounts from '@/data/test-accounts.json';

// What a logged-in user looks like
type User = { username: string; email: string };

// What the noticeboard holds
type AuthValue = {
  user: User | null;                                     // null means logged out
  signIn: (email: string, password: string) => boolean;  // true if the details matched
  signOut: () => void;
};

// The empty noticeboard
const AuthContext = createContext<AuthValue | null>(null);

// The provider: holds the real data and wraps the whole app
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function signIn(email: string, password: string) {
    // Look for a test account with this email (any capitals) and exactly this password
    const account = testAccounts.find(
      (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password,
    );
    if (!account) return false;

    setUser({ username: account.username, email: account.email });
    return true;
  }

  function signOut() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// The hook screens use to read the noticeboard
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>');
  return value;
}
