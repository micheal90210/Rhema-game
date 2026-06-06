import type { User, Reward, CommunityData, ActivityLog } from "../types";
import localData from "./community.json";

const SHEETS_API_KEY = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY;
const SHEETS_ID = import.meta.env.VITE_GOOGLE_SHEETS_ID;

const LS_USERS = "rhema_users";
const LS_REWARDS = "rhema_rewards";
const LS_ACTIVITY = "rhema_activity";

let nextId = 100;

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {}
  return fallback;
}

function saveToStorage(key: string, data: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {}
}

function parseUsers(rows: string[][]): User[] {
  const headers = rows[0].map((h) => h.toLowerCase().trim());
  return rows.slice(1).filter((r) => r[0]?.trim()).map((row, i) => ({
    id: String(i + 1),
    username: row[headers.indexOf("username")]?.trim() || "Unknown",
    points: parseInt(row[headers.indexOf("points")]?.trim()) || 0,
    badge: row[headers.indexOf("badge")]?.trim() || "Community Member",
    telegramId: row[headers.indexOf("telegramid")]?.trim() || undefined,
  }));
}

function parseRewards(rows: string[][]): Reward[] {
  const headers = rows[0].map((h) => h.toLowerCase().trim());
  return rows.slice(1).filter((r) => r[0]?.trim()).map((row, i) => ({
    id: String(i + 1),
    title: row[headers.indexOf("title")]?.trim() || "",
    description: row[headers.indexOf("description")]?.trim() || "",
    pointsRequired: parseInt(row[headers.indexOf("pointsrequired")]?.trim()) || 0,
    available: row[headers.indexOf("available")]?.trim()?.toLowerCase() === "true",
  }));
}

async function fetchFromGoogleSheets(): Promise<CommunityData | null> {
  if (!SHEETS_API_KEY || !SHEETS_ID) return null;
  try {
    const [userRes, rewardRes] = await Promise.all([
      fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEETS_ID}/values/Users?key=${SHEETS_API_KEY}`),
      fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEETS_ID}/values/Rewards?key=${SHEETS_API_KEY}`),
    ]);
    if (!userRes.ok || !rewardRes.ok) return null;
    const userData = await userRes.json();
    const rewardData = await rewardRes.json();
    if (!userData.values || !rewardData.values) return null;
    return { users: parseUsers(userData.values), rewards: parseRewards(rewardData.values) };
  } catch {
    return null;
  }
}

function ensureInitialized() {
  if (!localStorage.getItem(LS_USERS)) {
    saveToStorage(LS_USERS, localData.users);
  }
  if (!localStorage.getItem(LS_REWARDS)) {
    saveToStorage(LS_REWARDS, localData.rewards);
  }
}

export async function getRewards(): Promise<Reward[]> {
  ensureInitialized();
  return loadFromStorage<Reward[]>(LS_REWARDS, localData.rewards);
}

export async function getUsers(): Promise<User[]> {
  ensureInitialized();

  const sheets = await fetchFromGoogleSheets();
  if (sheets) {
    saveToStorage(LS_USERS, sheets.users);
    saveToStorage(LS_REWARDS, sheets.rewards);
    return sheets.users.map((u, i) => ({ ...u, rank: i + 1 })).sort((a, b) => b.points - a.points).map((u, i) => ({ ...u, rank: i + 1 }));
  }

  const users = loadFromStorage<User[]>(LS_USERS, localData.users);
  return users.sort((a, b) => b.points - a.points).map((u, i) => ({ ...u, rank: i + 1 }));
}

export async function getUserById(id: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find((u) => u.id === id);
}

export function getStats(users: User[]) {
  const totalUsers = users.length;
  const totalPoints = users.reduce((sum, u) => sum + u.points, 0);
  const topUser = users.length > 0 ? users.reduce((a, b) => a.points > b.points ? a : b) : null;
  return { totalUsers, totalPoints, topUser, activeToday: Math.round(totalUsers * 0.65) };
}

// ─── Admin CRUD ──────────────────────────────────────────────

function genId(): string {
  return String(++nextId);
}

function addLog(log: Omit<ActivityLog, "id" | "timestamp">) {
  const logs = getActivityLogs();
  logs.unshift({ ...log, id: genId(), timestamp: Date.now() });
  saveToStorage(LS_ACTIVITY, logs.slice(0, 200));
}

export function getActivityLogs(): ActivityLog[] {
  return loadFromStorage<ActivityLog[]>(LS_ACTIVITY, []);
}

export function addUser(username: string, points: number, badge: string): User {
  const users = loadFromStorage<User[]>(LS_USERS, localData.users);
  const user: User = {
    id: genId(),
    username: username.trim(),
    points: Math.max(0, points),
    badge: badge || "Community Member",
  };
  users.push(user);
  saveToStorage(LS_USERS, users);
  addLog({ type: "user_added", message: `User "${user.username}" created with ${user.points} RP`, username: user.username });
  return user;
}

export function awardPoints(userId: string, points: number, reason: string): User | null {
  const users = loadFromStorage<User[]>(LS_USERS, localData.users);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  users[idx].points += points;
  saveToStorage(LS_USERS, users);
  addLog({ type: "award", message: `+${points} RP awarded to ${users[idx].username} — ${reason}`, userId, username: users[idx].username, points });
  return users[idx];
}

export function deductPoints(userId: string, points: number, reason: string): User | null {
  const users = loadFromStorage<User[]>(LS_USERS, localData.users);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  users[idx].points = Math.max(0, users[idx].points - points);
  saveToStorage(LS_USERS, users);
  addLog({ type: "deduct", message: `-${points} RP deducted from ${users[idx].username} — ${reason}`, userId, username: users[idx].username, points });
  return users[idx];
}

export function updateUser(userId: string, updates: Partial<Pick<User, "username" | "badge">>): User | null {
  const users = loadFromStorage<User[]>(LS_USERS, localData.users);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  if (updates.username) users[idx].username = updates.username.trim();
  if (updates.badge) users[idx].badge = updates.badge;
  saveToStorage(LS_USERS, users);
  addLog({ type: "user_edited", message: `User "${users[idx].username}" updated`, userId, username: users[idx].username });
  return users[idx];
}

export function deleteUser(userId: string): boolean {
  const users = loadFromStorage<User[]>(LS_USERS, localData.users);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return false;
  const removed = users.splice(idx, 1)[0];
  saveToStorage(LS_USERS, users);
  addLog({ type: "user_deleted", message: `User "${removed.username}" deleted`, username: removed.username });
  return true;
}

export function clearActivityLogs() {
  saveToStorage(LS_ACTIVITY, []);
}

export function resetData() {
  localStorage.removeItem(LS_USERS);
  localStorage.removeItem(LS_REWARDS);
  localStorage.removeItem(LS_ACTIVITY);
}
