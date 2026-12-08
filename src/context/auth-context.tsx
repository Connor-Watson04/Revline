import { createContext, useContext, useState, type ReactNode } from 'react';
import testAccounts from '@/data/test-accounts.json';

// What a logged-in user looks like
type User = { username: string; email: string };

// What a stored account looks like (a user plus their password)
type Account = User & { password: string };

// What signUp tells the screen: it worked, or which detail is already taken
export type SignUpResult = 'ok' | 'email-taken' | 'username-taken';

// What the noticeboard holds
type AuthValue = {
  user: User | null;                                     // null means logged out
  signIn: (email: string, password: string) => boolean;  // true if the details matched
  signUp: (username: string, email: string, password: string) => SignUpResult;
  signOut: () => void;
};

// The empty noticeboard
const AuthContext = createContext<AuthValue | null>(null);

// Compare two pieces of text without caring about capital letters
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

// The provider: holds the real data and wraps the whole app
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Accounts made on the sign-up screen. They only live in memory, so they disappear when the app reloads.
  const [signedUpAccounts, setSignedUpAccounts] = useState<Account[]>([]);

  // Everyone who can log in: the test accounts from the JSON file plus anyone who signed up.
  // Worked out fresh every time, so edits to test-accounts.json show up straight away.
  const accounts = [...testAccounts, ...signedUpAccounts];

  function signIn(email: string, password: string) {
    email = email.trim();   // a stray space from the keyboard shouldn't stop a login

    // Look for an account with this email (any capitals) and exactly this password
    const account = accounts.find((a) => same(a.email, email) && a.password === password);
    if (!account) return false;

    setUser({ username: account.username, email: account.email });
    return true;
  }

  function signUp(username: string, email: string, password: string): SignUpResult {
    username = username.trim();
    email = email.trim();

    if (accounts.some((a) => same(a.email, email))) return 'email-taken';
    if (accounts.some((a) => same(a.username, username))) return 'username-taken';

    // Add the new account to the end of the list, then log them straight in
    setSignedUpAccounts([...signedUpAccounts, { username, email, password }]);
    setUser({ username, email });
    return 'ok';
  }

  function signOut() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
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
