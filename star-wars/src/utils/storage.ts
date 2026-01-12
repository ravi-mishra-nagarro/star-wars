const AUTH_KEY = 'auth_user';

export function saveUser(user: unknown) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function getUser<T>() {
  const raw = localStorage.getItem(AUTH_KEY);
  return raw ? (JSON.parse(raw) as T) : null;
}

export function clearUser() {
  localStorage.removeItem(AUTH_KEY);
}
