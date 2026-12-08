import { z } from 'zod';

// The input types the app understands (moved here so Input and the rules share one list)
export type InputType = 'text' | 'username' | 'email' | 'password' | 'newPassword' | 'number' | 'tel';

// One Zod rule per input type
export const inputRules: Record<InputType, z.ZodType<string>> = {
  text: z.string().trim().min(1, 'This field is required'),
  username: z
    .string()
    .trim()                                   // ignore spaces the keyboard adds at the ends
    .min(3, 'Username needs at least 3 characters')
    .max(20, 'Username can be at most 20 characters')
    .regex(/^[a-zA-Z0-9._]+$/, 'Only letters, numbers, dots and underscores'),
  email: z.string().trim().pipe(z.email('Enter a valid email address')),   // trim spaces, then check
  password: z.string().min(1, 'Enter your password'),                       // logging in: just not empty
  newPassword: z.string().min(8, 'Password needs at least 8 characters'),   // signing up: the strength rule
  number: z.string().regex(/^\d+$/, 'Numbers only'),
  tel: z.string().regex(/^\+?[\d\s]{7,15}$/, 'Enter a valid phone number'),
};

// Check one value: returns the error message, or '' if it's fine
export function validateInput(type: InputType, value: string): string {
  const result = inputRules[type].safeParse(value);
  return result.success ? '' : result.error.issues[0].message;
}
