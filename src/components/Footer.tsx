export default function Footer() {
  return (
    <footer className="glass-panel rounded-none border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-royal to-royal-dark flex items-center justify-center">
              <span className="text-white font-bold text-xs">R</span>
            </div>
            <span className="text-sm font-semibold">
              <span className="text-royal">Rhema</span>{" "}
              <span className="text-gold">Rewards</span>
            </span>
          </div>
          <p className="text-text-muted text-sm">
            Built for the Official Rhapsody of Realities Telegram Community &mdash; Stay engaged, earn rewards.
          </p>
        </div>
      </div>
    </footer>
  );
}
