// IMPORTANT: only the SHA-256 digest is stored here. Never commit the password itself.
export const ADMIN_PASSWORD_SHA256 =
  '0d0dba2758134b549a256d89102cc38ebecbd2c5f585f6a867c8d88c34ef2468';

export const ADMIN_MAX_ATTEMPTS = 3;
export const ADMIN_LOCK_MS = 30_000;

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);

  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join(
    '',
  );
}

export function hashesMatch(left: string, right: string): boolean {
  if (left.length !== right.length) return false;

  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }

  return difference === 0;
}
