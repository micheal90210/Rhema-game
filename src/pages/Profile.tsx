import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserById } from "../data/community";
import type { User } from "../types";

const badgeTiers = [
  { min: 0, label: "Community Member", icon: "🌱", color: "bg-gold/10 text-gold" },
  { min: 100, label: "Bronze Contributor", icon: "🥉", color: "bg-[#CD7F32]/10 text-[#CD7F32]" },
  { min: 500, label: "Silver Supporter", icon: "🥈", color: "bg-gray-100 text-gray-600" },
  { min: 1000, label: "Gold Elite", icon: "🥇", color: "bg-gold/15 text-gold" },
  { min: 5000, label: "Platinum Legend", icon: "💎", color: "bg-royal/10 text-royal" },
  { min: 10000, label: "Diamond Ambassador", icon: "👑", color: "bg-gradient-to-r from-gold/20 to-royal/10 text-royal" },
];

function getBadge(points: number) {
  let badge = badgeTiers[0];
  for (const b of badgeTiers) {
    if (points >= b.min) badge = b;
  }
  return badge;
}

export default function Profile() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getUserById(id).then((u) => {
      setUser(u || null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🔍</div>
        <h2 className="text-xl font-bold text-text">User not found</h2>
        <Link to="/leaderboard" className="btn-primary text-sm">
          Back to Leaderboard
        </Link>
      </div>
    );
  }

  const badge = getBadge(user.points);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a8430d,transparent_70%)]" />
      </div>

      <div className="card p-8 mb-8 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-royal to-royal-light flex items-center justify-center text-3xl font-bold text-white shrink-0 shadow-md">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="absolute -bottom-1 -right-1 text-2xl drop-shadow-lg">
              {badge.icon}
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-3xl font-bold text-text mb-1">{user.username}</h1>
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-5">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${badge.color} font-sans`}>
                {badge.icon} {badge.label}
              </span>
              {user.telegramId && (
                <span className="text-xs text-text-muted font-sans">ID: {user.telegramId}</span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-3 max-w-sm">
              <div className="text-center p-3 rounded-xl bg-gold/5">
                <p className="text-xl font-bold text-royal">{user.points.toLocaleString()}</p>
                <p className="text-xs text-text-muted font-sans">Rhema Points</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-gold/5">
                <p className="text-xl font-bold text-text">#{user.rank || "—"}</p>
                <p className="text-xs text-text-muted font-sans">Rank</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-gold/5">
                <p className="text-xl font-bold text-gold">{user.badge}</p>
                <p className="text-xs text-text-muted font-sans">Badge</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mb-8 animate-fade-in-up">
        <h2 className="text-lg font-bold text-text mb-4">Achievement Badges</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {badgeTiers.map((tier) => {
            const unlocked = user.points >= tier.min;
            return (
              <div
                key={tier.label}
                className={`text-center p-3 rounded-xl transition-all ${
                  unlocked
                    ? "bg-surface border border-gold/10"
                    : "bg-gray-50 opacity-40"
                }`}
              >
                <div className={`text-2xl mb-1 ${!unlocked ? "grayscale" : ""}`}>
                  {tier.icon}
                </div>
                <p className={`text-[10px] font-semibold ${unlocked ? "text-text" : "text-text-muted"} font-sans`}>
                  {tier.label}
                </p>
                <p className="text-[10px] text-text-muted font-sans">{tier.min.toLocaleString()} RP</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 card p-6 text-center animate-fade-in-up">
        <p className="text-sm text-text-muted font-sans">
          Keep engaging in the Official Rhapsody of Realities Telegram Community to earn more RP and climb the leaderboard!
        </p>
      </div>
    </div>
  );
}