export const CONTACT_EMAIL = 'aayushstha610@gmail.com';

const DOMAIN_TYPOS = new Map([
  ['gamil.com', 'gmail.com'],
  ['gmial.com', 'gmail.com'],
  ['gmal.com', 'gmail.com'],
  ['gmail.co', 'gmail.com'],
  ['gmail.cm', 'gmail.com'],
  ['gmaill.com', 'gmail.com'],
  ['yaho.com', 'yahoo.com'],
  ['yahoo.co', 'yahoo.com'],
  ['hotmal.com', 'hotmail.com'],
  ['outlok.com', 'outlook.com'],
]);

const DISPOSABLE_OR_PLACEHOLDER_DOMAINS = new Set([
  'example.com',
  'example.org',
  'example.net',
  'test.com',
  'fake.com',
  'mailinator.com',
  'tempmail.com',
  '10minutemail.com',
]);

export function validateContactEmail(rawEmail) {
  const value = (rawEmail || '').trim();
  if (!value) {
    return { valid: false, error: 'Please enter your email address.' };
  }

  if (/\s/.test(value)) {
    return { valid: false, error: 'Email address cannot contain spaces.' };
  }

  // Reject unwanted signs/symbols outside standard safe email characters
  if (/[^a-zA-Z0-9._+@-]/.test(value)) {
    return {
      valid: false,
      error: 'Unwanted characters found. Use a standard email like name@gmail.com.',
    };
  }

  const parts = value.split('@');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return {
      valid: false,
      error: 'Please include a valid domain such as @gmail.com.',
    };
  }

  const [localPart, domainRaw] = parts;
  const domain = domainRaw.toLowerCase();

  if (localPart.length < 2 || localPart.length > 64) {
    return { valid: false, error: 'Email username looks invalid.' };
  }

  if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
    return { valid: false, error: 'Email contains misplaced dots before @.' };
  }

  if (/^\d+$/.test(localPart)) {
    return {
      valid: false,
      error: 'Please enter a real email address, not just random numbers.',
    };
  }

  const suggestedDomain = DOMAIN_TYPOS.get(domain);
  if (suggestedDomain) {
    return {
      valid: false,
      error: `Did you mean ${localPart}@${suggestedDomain}?`,
    };
  }

  if (DISPOSABLE_OR_PLACEHOLDER_DOMAINS.has(domain)) {
    return {
      valid: false,
      error: 'Please enter your real email address.',
    };
  }

  if (
    domain.length > 253 ||
    domain.startsWith('.') ||
    domain.endsWith('.') ||
    domain.includes('..') ||
    !/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$/.test(domain)
  ) {
    return {
      valid: false,
      error: 'Please enter a valid domain like @gmail.com.',
    };
  }

  if (domain === 'gmail.com' && localPart.replace(/\./g, '').length < 4) {
    return {
      valid: false,
      error: 'That Gmail address looks invalid. Please check it.',
    };
  }

  return { valid: true, email: `${localPart}@${domain}`, domain };
}

export function validateContactMessage(rawMessage) {
  const value = (rawMessage || '').trim();
  if (!value) {
    return { valid: false, error: 'Please write a short message.' };
  }

  if (value.length < 3) {
    return { valid: false, error: 'Please write a bit more in your message.' };
  }

  if (/[<>]/.test(value)) {
    return { valid: false, error: 'Unwanted characters (< or >) are not allowed.' };
  }

  return { valid: true, message: value };
}

export async function verifyEmailDomainExists(domain) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch(
      `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
      { signal: controller.signal }
    );
    if (!res.ok) return { exists: true, unverified: true };

    const data = await res.json();
    if (data?.Status === 3) {
      return { exists: false };
    }
    if (data?.Status === 0 && Array.isArray(data?.Answer) && data.Answer.length > 0) {
      return { exists: true };
    }

    const fallbackRes = await fetch(
      `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`,
      { signal: controller.signal }
    );
    if (!fallbackRes.ok) return { exists: true, unverified: true };
    const fallbackData = await fallbackRes.json();
    if (fallbackData?.Status === 0 && Array.isArray(fallbackData?.Answer) && fallbackData.Answer.length > 0) {
      return { exists: true };
    }

    return { exists: false };
  } catch {
    return { exists: true, unverified: true };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function sendPortfolioEmail({ senderEmail, message, subject = 'New Portfolio Message' }) {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email: senderEmail,
      _replyto: senderEmail,
      message,
      _subject: subject,
      _template: 'table',
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || data?.success === false || data?.success === 'false') {
    throw new Error(data?.message || 'Could not send message right now.');
  }

  return data;
}
