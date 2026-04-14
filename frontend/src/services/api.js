const BASE_URL = '/api';

function getAccessToken() {
  return localStorage.getItem('accessToken');
}

function setAccessToken(token) {
  localStorage.setItem('accessToken', token);
}

function clearAccessToken() {
  localStorage.removeItem('accessToken');
}

async function refreshAccessToken() {
  const res = await fetch(`${BASE_URL}/refresh`, {
    method: 'POST',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Session expired. Please log in again.');
  const data = await res.json();
  setAccessToken(data.accessToken);
  return data.accessToken;
}

async function authFetch(path, options = {}) {
  let token = getAccessToken();
  const makeRequest = (t) =>
    fetch(`${BASE_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${t}`,
        ...(options.headers || {}),
      },
    });

  let res = await makeRequest(token);

  if (res.status === 403 || res.status === 401) {
    try {
      token = await refreshAccessToken();
      res = await makeRequest(token);
    } catch {
      clearAccessToken();
      throw new Error('Session expired. Please log in again.');
    }
  }

  return res;
}

export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Login failed');
  setAccessToken(data.accessToken);
  return data;
}

export async function signup(username, password) {
  const res = await fetch(`${BASE_URL}/signup`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Signup failed');
  setAccessToken(data.accessToken);
  return data;
}

export async function getUsers() {
  const res = await fetch(`${BASE_URL}/users`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to fetch users');
  return data.users;
}

export async function getHome() {
  const res = await authFetch('/');
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to fetch home');
  return data;
}

export async function modifyUser(userId, role) {
  const res = await authFetch('/modifyuser', {
    method: 'PUT',
    body: JSON.stringify({ userId, role }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to modify user');
  return data;
}

export function logout() {
  clearAccessToken();
}

export { getAccessToken };
