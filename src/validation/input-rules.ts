import { z } from 'zod';

// The input types the app understands (moved here so Input and the rules share one list)
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel';

// One Zod rule per input type
export const inputRules: Record<InputType, z.ZodType<string>> = {
  text: z.string().trim().min(1, 'This field is required'),
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Password needs at least 8 characters'),
  number: z.string().regex(/^\d+$/, 'Numbers only'),
  tel: z.string().regex(/^\+?[\d\s]{7,15}$/, 'Enter a valid phone number'),
};

// Check one value: returns the error message, or '' if it's fine
export function validateInput(type: InputType, value: string): string {
  const result = inputRules[type].safeParse(value);
  return result.success ? '' : result.error.issues[0].message;
}
