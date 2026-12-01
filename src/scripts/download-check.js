// One set of rules for the profile download form, used by the pop-up in the
// browser and again by /api/profile-pdf on the server.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// A phone number: digits with optional +, spaces, brackets, dots or dashes,
// and 7 to 15 digits in all (the international maximum).
export function isPhone(value) {
  const digits = (value.match(/\d/g) || []).length;
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15;
}

// Trim, drop control characters, collapse spaces and cap the length.
export function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

// Returns the cleaned details, or an error message to show the visitor.
export function checkDownload(form) {
  const details = {
    name: clean(form.name, 100),
    company: clean(form.company, 120),
    contact: clean(form.contact, 120),
  };
  if (!details.name || !details.company) return { error: 'Please add your name and company.' };
  if (!EMAIL.test(details.contact) && !isPhone(details.contact)) {
    return { error: 'Please add a valid email address or phone number.' };
  }
  return { details };
}
