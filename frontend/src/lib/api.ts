const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message: string =
      data?.message ?? data?.error ?? `Erreur ${res.status}`;
    throw new Error(Array.isArray(message) ? message[0] : message);
  }

  return data as T;
}

export const api = {
  auth: {
    register: (email: string, firstName: string) =>
      request<{ message: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, firstName }),
      }),

    login: (email: string) =>
      request<{ message: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email }),
      }),

    verifyOtp: (email: string, code: string) =>
      request<{ accessToken: string; role: string }>('/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ email, code }),
      }),
  },
};
