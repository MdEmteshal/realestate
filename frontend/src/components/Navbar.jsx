// components/Navbar.jsx
// The top navigation bar. Shows login/logout and role-based links.

import { Link, useNavigate } from "react-router-dom";
import useAuth from "../customHooks/useAuth";

export default function Navbar() {
  const { user, isLoggedIn, isBroker, isBuyer, doLogout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    doLogout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg font-bold text-white">
            G
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-ink-900">
            Ghar<span className="text-brand-600">Dekho</span>
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-2 sm:gap-3">
          {!isLoggedIn && (
            <>
              <Link to="/login" className="btn-ghost">
                Login
              </Link>
              <Link to="/signup" className="btn-primary">
                Get started
              </Link>
            </>
          )}

          {isBuyer && (
            <>
              <Link to="/listings" className="btn-ghost hidden sm:inline-flex">
                Browse
              </Link>
              <Link to="/my-deals" className="btn-ghost hidden sm:inline-flex">
                My deals
              </Link>
            </>
          )}

          {isBroker && (
            <Link to="/dashboard" className="btn-ghost hidden sm:inline-flex">
              My dashboard
            </Link>
          )}

          {isLoggedIn && (
            <>
              <Link to="/messages" className="btn-ghost hidden sm:inline-flex">
                Messages
              </Link>
              <span className="hidden text-sm text-slate-500 sm:inline">
                Hi, {user.name.split(" ")[0]}
              </span>
              <button onClick={handleLogout} className="btn-primary">
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
