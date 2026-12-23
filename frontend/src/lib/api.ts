const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export interface UserCreate {
  full_name: string;
  email: string;
  password: string;
}

export interface UserResponse {
  id: number;
  full_name: string;
  email: string;
  is_active: boolean;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || "Something went wrong. Please try again.");
  }

  return data as T;
}

export function signupUser(user: UserCreate): Promise<UserResponse> {
  return apiRequest<UserResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(user),
  });
}

export function loginUser(
  email: string,
  password: string
): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function getCurrentUser(token: string): Promise<UserResponse> {
  return apiRequest<UserResponse>("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}