import { render, screen, userEvent } from '@testing-library/react-native';
import { AuthProvider } from '@/context/auth-context';
import SignUpScreen from '@/app/(auth)/signup';

// One existing account, so we can test "already taken"
jest.mock('@/data/test-accounts.json', () => [
  { email: 'driver@revline.app', password: 'secret123', username: 'driver' },
]);

// Renders the sign-up screen (inside AuthProvider, because it uses useAuth) and hands back the boxes and button
async function renderSignUp() {
  await render(
    <AuthProvider>
      <SignUpScreen />
    </AuthProvider>,
  );
  return {
    username: screen.getByPlaceholderText('Choose a username'),
    email: screen.getByPlaceholderText('you@example.com'),
    password: screen.getByPlaceholderText('Enter your password'),
    confirm: screen.getByPlaceholderText('Re-enter your password'),
    signUp: screen.getByText('Sign up'),
  };
}

const allErrors = [
  'Username needs at least 3 characters',
  'Enter a valid email address',
  'Password needs at least 8 characters',
  'Please confirm your password',
];

describe('Sign up screen', () => {
  it('asks the phone to suggest a new password in both password boxes', async () => {
    const { password, confirm } = await renderSignUp();

    expect(password).toHaveProp('autoComplete', 'new-password');
    expect(confirm).toHaveProp('autoComplete', 'new-password');
  });

  it('lets each password box be shown on its own', async () => {
    const user = userEvent.setup();
    const { password, confirm } = await renderSignUp();

    // Two eyes, one per box: tap the first one only
    await user.press(screen.getAllByRole('button', { name: 'Show password' })[0]);

    expect(password).toHaveProp('secureTextEntry', false);
    expect(confirm).toHaveProp('secureTextEntry', true);
  });

  it('shows no errors before Sign up is tapped', async () => {
    await renderSignUp();

    for (const message of allErrors) {
      expect(screen.queryByText(message)).not.toBeOnTheScreen();
    }
  });

  it('shows an error under every box when the form is empty', async () => {
    const user = userEvent.setup();
    const { signUp } = await renderSignUp();

    await user.press(signUp);

    for (const message of allErrors) {
      expect(screen.getByText(message)).toBeOnTheScreen();
    }
  });

  it('keeps each box separate when typing', async () => {
    const user = userEvent.setup();
    const { username, email } = await renderSignUp();

    await user.type(username, 'miles.e30');

    expect(username).toHaveDisplayValue('miles.e30');
    expect(email).toHaveDisplayValue('');
  });

  it("says when the passwords don't match", async () => {
    const user = userEvent.setup();
    const { username, email, password, confirm, signUp } = await renderSignUp();

    await user.type(username, 'miles.e30');
    await user.type(email, 'miles@revline.app');
    await user.type(password, 'winter-rebuild');
    await user.type(confirm, 'winter-rebuilt');
    await user.press(signUp);

    expect(screen.getByText("Passwords don't match")).toBeOnTheScreen();
  });

  it('shows no errors when everything is valid', async () => {
    const user = userEvent.setup();
    const { username, email, password, confirm, signUp } = await renderSignUp();

    await user.type(username, 'miles.e30');
    await user.type(email, 'miles@revline.app');
    await user.type(password, 'winter-rebuild');
    await user.type(confirm, 'winter-rebuild');
    await user.press(signUp);

    for (const message of [...allErrors, "Passwords don't match"]) {
      expect(screen.queryByText(message)).not.toBeOnTheScreen();
    }
  });

  it('says when the email already has an account', async () => {
    const user = userEvent.setup();
    const { username, email, password, confirm, signUp } = await renderSignUp();

    await user.type(username, 'new.driver');
    await user.type(email, 'Driver@Revline.app');      // same email, different capitals
    await user.type(password, 'winter-rebuild');
    await user.type(confirm, 'winter-rebuild');
    await user.press(signUp);

    expect(screen.getByText('An account with this email already exists')).toBeOnTheScreen();
  });

  it('says when the username is taken', async () => {
    const user = userEvent.setup();
    const { username, email, password, confirm, signUp } = await renderSignUp();

    await user.type(username, 'Driver');
    await user.type(email, 'someone@revline.app');
    await user.type(password, 'winter-rebuild');
    await user.type(confirm, 'winter-rebuild');
    await user.press(signUp);

    expect(screen.getByText('That username is taken')).toBeOnTheScreen();
  });
});
