// Checks an email address and returns it trimmed and in lower case, or throws with a short reason.
export function cleanEmail(v) {
  const email = typeof v === 'string' ? v.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>".]{2,}$/.test(email)) throw new Error('bad email');
  return email;
}
