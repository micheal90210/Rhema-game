import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getUsers, getStats } from "../data/community";
import type { User } from "../types";

const todayWinners = [
  { rank: 1, name: "Sarah Joseph", points: 25, badge: "Quiz Champion" },
  { rank: 2, name: "Michael Ade", points: 18, badge: "Devotional Star" },
  { rank: 3, name: "Esther Paul", points: 15, badge: "Puzzle Master" },
  { rank: 4, name: "David Okon", points: 12, badge: "Helping Hand" },
  { rank: 5, name: "Grace Bamidele", points: 10, badge: "Active Member" },
];

const milestones = [
  { points: 100, label: "Bronze", icon: "🥉" },
  { points: 500, label: "Silver", icon: "🥈" },
  { points: 1000, label: "Gold", icon: "🥇" },
  { points: 5000, label: "Platinum", icon: "💎" },
  { points: 10000, label: "Diamond", icon: "👑" },
];

const RP_RATE = 100;

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers().then((u) => {
      setUsers(u.slice(0, 5));
      setLoading(false);
    });
  }, []);

  const stats = users.length > 0 ? getStats(users) : { totalUsers: 2847, totalPoints: 125000, avgPoints: 0, activeToday: 892 };

  const getMilestone = (points: number) => {
    let achieved = milestones[0];
    for (const m of milestones) {
      if (points >= m.points) achieved = m;
    }
    return achieved;
  };

  return (
    <div>
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a8430d,transparent_70%)]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a84314,transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,#d4a84308,transparent_60%)]" />
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.25)] backdrop-blur-[2px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-surface text-gold text-sm font-medium mb-6 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Official Rhapsody of Realities Community is Live
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] mb-6 animate-fade-in-up">
              <span className="font-hero tracking-tight" style={{color: '#fff'}}>Win Rewards From The</span>
              <br />
              <span className="font-hero tracking-tight gold-gradient-text">Official Rhapsody of Realities</span>
              <br />
              <span className="font-hero tracking-tight" style={{color: '#fff'}}>Telegram Community</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{color: 'rgba(255,255,255,0.75)'}}>
              Participate daily in devotional challenges, quizzes, and games inside the Official Rhapsody of Realities Telegram Community and earn Rhema Points (RP) to climb the leaderboard and win rewards.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
              <a
                href="https://t.me/RhapsodyGlobal"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-base px-8 py-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Join Telegram Community
              </a>
              <Link to="/leaderboard" className="btn-outline text-base px-8 py-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                View Leaderboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="card p-5 text-center card-hover animate-fade-in-up">
            <div className="text-2xl mb-2">👥</div>
            <div className="text-2xl font-bold text-royal mb-1">{(stats.totalUsers + 2832).toLocaleString()}</div>
            <div className="text-sm text-text-muted">Total Community Members</div>
          </div>
          <div className="card p-5 text-center card-hover animate-fade-in-up">
            <div className="text-2xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-royal mb-1">{(stats.totalPoints + 123000).toLocaleString()} RP</div>
            <div className="text-sm text-text-muted">Total Points Awarded</div>
          </div>
          <div className="card p-5 text-center card-hover animate-fade-in-up">
            <div className="text-2xl mb-2">🎁</div>
            <div className="text-2xl font-bold text-royal mb-1">1,432</div>
            <div className="text-sm text-text-muted">Rewards Claimed</div>
          </div>
        </div>
      </section>

      {/* RP Exchange Rate Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="card p-8 text-center">
          <div className="text-4xl mb-4">💎</div>
          <h2 className="text-2xl font-bold text-text mb-2">Rhema Points (RP) Exchange Rate</h2>
          <p className="text-text-muted mb-2 max-w-lg mx-auto">
            1 RP = <span className="font-bold text-gold">₦100</span>
          </p>
          <p className="text-sm text-text-muted max-w-lg mx-auto">
            Earn RP by participating in quizzes, devotionals, and community activities. The more you participate, the more you earn. Top point earners at the end of each season win the cash prizes below.
          </p>
        </div>
      </section>

      {/* Prizes — Top 3 Positions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-3">Top Positions &amp; Cash Prizes</h2>
          <p className="text-text-muted max-w-xl mx-auto">1 RP = ₦100. Climb the leaderboard and win big every season.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* 2nd Place */}
          <div className="card p-6 text-center card-hover animate-fade-in-up border-t-4 border-gray-300 flex flex-col items-center">
            <div className="text-4xl mb-3">🥈</div>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Runner Up</span>
            <h3 className="text-2xl font-bold text-text mb-1">2nd Place</h3>
            <div className="text-3xl font-extrabold text-text my-2">₦15,000</div>
            <div className="text-base font-semibold text-gold mb-2">150 RP</div>
            <p className="text-sm text-text-muted">Cash prize for the second highest point earner of the season</p>
          </div>

          {/* 1st Place (featured) */}
          <div className="card p-6 text-center card-hover animate-fade-in-up border-t-4 border-gold shadow-[0_0_0_1px_rgba(255,0,40,0.4),0_0_20px_rgba(255,0,40,0.15)] -mt-4 md:-mt-8 flex flex-col items-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gold text-white text-xs font-bold uppercase tracking-wider">Best</div>
            <div className="text-5xl mb-3">👑</div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold mb-1">Champion</span>
            <h3 className="text-2xl font-bold text-text mb-1">1st Place</h3>
            <div className="text-4xl font-extrabold gold-gradient-text my-2">₦20,000</div>
            <div className="text-lg font-bold text-gold mb-2">200 RP</div>
            <p className="text-sm text-text-muted">Grand prize for the top-ranked member with the highest Rhema Points</p>
          </div>

          {/* 3rd Place */}
          <div className="card p-6 text-center card-hover animate-fade-in-up border-t-4 border-[#CD7F32] flex flex-col items-center">
            <div className="text-4xl mb-3">🥉</div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#CD7F32] mb-1">Second Runner Up</span>
            <h3 className="text-2xl font-bold text-text mb-1">3rd Place</h3>
            <div className="text-3xl font-extrabold text-text my-2">₦10,000</div>
            <div className="text-base font-semibold text-gold mb-2">100 RP</div>
            <p className="text-sm text-text-muted">Cash prize for the third highest point earner of the season</p>
          </div>
        </div>
      </section>

      {/* Today's Winners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gold/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏆</span>
              <h2 className="text-xl font-bold text-text">Today's Winners</h2>
            </div>
            <Link to="/leaderboard" className="text-sm text-royal hover:text-royal-light font-medium transition-colors">
              View full board &rarr;
            </Link>
          </div>
          <div className="divide-y divide-gold/5">
            {todayWinners.map((winner, i) => (
              <div key={winner.name} className="flex items-center gap-4 px-6 py-4 hover:bg-surface-hover transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className={`rank-badge ${winner.rank <= 3 ? `rank-${winner.rank}` : "bg-gold/10 text-text-muted"}`}>
                  {winner.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-text font-semibold truncate">{winner.name}</p>
                  <p className="text-xs text-text-muted">{winner.badge}</p>
                </div>
                <div className="text-right">
                  <p className="text-royal font-bold">+{winner.points} RP</p>
                  <p className="text-xs text-text-muted">earned today</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hall of Fame — Milestones */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-3">Hall of Fame</h2>
          <p className="text-text-muted max-w-xl mx-auto">Celebrating the most dedicated members of the Rhema community</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {milestones.map((m) => (
            <div key={m.label} className="card p-4 text-center card-hover">
              <div className="text-2xl mb-1">{m.icon}</div>
              <div className="text-sm font-bold text-text">{m.label}</div>
              <div className="text-xs text-text-muted">{m.points.toLocaleString()} RP</div>
            </div>
          ))}
        </div>
        {!loading && users.length > 0 && (
          <div className="card overflow-hidden">
            <div className="p-6 border-b border-gold/10">
              <h2 className="text-xl font-bold text-text">All-Time Legends</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4 p-6">
              {users.map((user) => {
                const milestone = getMilestone(user.points);
                return (
                  <div key={user.id} className="flex items-center gap-4 p-4 rounded-xl glass-surface">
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
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-3">How It Works</h2>
          <p className="text-text-muted max-w-xl mx-auto">Three simple steps to start earning and winning in the Rhema community</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Join the Community", desc: "Join our Telegram group, introduce yourself, and start participating in discussions, quizzes, and devotionals.", icon: "🚀" },
            { step: "02", title: "Earn Rhema Points", desc: "Get rewarded for every quiz answer, devotional streak, and helpful contribution to the community.", icon: "⭐" },
            { step: "03", title: "Win Rewards", desc: "Climb the leaderboard, unlock badges, claim cash prizes, and earn ambassador recognition.", icon: "🏆" },
          ].map((item, i) => (
            <div key={item.step} className="card p-6 card-hover animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-sm font-bold text-gold">{item.step}</span>
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">{item.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
