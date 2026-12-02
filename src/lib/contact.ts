export interface ContactInput {
  name: string;
  email: string;
  message: string;
}
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

/** Shared by the form and the server function. */
export function validateContact({ name, email, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  else if (name.length > 100) errors.name = 'That name is too long.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || email.length > 160) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Tell me a little more (at least 10 characters).';
  else if (message.length > 4000) errors.message = 'Please keep it under 4000 characters.';
  return errors;
}
