import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '@/context/auth-context';

// Use a known test account instead of your real (git-ignored) test-accounts.json
jest.mock('@/data/test-accounts.json', () => [
  { email: 'driver@revline.app', password: 'secret123', username: 'driver' },
]);

// renderHook runs useAuth inside an AuthProvider, so we can call signIn/signOut directly
const wrapper = ({ children }: { children: ReactNode }) => <AuthProvider>{children}</AuthProvider>;

describe('auth context', () => {
  it('starts logged out', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    expect(result.current.user).toBeNull();
  });

  it('signs in with a matching email and password', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let ok = false;
    await act(() => { ok = result.current.signIn('driver@revline.app', 'secret123'); });

    expect(ok).toBe(true);
    expect(result.current.user).toEqual({ username: 'driver', email: 'driver@revline.app' });
  });

  it('ignores capital letters in the email', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let ok = false;
    await act(() => { ok = result.current.signIn('Driver@Revline.app', 'secret123'); });

    expect(ok).toBe(true);
  });

  it('ignores spaces around the email', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let ok = false;
    await act(() => { ok = result.current.signIn('  driver@revline.app ', 'secret123'); });

    expect(ok).toBe(true);
  });

  it('refuses a wrong password', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let ok = true;
    await act(() => { ok = result.current.signIn('driver@revline.app', 'wrong-password'); });

    expect(ok).toBe(false);
    expect(result.current.user).toBeNull();
  });

  it('signs out', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    await act(() => { result.current.signIn('driver@revline.app', 'secret123'); });
    await act(() => { result.current.signOut(); });

    expect(result.current.user).toBeNull();
  });

  it('creates an account and logs straight in', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let outcome = '';
    await act(() => { outcome = result.current.signUp('miles.e30', 'miles@revline.app', 'winter-rebuild'); });

    expect(outcome).toBe('ok');
    expect(result.current.user).toEqual({ username: 'miles.e30', email: 'miles@revline.app' });
  });

  it('saves new accounts without stray spaces', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    await act(() => { result.current.signUp(' miles.e30 ', 'miles@revline.app ', 'winter-rebuild'); });

    expect(result.current.user).toEqual({ username: 'miles.e30', email: 'miles@revline.app' });
  });

  it('lets a new account log in again after signing out', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    await act(() => { result.current.signUp('miles.e30', 'miles@revline.app', 'winter-rebuild'); });
    await act(() => { result.current.signOut(); });
    let ok = false;
    await act(() => { ok = result.current.signIn('miles@revline.app', 'winter-rebuild'); });

    expect(ok).toBe(true);
    expect(result.current.user?.username).toBe('miles.e30');
  });

  it('refuses an email that already has an account', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let outcome = '';
    await act(() => { outcome = result.current.signUp('someone.new', 'DRIVER@revline.app', 'winter-rebuild'); });

    expect(outcome).toBe('email-taken');
    expect(result.current.user).toBeNull();
  });

  it('refuses a username that is taken', async () => {
    const { result } = await renderHook(() => useAuth(), { wrapper });

    let outcome = '';
    await act(() => { outcome = result.current.signUp('Driver', 'someone@revline.app', 'winter-rebuild'); });

    expect(outcome).toBe('username-taken');
    expect(result.current.user).toBeNull();
  });

  it('throws a helpful error when used outside AuthProvider', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});   // keep React's error log out of the output

    await expect(renderHook(() => useAuth())).rejects.toThrow('useAuth must be used inside <AuthProvider>');
  });
});
