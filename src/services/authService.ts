export interface User {
  username: string;
  displayName: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresAt: number; // milliseconds since 1970
}

const DEMO_USERNAME = 'demo';
const DEMO_PASSWORD = 'Demo@45)';
const TOKEN_LIFETIME_MS = 60 * 60 * 1000; // 1 hour

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function login(username: string, password: string): Promise<LoginResponse> {
  await delay(500);
  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    throw new Error('Incorrect username or password');
  }
  return {
    token: `fake-token-${crypto.randomUUID()}`,
    user: { username, displayName: 'Demo User' },
    expiresAt: Date.now() + TOKEN_LIFETIME_MS,
  };
}