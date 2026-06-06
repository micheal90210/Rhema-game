import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
const navLinks = [
  { path: "/", label: "Home" },
  { path: "/leaderboard", label: "Leaderboard" },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={isAdminRoute ? "/admin" : "/"} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-royal to-royal-dark flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <span className="text-lg font-bold">
              <span className="text-royal">Rhema</span>{" "}
              <span className="text-gold">Rewards</span>
              {isAdminRoute && <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-gold/15 text-gold font-normal">Admin</span>}
            </span>
          </Link>

          {!isAdminRoute && (
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === link.path
                      ? "bg-gold/15 text-gold"
                      : "text-text-muted hover:text-gold hover:bg-gold/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {isAdminRoute && (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/"
                className="px-4 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-royal hover:bg-royal/5 transition-all"
              >
                ← Back to Site
              </Link>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-text-muted hover:text-gold hover:bg-gold/10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-panel rounded-none border-t-0">
          <div className="px-4 py-3 space-y-1">
            {isAdminRoute ? (
              <>
                <Link to="/" onClick={() => setMobileOpen(false)} className="block px-4 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-royal hover:bg-royal/5 transition-all">
                  ← Back to Site
                </Link>
                <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-4 py-2 rounded-lg text-sm font-medium bg-royal/10 text-royal transition-all">
                  📊 Dashboard
                </Link>
              </>
            ) : (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      location.pathname === link.path
                        ? "bg-gold/15 text-gold"
                        : "text-text-muted hover:text-gold hover:bg-gold/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
