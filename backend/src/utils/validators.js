const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/
import { COMMON_PASSWORDS } from './commonPasswords.js'

export function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return { valid: false, message: 'Email is required' }
  }

  const trimmed = email.trim().toLowerCase()

  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, message: 'Invalid email format' }
  }

  return { valid: true, value: trimmed }
}

export function validatePassword(password, { username, email } = {}) {
  if (!password || typeof password !== 'string') {
    return { valid: false, message: 'Password is required' }
  }

  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters' }
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number' };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one symbol' };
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

  if (/^(.)\1{4,}$/.test(pwLower)) {
    return { valid: false, message: 'Password must not be a repeated character sequence' };
  }

  return { valid: true, value: password }
}

export function validateUsername(username) {
  if (!username || typeof username !== 'string') {
    return { valid: false, message: 'Username is required' }
  }

  const trimmed = username.trim()

  if (!USERNAME_REGEX.test(trimmed)) {
    return {
      valid: false,
      message: 'Username must be 3–20 characters (letters, numbers, underscore only)',
    }
  }

  return { valid: true, value: trimmed }
}

export function validateSignupInput({ email, password, username }) {
  const emailResult = validateEmail(email)
  if (!emailResult.valid) return emailResult

  const usernameResult = validateUsername(username)
  if (!usernameResult.valid) return usernameResult

  const passwordResult = validatePassword(password, { 
    username: usernameResult.value, 
    email: emailResult.value 
  })
  if (!passwordResult.valid) return passwordResult

  return {
    valid: true,
    value: {
      email: emailResult.value,
      password: passwordResult.value,
      username: usernameResult.value,
    },
  }
}

export function validateLoginInput({ email, password }) {
  const emailResult = validateEmail(email)
  if (!emailResult.valid) return emailResult

  const passwordResult = validatePassword(password)
  if (!passwordResult.valid) return passwordResult

  return {
    valid: true,
    value: {
      email: emailResult.value,
      password: passwordResult.value,
    },
  }
}
