import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Home2, Lock1, LogoutCurve, Profile, Figma1 } from "iconsax-reactjs";
import { toast } from "react-toastify";
import UserAvatar from "../UserAvatar/UserAvatar";
import { clearAuth, getCurrentUser } from "../../Services/helpers";

export default function Navbar() {
  const navigate = useNavigate();
  // subscribing to the location makes the navbar re-check the token after every page change
  useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isLoggedIn = !!localStorage.getItem("token");
  const user = getCurrentUser();

  // close the menu when the user clicks anywhere outside of it
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSignOut() {
    clearAuth();
    setIsMenuOpen(false);
    toast.success("Signed out");
    navigate("/login");
  }

  const tabClass = ({ isActive }: { isActive: boolean }) =>
    `flex h-16 items-center gap-2 border-b-2 px-4 text-sm font-semibold transition-colors ${
      isActive
        ? "border-main text-main"
        : "border-transparent text-slate-500 hover:text-slate-900"
    }`;

  const bottomTabClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-semibold ${
      isActive ? "text-main" : "text-slate-500"
    }`;

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 left-0 z-30 w-full border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Figma1 size="32" variant="Bold" color="#7c3aed" />
            <span className="text-lg font-extrabold text-slate-900">Connect</span>
          </Link>

          {/* Center tabs (desktop) */}
          {isLoggedIn && (
            <nav className="hidden md:flex">
              <NavLink to="/" end className={tabClass}>
                <Home2 size="20" />
                Home
              </NavLink>
              <NavLink to="/profile" className={tabClass}>
                <Profile size="20" />
                Profile
              </NavLink>
            </nav>
          )}

          {/* Right side */}
          {isLoggedIn ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-expanded={isMenuOpen}
                aria-haspopup="menu"
                aria-label="Open account menu"
                className="flex cursor-pointer rounded-full ring-2 ring-transparent transition hover:ring-main/30"
              >
                <UserAvatar user={user} size={40} />
              </button>

              {isMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
                >
                  <div className="flex items-center gap-3 border-b border-slate-100 p-4">
                    <UserAvatar user={user} size={44} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">{user?.name}</p>
                      <p className="truncate text-xs text-slate-500">{user?.email}</p>
                    </div>
                  </div>

                  <div className="p-2 text-sm font-medium text-slate-700">
                    <Link
                      to="/profile"
                      role="menuitem"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50"
                    >
                      <Profile size="18" /> View profile
                    </Link>
                    <Link
                      to="/change-password"
                      role="menuitem"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50"
                    >
                      <Lock1 size="18" /> Change password
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-red-600 hover:bg-red-50"
                    >
                      <LogoutCurve size="18" /> Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-main-dark"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Bottom bar (mobile only) */}
      {isLoggedIn && (
        <nav className="fixed bottom-0 left-0 z-30 flex w-full border-t border-slate-200 bg-white md:hidden">
          <NavLink to="/" end className={bottomTabClass}>
            <Home2 size="22" />
            Home
          </NavLink>
          <NavLink to="/profile" className={bottomTabClass}>
            <Profile size="22" />
            Profile
          </NavLink>
        </nav>
      )}
    </>
  );
}
