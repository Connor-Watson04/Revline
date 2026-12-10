import { useState } from 'react';
import { render, screen, userEvent } from '@testing-library/react-native';
import Input from '@/components/Reusable/Input';

// A do-nothing function to pass as onChangeText when a test doesn't care about typing
const noop = () => {};

describe('<Input />', () => {
  it('shows its label and placeholder', async () => {
    await render(<Input label="Email" placeHolder="you@example.com" value="" onChangeText={noop} />);

    expect(screen.getByText('Email')).toBeOnTheScreen();
    expect(screen.getByPlaceholderText('you@example.com')).toBeOnTheScreen();
  });

  it('sends each change to onChangeText as you type', async () => {
    // A tiny parent that keeps the text in state, like LoginForm does
    function Parent() {
      const [value, setValue] = useState('');
      return <Input label="Email" placeHolder="you@example.com" value={value} onChangeText={setValue} />;
    }
    const user = userEvent.setup();
    await render(<Parent />);

    const box = screen.getByPlaceholderText('you@example.com');
    await user.type(box, 'miles');

    expect(box).toHaveDisplayValue('miles');
  });

  it('shows the error message only when there is one', async () => {
    const { rerender } = await render(<Input label="Email" value="" onChangeText={noop} />);
    expect(screen.queryByText('Enter a valid email address')).not.toBeOnTheScreen();

    await rerender(<Input label="Email" value="" onChangeText={noop} error="Enter a valid email address" />);
    expect(screen.getByText('Enter a valid email address')).toBeOnTheScreen();
  });

  it('shows the action link only when it has both text and a link', async () => {
    const { rerender } = await render(<Input label="Password" value="" onChangeText={noop} />);
    expect(screen.queryByText('Forgot Password?')).not.toBeOnTheScreen();

    await rerender(<Input label="Password" value="" onChangeText={noop} actionText="Forgot Password?" />);
    expect(screen.queryByText('Forgot Password?')).not.toBeOnTheScreen();

    await rerender(
      <Input label="Password" value="" onChangeText={noop} actionText="Forgot Password?" actionLink="/forgot-password" />,
    );
    expect(screen.getByText('Forgot Password?')).toBeOnTheScreen();
  });

  it('hides the text and offers saved passwords for password inputs', async () => {
    await render(<Input type="password" placeHolder="Password" value="" onChangeText={noop} />);

    const box = screen.getByPlaceholderText('Password');
    expect(box).toHaveProp('secureTextEntry', true);
    expect(box).toHaveProp('autoComplete', 'current-password');
  });

  it('hides the text and offers a strong password for newPassword inputs', async () => {
    await render(<Input type="newPassword" placeHolder="New password" value="" onChangeText={noop} />);

    const box = screen.getByPlaceholderText('New password');
    expect(box).toHaveProp('secureTextEntry', true);
    expect(box).toHaveProp('autoComplete', 'new-password');
  });

  it('opens the email keyboard for email inputs', async () => {
    await render(<Input type="email" placeHolder="Email" value="" onChangeText={noop} />);

    const box = screen.getByPlaceholderText('Email');
    expect(box).toHaveProp('inputMode', 'email');
    expect(box).toHaveProp('autoCapitalize', 'none');
  });

  it('has an eye button on password boxes that shows and hides the password', async () => {
    const user = userEvent.setup();
    await render(<Input type="password" placeHolder="Password" value="secret123" onChangeText={noop} />);
    const box = screen.getByPlaceholderText('Password');

    expect(box).toHaveProp('secureTextEntry', true);                   // hidden to start with

    await user.press(screen.getByRole('button', { name: 'Show password' }));
    expect(box).toHaveProp('secureTextEntry', false);                  // now showing

    await user.press(screen.getByRole('button', { name: 'Hide password' }));
    expect(box).toHaveProp('secureTextEntry', true);                   // hidden again
  });

  it('has the eye button on new-password boxes too', async () => {
    await render(<Input type="newPassword" placeHolder="New password" value="" onChangeText={noop} />);

    expect(screen.getByRole('button', { name: 'Show password' })).toBeOnTheScreen();
  });

  it('has no eye button on other boxes', async () => {
    await render(<Input type="email" placeHolder="Email" value="" onChangeText={noop} />);

    expect(screen.queryByRole('button', { name: 'Show password' })).not.toBeOnTheScreen();
  });
});
