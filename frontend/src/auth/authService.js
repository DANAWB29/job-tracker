import api from '../api/axios';

export async function login(username, password) {
  const { data } = await api.post('/token/', { username, password });
  localStorage.setItem('access', data.access);
  localStorage.setItem('refresh', data.refresh);
  return data;
}

export function logout() {
  localStorage.removeItem('access');
  localStorage.removeItem('refresh');
}

export function getStoredToken() {
  return localStorage.getItem('access');
}

export function isAuthenticated() {
  return !!getStoredToken();
}
