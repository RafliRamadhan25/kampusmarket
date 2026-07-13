export function validateName(name) {
  if (!name || name.trim().length < 3) {
    return 'Nama minimal 3 karakter';
  }
  return null;
}

export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !re.test(email.trim())) {
    return 'Format email tidak valid';
  }
  return null;
}

export function validatePassword(password) {
  if (!password || password.length < 6) {
    return 'Password minimal 6 karakter';
  }
  return null;
}

export function validateUsername(username) {
  if (!username || username.trim().length < 3) {
    return 'Username minimal 3 karakter';
  }
  return null;
}
