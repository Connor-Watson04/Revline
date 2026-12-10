import users from '@/data/users.json';

// What a user's public profile looks like
export type UserProfile = {
  username: string;
  initials: string;
  location: string;
};

// Pretend the data is coming from a server: wait a moment before answering
const FAKE_DELAY_MS = 800;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Get one user's profile by username (any capitals). Gives back null if there's no such user.
export async function getUser(username: string): Promise<UserProfile | null> {
  await wait(FAKE_DELAY_MS);
  const user = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
  return user ?? null;
}

// Get every user's profile
export async function getUsers(): Promise<UserProfile[]> {
  await wait(FAKE_DELAY_MS);
  return users;
}
