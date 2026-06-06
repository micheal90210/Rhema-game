import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  getUsers,
  getStats,
  getActivityLogs,
  addUser,
  awardPoints,
  deductPoints,
  updateUser,
  deleteUser,
  clearActivityLogs,
  resetData,
} from "../data/community";
import type { User, ActivityLog } from "../types";

const badgeOptions = [
  "Community Member",
  "Quiz Champion",
  "Devotional Star",
  "Puzzle Master",
  "Helping Hand",
  "Active Member",
  "Discussion Leader",
  "Memory Verse Champ",
  "Community Builder",
  "Prayer Partner",
  "Bible Quiz Star",
  "New Member",
  "Discussion Participant",
  "Bronze Contributor",
  "Silver Supporter",
  "Gold Elite",
  "Platinum Legend",
  "Diamond Ambassador",
];

type Tab = "overview" | "users" | "points" | "activity";

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [tab, setTab] = useState<Tab>("overview");
  const [refreshKey, setRefreshKey] = useState(0);

  // Add User form
  const [newUsername, setNewUsername] = useState("");
  const [newPoints, setNewPoints] = useState("0");
  const [newBadge, setNewBadge] = useState("Community Member");
  const [addUserMsg, setAddUserMsg] = useState("");

  // Award/Deduct form
  const [selectedUserId, setSelectedUserId] = useState("");
  const [pointsValue, setPointsValue] = useState("");
  const [pointsReason, setPointsReason] = useState("");
  const [pointsMsg, setPointsMsg] = useState("");

  // Edit user
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editUsername, setEditUsername] = useState("");
  const [editBadge, setEditBadge] = useState("");

  const refresh = () => setRefreshKey((k) => k + 1);

  useEffect(() => {
    getUsers().then(setUsers);
    setLogs(getActivityLogs());
  }, [refreshKey]);

  useEffect(() => {
    if (tab === "activity") setLogs(getActivityLogs());
    if (tab === "overview") getUsers().then(setUsers);
  }, [tab, refreshKey]);

  const stats = getStats(users);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  // ── Add User ──
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim()) return;
    addUser(newUsername, parseInt(newPoints) || 0, newBadge);
    setNewUsername("");
    setNewPoints("0");
    setNewBadge("Community Member");
    setAddUserMsg(`User "${newUsername}" created successfully!`);
    setTimeout(() => setAddUserMsg(""), 3000);
    refresh();
  };

  // ── Award Points ──
  const handleAwardPoints = () => {
    if (!selectedUserId || !pointsValue || !pointsReason.trim()) {
      setPointsMsg("All fields required.");
      return;
    }
    const pts = parseInt(pointsValue);
    if (isNaN(pts) || pts <= 0) {
      setPointsMsg("Points must be positive.");
      return;
    }
    const result = awardPoints(selectedUserId, pts, pointsReason.trim());
    if (result) {
      setPointsMsg(`+${pts} RP awarded to ${result.username}`);
      setPointsValue("");
      setPointsReason("");
    } else {
      setPointsMsg("User not found.");
    }
    setTimeout(() => setPointsMsg(""), 3000);
    refresh();
  };

  // ── Deduct Points ──
  const handleDeductPoints = () => {
    if (!selectedUserId || !pointsValue || !pointsReason.trim()) {
      setPointsMsg("All fields required.");
      return;
    }
    const pts = parseInt(pointsValue);
    if (isNaN(pts) || pts <= 0) {
      setPointsMsg("Points must be positive.");
      return;
    }
    const result = deductPoints(selectedUserId, pts, pointsReason.trim());
    if (result) {
      setPointsMsg(`-${pts} RP deducted from ${result.username}`);
      setPointsValue("");
      setPointsReason("");
    } else {
      setPointsMsg("User not found.");
    }
    setTimeout(() => setPointsMsg(""), 3000);
    refresh();
  };

  // ── Edit User ──
  const handleStartEdit = (user: User) => {
    setEditingUser(user);
    setEditUsername(user.username);
    setEditBadge(user.badge);
  };

  const handleSaveEdit = () => {
    if (!editingUser) return;
    updateUser(editingUser.id, { username: editUsername, badge: editBadge });
    setEditingUser(null);
    refresh();
  };

  // ── Delete User ──
  const handleDeleteUser = (userId: string) => {
    if (!confirm("Delete this user? This cannot be undone.")) return;
    deleteUser(userId);
    refresh();
  };

  // ── Reset ──
  const handleResetAll = () => {
    if (!confirm("Reset ALL data to defaults? This cannot be undone.")) return;
    if (!confirm("Are you sure? All custom changes will be lost.")) return;
    resetData();
    refresh();
  };

  // ── Clear logs ──
  const handleClearLogs = () => {
    if (!confirm("Clear all activity logs?")) return;
    clearActivityLogs();
    setLogs([]);
  };

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "overview", label: "Overview", icon: "📊" },
    { key: "users", label: "Users", icon: "👥" },
    { key: "points", label: "Points", icon: "⭐" },
    { key: "activity", label: "Activity", icon: "📋" },
  ];

  return (
    <div className="admin-page min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-text">Admin Dashboard</h1>
            <p className="text-text-muted text-sm mt-1">Manage Rhema Rewards — community, points, and content</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleResetAll} className="px-4 py-2 rounded-xl text-sm font-medium border border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 transition-all">
              Reset All Data
            </button>
            <button onClick={handleLogout} className="px-4 py-2 rounded-xl text-sm font-medium border border-gold/20 text-text-muted hover:text-royal hover:border-royal/30 transition-all">
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 card p-1 mb-8 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                tab === t.key
                  ? "bg-royal text-white shadow-md"
                  : "text-text-muted hover:text-royal hover:bg-royal/5"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card p-6">
                <div className="text-3xl mb-2">👥</div>
                <p className="text-3xl font-bold text-royal">{stats.totalUsers}</p>
                <p className="text-sm text-text-muted mt-1">Total Users</p>
              </div>
              <div className="card p-6">
                <div className="text-3xl mb-2">⭐</div>
                <p className="text-3xl font-bold text-gold">{stats.totalPoints.toLocaleString()}</p>
                <p className="text-sm text-text-muted mt-1">Total Points Awarded</p>
              </div>
              <div className="card p-6">
                <div className="text-3xl mb-2">👑</div>
                <p className="text-3xl font-bold text-text">{stats.topUser?.username || "—"}</p>
                <p className="text-sm text-text-muted mt-1">Top Ranked User</p>
                {stats.topUser && (
                  <p className="text-xs text-gold font-semibold mt-1">{stats.topUser.points.toLocaleString()} RP</p>
                )}
              </div>
              <div className="card p-6">
                <div className="text-3xl mb-2">🔥</div>
                <p className="text-3xl font-bold text-royal">{stats.activeToday}</p>
                <p className="text-sm text-text-muted mt-1">Active Participants</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h2 className="text-lg font-bold text-text mb-4">Quick Award</h2>
                <div className="flex gap-3">
                  <select
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}
                    className="flex-1 glass-select px-3 py-2.5 text-sm"
                  >
                    <option value="">Select user...</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>{u.username} ({u.points} RP)</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={pointsValue}
                    onChange={(e) => setPointsValue(e.target.value)}
                    placeholder="Points"
                    className="w-24 glass-input px-3 py-2.5 text-sm"
                  />
                  <button onClick={handleAwardPoints} className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-gold text-white hover:shadow-[0_0_0_1px_rgba(255, 0, 40, 0.6),0_0_20px_rgba(255, 0, 40, 0.25)] transition-all">
                    Award
                  </button>
                </div>
                {pointsMsg && (
                  <p className="text-sm text-royal mt-3">{pointsMsg}</p>
                )}
              </div>

              <div className="card p-6">
                <h2 className="text-lg font-bold text-text mb-4">Leaderboard Top 3</h2>
                <div className="space-y-2">
                  {users.slice(0, 3).map((u, i) => (
                    <div key={u.id} className="flex items-center gap-3 p-2 rounded-xl glass-surface">
                      <span className="text-lg">{i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}</span>
                      <span className="flex-1 text-sm font-medium text-text">{u.username}</span>
                      <span className="text-sm font-bold text-royal">{u.points.toLocaleString()} RP</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── USERS TAB ── */}
        {tab === "users" && (
          <div className="space-y-6">
            {/* Add User Form */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-text mb-4">Add New User</h2>
              <form onSubmit={handleAddUser} className="flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-[200px]">
                  <label className="text-xs text-text-muted mb-1 block">Username</label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="Telegram username"
                    className="w-full glass-input px-3 py-2.5 text-sm"
                    required
                  />
                </div>
                <div className="w-24">
                  <label className="text-xs text-text-muted mb-1 block">Start RP</label>
                  <input
                    type="number"
                    value={newPoints}
                    onChange={(e) => setNewPoints(e.target.value)}
                    className="w-full glass-input px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="w-44">
                  <label className="text-xs text-text-muted mb-1 block">Badge</label>
                  <select
                    value={newBadge}
                    onChange={(e) => setNewBadge(e.target.value)}
                    className="w-full glass-input px-3 py-2.5 text-sm"
                  >
                    {badgeOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <button type="submit" className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-royal text-white hover:shadow-[0_0_0_1px_rgba(20,0,198,0.6),0_0_20px_rgba(20,0,198,0.25)] transition-all">
                  Add User
                </button>
              </form>
              {addUserMsg && <p className="text-sm text-royal mt-3">{addUserMsg}</p>}
            </div>

            {/* User Table */}
            <div className="card overflow-hidden">
              <div className="p-4 border-b border-gold/10">
                <h2 className="text-lg font-bold text-text">All Users ({users.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="glass-surface text-text-muted">
                      <th className="text-left px-4 py-3 font-medium">Rank</th>
                      <th className="text-left px-4 py-3 font-medium">Username</th>
                      <th className="text-left px-4 py-3 font-medium">Points</th>
                      <th className="text-left px-4 py-3 font-medium">Badge</th>
                      <th className="text-right px-4 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/5">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:glass-surface transition-colors">
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                            user.rank === 1 ? "rank-1" : user.rank === 2 ? "rank-2" : user.rank === 3 ? "rank-3" : "glass-surface text-text-muted"
                          }`}>
                            {user.rank}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium text-text">{user.username}</td>
                        <td className="px-4 py-3 font-bold text-royal">{user.points.toLocaleString()} RP</td>
                        <td className="px-4 py-3">
                          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gold/10 text-gold">
                            {user.badge}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {editingUser?.id === user.id ? (
                              <>
                                <input
                                  type="text"
                                  value={editUsername}
                                  onChange={(e) => setEditUsername(e.target.value)}
                                  className="w-28 glass-surface border border-gold/10 rounded-lg px-2 py-1.5 text-xs text-text focus:outline-none"
                                />
                                <select
                                  value={editBadge}
                                  onChange={(e) => setEditBadge(e.target.value)}
                                  className="w-28 glass-surface border border-gold/10 rounded-lg px-2 py-1.5 text-xs text-text focus:outline-none"
                                >
                                  {badgeOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                                </select>
                                <button onClick={handleSaveEdit} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">
                                  Save
                                </button>
                                <button onClick={() => setEditingUser(null)} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-text-muted hover:bg-gray-200 transition-colors">
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button onClick={() => handleStartEdit(user)} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-royal/10 text-royal hover:bg-royal/20 transition-colors">
                                  Edit
                                </button>
                                <button onClick={() => handleDeleteUser(user.id)} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors">
                                  Delete
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {users.length === 0 && (
                <div className="px-4 py-12 text-center text-text-muted">No users yet.</div>
              )}
            </div>
          </div>
        )}

        {/* ── POINTS TAB ── */}
        {tab === "points" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Award Points */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">➕</span>
                <h2 className="text-lg font-bold text-text">Award RP</h2>
              </div>
              <div className="space-y-3">
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="w-full glass-input px-3 py-2.5 text-sm"
                >
                  <option value="">Select a user...</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>{u.username} ({u.points} RP)</option>
                  ))}
                </select>
                <input
                  type="number"
                  value={pointsValue}
                  onChange={(e) => setPointsValue(e.target.value)}
                  placeholder="Points to award"
                  className="w-full glass-input px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={pointsReason}
                  onChange={(e) => setPointsReason(e.target.value)}
                  placeholder="Reason (e.g. Answered devotional quiz)"
                  className="w-full glass-input px-3 py-2.5 text-sm"
                />
                <button onClick={handleAwardPoints} className="w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-gold text-white hover:shadow-[0_0_0_1px_rgba(255, 0, 40, 0.6),0_0_20px_rgba(255, 0, 40, 0.25)] transition-all">
                  + Award RP
                </button>
                {pointsMsg && <p className="text-sm text-royal">{pointsMsg}</p>}
              </div>
            </div>

            {/* Deduct Points */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">➖</span>
                <h2 className="text-lg font-bold text-text">Deduct RP</h2>
              </div>
              <div className="space-y-3">
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="w-full glass-input px-3 py-2.5 text-sm"
                >
                  <option value="">Select a user...</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>{u.username} ({u.points} RP)</option>
                  ))}
                </select>
                <input
                  type="number"
                  value={pointsValue}
                  onChange={(e) => setPointsValue(e.target.value)}
                  placeholder="Points to deduct"
                  className="w-full glass-input px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={pointsReason}
                  onChange={(e) => setPointsReason(e.target.value)}
                  placeholder="Reason (e.g. Rule violation)"
                  className="w-full glass-input px-3 py-2.5 text-sm"
                />
                <button onClick={handleDeductPoints} className="w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-red-500 text-white hover:shadow-[0_0_0_1px_rgba(239,68,68,0.6),0_0_20px_rgba(239,68,68,0.25)] transition-all">
                  − Deduct RP
                </button>
                {pointsMsg && <p className="text-sm text-red-500">{pointsMsg}</p>}
              </div>
            </div>

            {/* Bulk Actions */}
            <div className="md:col-span-2 card p-6">
              <h2 className="text-lg font-bold text-text mb-2">Quick Select Users</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 max-h-48 overflow-y-auto">
                {users.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setSelectedUserId(u.id)}
                    className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      selectedUserId === u.id
                        ? "bg-royal text-white"
                        : "glass-surface text-text hover:bg-gold/10"
                    }`}
                  >
                    {u.username}
                    <span className="block text-[10px] opacity-70">{u.points} RP</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── ACTIVITY TAB ── */}
        {tab === "activity" && (
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-gold/10 flex items-center justify-between">
              <h2 className="text-lg font-bold text-text">Activity Log ({logs.length})</h2>
              {logs.length > 0 && (
                <button onClick={handleClearLogs} className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 hover:bg-red-500/10 transition-colors">
                  Clear All
                </button>
              )}
            </div>
            <div className="divide-y divide-gold/5 max-h-[600px] overflow-y-auto">
              {logs.length === 0 ? (
                <div className="px-4 py-12 text-center text-text-muted">No activity yet.</div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="flex items-center gap-3 px-4 py-3 hover:glass-surface transition-colors">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${
                      log.type === "award" ? "bg-gold/15 text-gold" :
                       log.type === "deduct" ? "bg-red-500/10 text-red-500" :
                       log.type === "user_added" ? "bg-royal/10 text-royal" :
                       log.type === "user_deleted" ? "bg-red-500/10 text-red-500" :
                      "bg-royal/10 text-royal"
                    }`}>
                      {log.type === "award" ? "+" :
                       log.type === "deduct" ? "−" :
                       log.type === "user_added" ? "✓" :
                       log.type === "user_deleted" ? "✕" : "✎"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-text truncate">{log.message}</p>
                      <p className="text-xs text-text-muted">
                        {new Date(log.timestamp).toLocaleString(undefined, {
                          month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                        })}
                      </p>
                    </div>
                    {log.points && (
                      <span className={`text-sm font-bold ${log.type === "award" ? "text-gold" : "text-red-500"}`}>
                        {log.type === "award" ? "+" : "-"}{log.points}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}


      </div>
    </div>
  );
}
