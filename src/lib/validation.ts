const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeText(value: string, maxLength: number): string {
  return value.replace(CONTROL_CHARS, '').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeMultiline(value: string, maxLength: number): string {
  return value
    .replace(CONTROL_CHARS, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength);
}

export function isValidName(value: string): boolean {
  const name = value.trim();
  if (name.length < 2 || name.length > 80) return false;
  return /^[\p{L}\p{M}][\p{L}\p{M}\s'’.-]*$/u.test(name);
}

export function isValidContact(value: string): boolean {
  const contact = value.trim();
  if (!contact || contact.length > 254) return false;

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
  if (isEmail) return true;

  return /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(contact);
}

export function isValidMessage(value: string): boolean {
  const message = value.trim();
  if (message.length < 10 || message.length > 2000) return false;
  return !/<\/?[a-z][^>]*>/i.test(message);
}

export function isValidService(value: string): boolean {
  return value.trim().length > 0;
}
