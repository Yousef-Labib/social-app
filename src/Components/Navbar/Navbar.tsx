import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Avatar, Button } from "@heroui/react";
import { Figma1 } from "iconsax-reactjs";
import { toast } from "react-toastify";

export default function Navbar() {
  const navigate = useNavigate();
  // subscribing to the location makes the navbar re-check the token after every navigation
  useLocation();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // the Login page should save the token with localStorage.setItem("token", ...)
  const isLoggedIn = !!localStorage.getItem("token");

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsUserMenuOpen(false);
    toast.success("Signed out successfully");
    navigate("/login");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded px-3 py-2 font-medium transition-colors ${
      isActive ? "text-main" : "text-white hover:text-main"
    }`;

  return (
    <nav className="fixed top-0 left-0 z-20 w-full border-b border-gray-500 bg-gray-600 shadow-2xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <Figma1 size="40" color="#ba68c8" />
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3 md:order-2">
          {isLoggedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen((open) => !open)}
                aria-expanded={isUserMenuOpen}
                aria-haspopup="menu"
                className="flex cursor-pointer rounded-full focus:ring-4 focus:ring-main/40"
              >
                <Avatar>
                  <Avatar.Image
                    alt="User avatar"
                    src="https://img.heroui.chat/image/avatar?w=400&h=400&u=3"
                  />
                  <Avatar.Fallback>U</Avatar.Fallback>
                </Avatar>
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg">
                  <ul className="p-2 text-sm font-medium text-gray-700">
                    <li>
                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block rounded p-2 hover:bg-gray-100"
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="block w-full rounded p-2 text-left hover:bg-gray-100"
                      >
                        Sign out
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <>
              <Button
                variant="outline"
                className="border-main text-main"
                onPress={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                className="bg-main text-white"
                onPress={() => navigate("/register")}
              >
                Register
              </Button>
            </>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-controls="navbar-links"
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-main md:hidden"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="h-6 w-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
        </div>

        {/* Links */}
        <div
          id="navbar-links"
          className={`${
            isMobileMenuOpen ? "block" : "hidden"
          } w-full md:order-1 md:block md:w-auto`}
        >
          <ul className="mt-4 flex flex-col rounded-lg border border-gray-500 bg-gray-700 p-4 md:mt-0 md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0">
            <li>
              <NavLink
                to="/posts"
                onClick={() => setIsMobileMenuOpen(false)}
                className={navLinkClass}
              >
                Posts
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}