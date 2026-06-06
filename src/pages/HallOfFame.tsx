import { useEffect, useState } from "react";
import { getUsers } from "../data/community";
import type { User } from "../types";

const milestones = [
  { points: 100, label: "Bronze", icon: "🥉", color: "border-[#CD7F32]/20" },
  { points: 500, label: "Silver", icon: "🥈", color: "border-gray-200" },
  { points: 1000, label: "Gold", icon: "🥇", color: "border-gold/20" },
  { points: 5000, label: "Platinum", icon: "💎", color: "border-royal/20" },
  { points: 10000, label: "Diamond", icon: "👑", color: "border-gold/20" },
];

export default function HallOfFame() {
  const [topUsers, setTopUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers().then((u) => {
      setTopUsers(u.slice(0, 50));
      setLoading(false);
    });
  }, []);

  const getMilestone = (points: number) => {
    let achieved = milestones[0];
    for (const m of milestones) {
      if (points >= m.points) achieved = m;
    }
    return achieved;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,#d4a8430d,transparent_70%)]" />
        <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a84308,transparent_70%)]" />
      </div>

      <div className="text-center mb-10">
        <div className="text-5xl mb-4">🏆</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          <span className="gold-gradient-text">Hall of Fame</span>
        </h1>
        <p className="text-text-muted text-lg">Celebrating the most dedicated members of the Rhema community</p>
      </div>

      <div className="grid md:grid-cols-5 gap-4 mb-12">
        {milestones.map((m) => (
          <div key={m.label} className={`card p-4 text-center card-hover ${m.color}`}>
            <div className="text-2xl mb-1">{m.icon}</div>
            <div className="text-sm font-bold text-text">{m.label}</div>
            <div className="text-xs text-text-muted">{m.points.toLocaleString()} RP</div>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-20 text-text-muted">Loading Hall of Fame...</div>
      ) : (
        <>
          {topUsers.length > 0 && (
            <div className="card overflow-hidden mb-8">
              <div className="p-6 border-b border-gold/10">
                <h2 className="text-xl font-bold text-text">All-Time Legends</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4 p-6">
                {topUsers.slice(0, 10).map((user) => {
                  const milestone = getMilestone(user.points);
                  return (
                    <div key={user.id} className="flex items-center gap-4 p-4 rounded-xl bg-surface hover:bg-surface-hover transition-colors">
                      <div className="flex-shrink-0">
                        {user.rank === 1 ? (
                          <span className="text-3xl">👑</span>
                        ) : user.rank === 2 ? (
                          <span className="text-3xl">🥈</span>
                        ) : user.rank === 3 ? (
                          <span className="text-3xl">🥉</span>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/10 flex items-center justify-center text-sm font-bold text-gold">
                            {user.rank}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-text font-medium truncate">{user.username}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs">{milestone.icon}</span>
                          <span className="text-xs text-text-muted">{milestone.label}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold">{user.badge}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-royal">{user.points.toLocaleString()}</p>
                        <p className="text-xs text-text-muted">RP</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="card p-8 text-center">
            <div className="text-4xl mb-4">🌟</div>
            <h2 className="text-2xl font-bold text-text mb-2">Want to be on this list?</h2>
            <p className="text-text-muted mb-6 max-w-md mx-auto">Stay active, participate in discussions, complete challenges, and climb your way to the top!</p>
            <a href="https://t.me/RhapsodyGlobal" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center gap-2">
              Join Telegram Community
            </a>
          </div>
        </>
      )}
    </div>
  );
}
