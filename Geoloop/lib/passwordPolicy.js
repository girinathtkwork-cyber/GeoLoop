export const COMMON_PASSWORDS = new Set([
  'password', '123456', '12345678', '123456789', '1234567', 'qwerty',
  'letmein', '111111', 'abc123', 'password123', 'admin', 'admin123',
  'welcome', 'iloveyou', 'sunshine', 'princess', '123123', '12345',
  'dragon', 'football', 'monkey', 'secret', 'shadow', 'superman',
  '1234567890', '12345678901', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  'letmein123', 'password1', '12345678a', 'a1234567', 'p@ssword'
]);

export function evaluatePassword(password) {
  return [
    { key: 'length', label: 'At least 8 characters', met: password.length >= 8 },
    { key: 'upper', label: 'At least one uppercase letter', met: /[A-Z]/.test(password) },
    { key: 'lower', label: 'At least one lowercase letter', met: /[a-z]/.test(password) },
    { key: 'number', label: 'At least one number', met: /[0-9]/.test(password) },
    { key: 'symbol', label: 'At least one symbol', met: /[^A-Za-z0-9]/.test(password) },
  ];
}

function hasSequentialOrRepeated(password) {
  return /^(.)\1{4,}$/.test(password);
}

export function validatePasswordStrong(password, { username, email } = {}) {
  const rules = evaluatePassword(password);
  for (const rule of rules) {
    if (!rule.met) {
      return { valid: false, message: `Password rule not met: ${rule.label}` };
    }
  }

  const pwLower = password.toLowerCase();
  
  if (username && username.length >= 3 && pwLower.includes(username.toLowerCase())) {
    return { valid: false, message: 'Password must not contain your username' };
  }
  
  if (email) {
    const localPart = email.split('@')[0];
    if (localPart && localPart.length >= 3 && pwLower.includes(localPart.toLowerCase())) {
      return { valid: false, message: 'Password must not contain your email address' };
    }
  }

  if (COMMON_PASSWORDS.has(pwLower)) {
    return { valid: false, message: 'Password is too common or guessable' };
  }

  if (hasSequentialOrRepeated(pwLower)) {
    return { valid: false, message: 'Password must not be a repeated character sequence' };
  }

  return { valid: true, message: 'Password is strong' };
}
