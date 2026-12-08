import { render, screen, userEvent } from '@testing-library/react-native';
import { AuthProvider } from '@/context/auth-context';
import LoginScreen from '@/app/(auth)/login';

jest.mock('@/data/test-accounts.json', () => [
  { email: 'driver@revline.app', password: 'secret123', username: 'driver' },
]);

// The login screen reads useAuth(), so it has to sit inside an AuthProvider
async function renderLogin() {
  await render(
    <AuthProvider>
      <LoginScreen />
    </AuthProvider>,
  );
  return {
    email: screen.getByPlaceholderText('you@example.com'),
    password: screen.getByPlaceholderText('Enter your password'),
    logIn: screen.getByText('Log in'),
  };
}

describe('Login screen', () => {
  it('shows the title, both boxes and the button', async () => {
    await renderLogin();

    expect(screen.getByText('Welcome')).toBeOnTheScreen();
    expect(screen.getByText('Log in to your garage.')).toBeOnTheScreen();
    expect(screen.getByText('Email')).toBeOnTheScreen();
    expect(screen.getByText('Password')).toBeOnTheScreen();
    expect(screen.getByText('Forgot Password?')).toBeOnTheScreen();
  });

  it('shows no errors before Log in is tapped', async () => {
    await renderLogin();

    expect(screen.queryByText('Enter a valid email address')).not.toBeOnTheScreen();
    expect(screen.queryByText('Enter your password')).not.toBeOnTheScreen();
  });

  it('shows both errors when the form is empty', async () => {
    const user = userEvent.setup();
    const { logIn } = await renderLogin();

    await user.press(logIn);

    expect(screen.getByText('Enter a valid email address')).toBeOnTheScreen();
    expect(screen.getByText('Enter your password')).toBeOnTheScreen();
  });

  it('shows only the email error when just the email is wrong', async () => {
    const user = userEvent.setup();
    const { email, password, logIn } = await renderLogin();

    await user.type(email, 'driver@revline');
    await user.type(password, 'secret123');
    await user.press(logIn);

    expect(screen.getByText('Enter a valid email address')).toBeOnTheScreen();
    expect(screen.queryByText('Enter your password')).not.toBeOnTheScreen();
  });

  it('says the details are wrong when they match no account', async () => {
    const user = userEvent.setup();
    const { email, password, logIn } = await renderLogin();

    await user.type(email, 'driver@revline.app');
    await user.type(password, 'not-the-password');
    await user.press(logIn);

    expect(screen.getByText('Email or password is incorrect')).toBeOnTheScreen();
  });

  it('clears old errors once the details are fixed', async () => {
    const user = userEvent.setup();
    const { email, password, logIn } = await renderLogin();

    await user.press(logIn);                       // empty form: both errors
    await user.type(email, 'driver@revline.app');
    await user.type(password, 'secret123');
    await user.press(logIn);                       // valid and correct

    expect(screen.queryByText('Enter a valid email address')).not.toBeOnTheScreen();
    expect(screen.queryByText('Enter your password')).not.toBeOnTheScreen();
    expect(screen.queryByText('Email or password is incorrect')).not.toBeOnTheScreen();
  });

  it('logs in even with a space after the email', async () => {
    const user = userEvent.setup();
    const { email, password, logIn } = await renderLogin();

    await user.type(email, 'driver@revline.app ');
    await user.type(password, 'secret123');
    await user.press(logIn);

    expect(screen.queryByText('Enter a valid email address')).not.toBeOnTheScreen();
    expect(screen.queryByText('Email or password is incorrect')).not.toBeOnTheScreen();
  });

  it('does not check password strength when logging in', async () => {
    const user = userEvent.setup();
    const { email, password, logIn } = await renderLogin();

    await user.type(email, 'driver@revline.app');
    await user.type(password, 'short');
    await user.press(logIn);

    // A short password is just "incorrect" here, not a strength error
    expect(screen.queryByText('Password needs at least 8 characters')).not.toBeOnTheScreen();
    expect(screen.getByText('Email or password is incorrect')).toBeOnTheScreen();
  });
});
