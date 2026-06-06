import { useEffect, useState } from "react";
import { getUsers } from "../data/community";
import type { User } from "../types";

const tabs = ["Daily", "Weekly", "Monthly", "All Time"];

export default function Leaderboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All Time");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers().then((u) => {
      setUsers(u);
      setLoading(false);
    });
  }, []);

  const filtered = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  const top3 = filtered.slice(0, 3);
  const rest = filtered.slice(3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/3 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,#d4a8430d,transparent_70%)]" />
        <div className="absolute -bottom-40 right-1/3 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a84308,transparent_70%)]" />
      </div>

      <div className="text-center mb-12">
        <div className="text-5xl mb-4">🏆</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          <span className="gold-gradient-text">Community Leaderboard</span>
        </h1>
        <p className="text-text-muted text-lg">Top community members ranked by Rhema Points (RP)</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-text-muted">Loading leaderboard...</div>
      ) : (
        <>
          {/* Top 3 Podium */}
          {top3.length > 0 && (
            <div className="mb-10">
              <div className="grid grid-cols-3 gap-4 md:gap-6 items-end max-w-2xl mx-auto">
                {top3[1] && (
                  <div className="flex flex-col items-center animate-fade-in-up">
                    <div className="text-4xl mb-2">🥈</div>
                    <div className="w-full card p-4 md:p-6 text-center card-hover">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-100 flex items-center justify-center text-xl font-bold text-text mx-auto mb-3 shadow-sm">
                        {top3[1].username.charAt(0).toUpperCase()}
                      </div>
                      <p className="text-text font-bold truncate">{top3[1].username}</p>
                      <p className="text-sm text-text-muted truncate">{top3[1].badge}</p>
                      <p className="text-xl font-bold text-text mt-2">{top3[1].points.toLocaleString()} <span className="text-xs text-text-muted">RP</span></p>
                    </div>
                  </div>
                )}

                {top3[0] && (
                  <div className="flex flex-col items-center animate-fade-in-up -mt-4 md:-mt-8">
                    <div className="text-5xl mb-2">👑</div>
                    <div className="w-full card p-4 md:p-6 text-center card-hover shadow-[0_0_0_1px_rgba(255,0,40,0.4),0_0_20px_rgba(255,0,40,0.15)]">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-2xl font-bold text-text mx-auto mb-3 shadow-md">
                        {top3[0].username.charAt(0).toUpperCase()}
                      </div>
                      <p className="text-text font-bold text-lg truncate">{top3[0].username}</p>
                      <p className="text-sm text-text-muted truncate">{top3[0].badge}</p>
                      <p className="text-2xl font-bold text-gold mt-2">{top3[0].points.toLocaleString()} <span className="text-sm text-text-muted">RP</span></p>
                    </div>
                  </div>
                )}

                {top3[2] && (
                  <div className="flex flex-col items-center animate-fade-in-up">
                    <div className="text-4xl mb-2">🥉</div>
                    <div className="w-full card p-4 md:p-6 text-center card-hover">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#CD7F32] to-[#DEB887] flex items-center justify-center text-xl font-bold text-white mx-auto mb-3 shadow-sm">
                        {top3[2].username.charAt(0).toUpperCase()}
                      </div>
                      <p className="text-text font-bold truncate">{top3[2].username}</p>
                      <p className="text-sm text-text-muted truncate">{top3[2].badge}</p>
                      <p className="text-xl font-bold text-text mt-2">{top3[2].points.toLocaleString()} <span className="text-xs text-text-muted">RP</span></p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tabs & Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex gap-1 glass-surface p-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab
                      ? "bg-gold text-white shadow-md"
                      : "text-text-muted hover:text-gold"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{color: 'rgba(255,255,255,0.45)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full glass-input pl-10 pr-4 py-2.5"
              />
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="card overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-gold/10 text-sm text-text-muted font-medium">
              <div className="col-span-1">Rank</div>
              <div className="col-span-5">User</div>
              <div className="col-span-3">Badge</div>
              <div className="col-span-3 text-right">Rhema Points</div>
            </div>

            {top3.map((user, i) => (
              <div key={user.id} className="grid grid-cols-12 gap-4 px-4 md:px-6 py-4 items-center transition-all hover:bg-surface-hover animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="col-span-2 md:col-span-1">
                  <div className={`rank-badge ${i === 0 ? "rank-1" : i === 1 ? "rank-2" : "rank-3"}`}>{user.rank}</div>
                </div>
                <div className="col-span-6 md:col-span-5 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    i === 0 ? "bg-gradient-to-br from-gold to-gold-light text-text" : i === 1 ? "bg-gradient-to-br from-gray-300 to-gray-100 text-text" : "bg-gradient-to-br from-[#CD7F32] to-[#DEB887] text-white"
                  }`}>
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-text font-semibold truncate">{user.username}</p>
                    <p className="text-xs text-text-muted md:hidden">{user.badge}</p>
                  </div>
                </div>
                <div className="hidden md:block col-span-3">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-gold/10 text-gold">{user.badge}</span>
                </div>
                <div className="col-span-4 md:col-span-3 text-right">
                  <p className={`font-bold text-lg ${i === 0 ? "text-gold" : "text-text"}`}>{user.points.toLocaleString()}</p>
                </div>
              </div>
            ))}

            <div className="divide-y divide-gold/10">
              {rest.map((user, i) => (
                <div key={user.id} className="grid grid-cols-12 gap-4 px-4 md:px-6 py-4 items-center transition-all animate-fade-in-up hover:glass-surface" style={{ animationDelay: `${(i + 3) * 0.05}s` }}>
                  <div className="col-span-2 md:col-span-1">
                    <div className="rank-badge bg-gold/10 text-text-muted">{user.rank}</div>
                  </div>
                  <div className="col-span-6 md:col-span-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-sm font-bold text-gold">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-text font-medium truncate">{user.username}</p>
                      <p className="text-xs text-text-muted md:hidden">{user.badge}</p>
                    </div>
                  </div>
                  <div className="hidden md:block col-span-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gold/10 text-gold">{user.badge}</span>
                  </div>
                  <div className="col-span-4 md:col-span-3 text-right">
                    <p className="text-text font-bold">{user.points.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="px-6 py-16 text-center text-text-muted">
                {search ? "No users match your search." : "No users yet. Be the first to join!"}
              </div>
            )}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 card p-8 text-center">
            <div className="text-4xl mb-4">🌟</div>
            <h2 className="text-2xl font-bold" style={{color: '#fff'}}>Ready to Climb the Ranks?</h2>
            <p className="mb-6 max-w-md mx-auto" style={{color: 'rgba(255,255,255,0.7)'}}>Join the Official Rhapsody of Realities Telegram Community and start earning Rhema Points today!</p>
            <a href="https://t.me/RhapsodyGlobal" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              Join Telegram Community
            </a>
          </div>
        </>
      )}
    </div>
  );
}
