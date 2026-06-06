import { useEffect, useState } from "react";
import { getRewards } from "../data/community";
import type { Reward } from "../types";

export default function Rewards() {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRewards().then((r) => {
      setRewards(r);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a8430d,transparent_70%)]" />
        <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,#d4a84308,transparent_70%)]" />
      </div>

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          <span className="gold-gradient-text">Rewards</span>
        </h1>
        <p className="text-text-muted text-lg">Redeem your Rhema Points for exclusive perks and recognition</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-text-muted">Loading rewards...</div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward, i) => (
              <div key={reward.id} className="card p-6 card-hover flex flex-col animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-surface border border-gold/10 flex items-center justify-center mb-5">
                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-text mb-2">{reward.title}</h3>
                  <p className="text-sm text-text-muted mb-4 leading-relaxed">{reward.description}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gold/10">
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-text-muted">Need</span>
                    <span className="text-lg font-bold text-gold">{reward.pointsRequired.toLocaleString()}</span>
                    <span className="text-sm text-text-muted">RP</span>
                  </div>
                  {reward.available ? (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gold/10 text-gold-dark">Available</span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-text-muted">Coming Soon</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 card p-8 text-center">
            <div className="text-4xl mb-4">💡</div>
            <h2 className="text-2xl font-bold text-text mb-2">Want more rewards?</h2>
            <p className="text-text-muted mb-6 max-w-md mx-auto">Stay active in the community! New rewards are added regularly based on community growth and engagement.</p>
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
