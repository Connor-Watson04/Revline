import { Text } from 'react-native';
import { screen, userEvent } from '@testing-library/react-native';
import { renderRouter, testRouter } from 'expo-router/testing-library';
import RootLayout from '@/app/_layout';
import AuthLayout from '@/app/(auth)/_layout';
import LoginScreen from '@/app/(auth)/login';
import SignUpScreen from '@/app/(auth)/signup';

jest.mock('@/data/test-accounts.json', () => [
  { email: 'driver@revline.app', password: 'secret123', username: 'driver' },
]);

// A pretend app: your real root layout, auth layout and login screen,
// plus a simple stand-in for the Feed so this test doesn't depend on the tabs.
function renderApp() {
  return renderRouter({
    _layout: RootLayout,
    '(auth)/_layout': AuthLayout,
    '(auth)/login': LoginScreen,
    '(tabs)/index': () => <Text>Feed screen</Text>,
    '(auth)/signup': SignUpScreen,
  });
}

describe('Logging in (whole app)', () => {
  it('opens on the login screen when logged out', async () => {
    await renderApp();

    expect(screen).toHavePathname('/login');
    expect(screen.getByText('Welcome')).toBeOnTheScreen();
  });

  it('opens the sign up form when "Sign up" is tapped', async () => {
    const user = userEvent.setup();
    await renderApp();

    await user.press(screen.getByText('Sign up'));

    expect(await screen.findByText('Create an account')).toBeOnTheScreen();
    expect(screen).toHavePathname('/signup');
  });

  it('goes back to the same login screen from sign up, without piling up screens', async () => {
    const user = userEvent.setup();
    await renderApp();

    // login -> sign up -> login -> sign up -> login
    for (let i = 0; i < 2; i++) {
      await user.press(screen.getByText('Sign up'));
      await screen.findByText('Create an account');
      await user.press(screen.getByText('Log in'));
      await screen.findByText('Welcome');
    }

    expect(screen).toHavePathname('/login');
    expect(testRouter.canGoBack()).toBe(false);   // nothing piled up behind login
  });

  it('stays on login when the details are wrong', async () => {
    const user = userEvent.setup();
    await renderApp();

    await user.type(screen.getByPlaceholderText('you@example.com'), 'driver@revline.app');
    await user.type(screen.getByPlaceholderText('Enter your password'), 'wrong-password');
    await user.press(screen.getByText('Log in'));

    expect(screen).toHavePathname('/login');
    expect(screen.getByText('Email or password is incorrect')).toBeOnTheScreen();
  });

  it('moves to the feed after a correct login', async () => {
    const user = userEvent.setup();
    await renderApp();

    await user.type(screen.getByPlaceholderText('you@example.com'), 'driver@revline.app');
    await user.type(screen.getByPlaceholderText('Enter your password'), 'secret123');
    await user.press(screen.getByText('Log in'));

    expect(await screen.findByText('Feed screen')).toBeOnTheScreen();
    expect(screen).toHavePathname('/');
  });

  it('moves to the feed after signing up', async () => {
    const user = userEvent.setup();
    await renderApp();

    await user.press(screen.getByText('Sign up'));
    await screen.findByText('Create an account');
    await user.type(screen.getByPlaceholderText('Choose a username'), 'miles.e30');
    await user.type(screen.getByPlaceholderText('you@example.com'), 'miles@revline.app');
    await user.type(screen.getByPlaceholderText('Enter your password'), 'winter-rebuild');
    await user.type(screen.getByPlaceholderText('Re-enter your password'), 'winter-rebuild');
    await user.press(screen.getAllByText('Sign up').at(-1)!);   // the button, not the old link underneath

    expect(await screen.findByText('Feed screen')).toBeOnTheScreen();
    expect(screen).toHavePathname('/');
  });
});
