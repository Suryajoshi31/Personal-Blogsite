import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/api";

const categories = [
  {
    name: "Technology",
    path: "/categories/technology",
    icon: "💻",
  },
  {
    name: "Sports",
    path: "/categories/sports",
    icon: "⚽",
  },
  {
    name: "Health",
    path: "/categories/health",
    icon: "🏥",
  },
  {
    name: "Politics",
    path: "/categories/politics",
    icon: "🏛️",
  },
];

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const { isAuthenticated, user, logout } = useAuth();

  // Compute user initials for avatar
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";
  const avatarUrl = user?.avatar ? `${API_BASE_URL}${user.avatar}` : null;

  // Close user menu when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileOpen(false);
  };
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to the contact section on the home page
  const scrollToContact = () => {
    setMobileOpen(false);
    if (location.pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      // Wait for Home to mount then scroll
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location]);

  const isCategoryActive = location.pathname.startsWith("/categories");

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-100 text-black shadow-sm fixed top-0 w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center gap-1">
          Blog<span className="text-amber-700">Site</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-6 font-medium items-center">
          <li>
            <Link
              to="/"
              className={`hover:text-amber-700 transition duration-200 ${location.pathname === "/" ? "text-amber-700 font-semibold" : ""}`}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/blogs"
              className={`hover:text-amber-700 transition duration-200 ${location.pathname === "/blogs" ? "text-amber-700 font-semibold" : ""}`}
            >
              Blogs
            </Link>
          </li>

          {/* Categories Dropdown */}
          <li className="relative" ref={dropdownRef}>
            <button
              id="categories-dropdown-btn"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`flex items-center gap-1 font-medium hover:text-amber-700 transition duration-200 focus:outline-none cursor-pointer ${isCategoryActive ? "text-amber-700 font-semibold" : ""}`}
            >
              Categories
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : "rotate-0"}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top ${
                dropdownOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              {/* Arrow tip */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-100 rotate-45 z-10" />

              <div className="relative z-20 py-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    to={cat.path}
                    id={`category-${cat.name.toLowerCase()}`}
                    className={`flex items-center gap-3 px-5 py-3 text-sm font-medium hover:bg-amber-50 hover:text-amber-700 transition-all duration-200 group ${
                      location.pathname === cat.path ? "bg-amber-50 text-amber-700" : "text-gray-700"
                    }`}
                  >
                    <span className="text-lg leading-none">{cat.icon}</span>
                    <span>{cat.name}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}

                {/* View All link */}
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <Link
                    to="/categories"
                    className="flex items-center gap-2 px-5 py-3 text-xs font-semibold text-amber-700 hover:bg-amber-50 transition-all duration-200 uppercase tracking-wide"
                  >
                    View All Categories →
                  </Link>
                </div>
              </div>
            </div>
          </li>

          <li>
            <button
              id="nav-contact-btn"
              onClick={scrollToContact}
              className="hover:text-amber-700 transition duration-200 cursor-pointer font-medium"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Auth Links */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            // ── Logged-in user menu ──
            <div className="relative" ref={userMenuRef}>
              <button
                id="user-menu-btn"
                onClick={() => setUserMenuOpen((v) => !v)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-amber-50 transition-colors duration-200 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-white text-xs font-extrabold shadow select-none flex-shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <span className="text-sm font-semibold text-gray-800 max-w-[100px] truncate">{user?.name}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${userMenuOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* User dropdown */}
              <div className={`absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-200 origin-top-right ${
                userMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
              }`}>
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                  <p className="text-sm font-bold text-gray-800 truncate">{user?.email}</p>
                </div>
                <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors">
                  <span>🏠</span> Dashboard
                </Link>
                <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors">
                  <span>👤</span> My Profile
                </Link>
                <div className="border-t border-gray-100">
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer">
                    <span>🚪</span> Log out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // ── Guest auth links ──
            <>
              <Link to="/login" className="text-amber-700 font-medium hover:text-amber-800 transition duration-200">
                Log in
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 bg-amber-700 text-white rounded-lg font-medium hover:bg-amber-800 transition duration-200 shadow-md hover:shadow-lg"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-btn"
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3 font-medium">
          <Link to="/" className="hover:text-amber-700 py-2 border-b border-gray-50">Home</Link>
          <Link to="/blogs" className="hover:text-amber-700 py-2 border-b border-gray-50">Blogs</Link>

          <div className="py-2 border-b border-gray-50">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-2 font-semibold">Categories</p>
            <div className="flex flex-col gap-1 pl-2">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  to={cat.path}
                  className="flex items-center gap-2 py-1.5 text-gray-700 hover:text-amber-700 transition-colors"
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <button id="mobile-contact-btn" onClick={scrollToContact} className="hover:text-amber-700 py-2 border-b border-gray-50 text-left font-medium w-full cursor-pointer">Contact</button>
          {isAuthenticated ? (
            <div className="flex flex-col gap-2 pt-2">
              <div className="flex items-center gap-3 py-2">
                <div className="w-9 h-9 rounded-lg overflow-hidden bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-white text-sm font-extrabold shadow select-none flex-shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{user?.name}</p>
                  <p className="text-xs text-gray-400 truncate max-w-[160px]">{user?.email}</p>
                </div>
              </div>
              <Link to="/dashboard" className="flex-1 text-center py-2 bg-amber-700 text-white rounded-lg font-medium">Dashboard</Link>
              <button onClick={handleLogout} className="flex-1 py-2 border border-red-300 text-red-600 rounded-lg font-medium cursor-pointer hover:bg-red-50 transition-colors">Log out</button>
            </div>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1 text-center py-2 border border-amber-700 text-amber-700 rounded-lg font-medium">Log in</Link>
              <Link to="/signup" className="flex-1 text-center py-2 bg-amber-700 text-white rounded-lg font-medium">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
