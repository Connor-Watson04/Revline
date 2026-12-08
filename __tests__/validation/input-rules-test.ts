import { validateInput } from '@/validation/input-rules';

// validateInput returns '' when a value is fine, or the error message when it isn't.

describe('validateInput', () => {
  describe('email', () => {
    it('accepts a normal email address', () => {
      expect(validateInput('email', 'miles@revline.app')).toBe('');
    });

    it('ignores spaces the keyboard adds at the start or end', () => {
      expect(validateInput('email', ' miles@revline.app ')).toBe('');
    });

    it.each(['', 'miles', 'miles@revline', '@revline.app'])('rejects "%s"', (value) => {
      expect(validateInput('email', value)).toBe('Enter a valid email address');
    });
  });

  describe('password (logging in)', () => {
    it('accepts any password that is not empty', () => {
      expect(validateInput('password', 'abc')).toBe('');
    });

    it('rejects an empty password', () => {
      expect(validateInput('password', '')).toBe('Enter your password');
    });
  });

  describe('newPassword (signing up)', () => {
    it('accepts 8 or more characters', () => {
      expect(validateInput('newPassword', '12345678')).toBe('');
    });

    it('rejects fewer than 8 characters', () => {
      expect(validateInput('newPassword', '1234567')).toBe('Password needs at least 8 characters');
    });
  });

  describe('text', () => {
    it('accepts any non-empty text', () => {
      expect(validateInput('text', 'E30')).toBe('');
    });

    it('rejects text that is only spaces', () => {
      expect(validateInput('text', '   ')).toBe('This field is required');
    });
  });

  describe('username', () => {
    it.each(['miles', 'miles.e30', 'dani_gt3'])('accepts "%s"', (value) => {
      expect(validateInput('username', value)).toBe('');
    });

    it('ignores spaces at the start or end', () => {
      expect(validateInput('username', 'miles.e30 ')).toBe('');
    });

    it('rejects fewer than 3 characters', () => {
      expect(validateInput('username', 'mk')).toBe('Username needs at least 3 characters');
    });

    it('rejects more than 20 characters', () => {
      expect(validateInput('username', 'a'.repeat(21))).toBe('Username can be at most 20 characters');
    });

    it.each(['miles e30', 'miles!', 'miles@revline'])('rejects "%s"', (value) => {
      expect(validateInput('username', value)).toBe('Only letters, numbers, dots and underscores');
    });
  });

  describe('number', () => {
    it('accepts digits', () => {
      expect(validateInput('number', '1989')).toBe('');
    });

    it('rejects letters', () => {
      expect(validateInput('number', '12a')).toBe('Numbers only');
    });
  });

  describe('tel', () => {
    it('accepts a phone number with + and spaces', () => {
      expect(validateInput('tel', '+44 7700 900123')).toBe('');
    });

    it('rejects a number that is too short', () => {
      expect(validateInput('tel', '123')).toBe('Enter a valid phone number');
    });
  });
});
