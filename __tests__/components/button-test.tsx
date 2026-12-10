import { render, screen, userEvent } from '@testing-library/react-native';
import Button from '@/components/Reusable/Button';

describe('<Button />', () => {
  it('shows its title', async () => {
    await render(<Button title="Log in" onPress={() => {}} />);

    expect(screen.getByText('Log in')).toBeOnTheScreen();
  });

  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(<Button title="Log in" onPress={onPress} />);

    await user.press(screen.getByText('Log in'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each(['Primary', 'Secondary', 'Tertiary'] as const)('renders the %s type', async (type) => {
    await render(<Button title="Go" type={type} onPress={() => {}} />);

    expect(screen.getByText('Go')).toBeOnTheScreen();
  });
});
