import Cookies from 'js-cookie';

const API_BASE = 'https://cmsback.sampaarsh.cloud';

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const token = Cookies.get('token');

  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401) {
      if (typeof window !== 'undefined') {
        Cookies.remove('token');
        Cookies.remove('user');
        window.location.href = '/login';
      }
    }
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.error || errorData.message || 'An error occurred';
    throw new Error(message);
  }

  // Handle 204 No Content
  if (response.status === 204) return null;

  return response.json();
}
