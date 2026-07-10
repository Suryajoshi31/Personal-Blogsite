import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/api";
import api, { API_BASE_URL } from "../utils/api";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [stats, setStats] = useState({ myBlogs: 0, savedPosts: 0, likedPosts: 0, comments: 0 });
  const [loadingStats, setLoadingStats] = useState(true);

  // ── Fetch dashboard stats ──
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/api/posts/my/stats");
        // Also merge with localStorage counts
        const savedCount = JSON.parse(localStorage.getItem("savedBlogs") || "[]").length;
        const likedCount = JSON.parse(localStorage.getItem("likedBlogs") || "[]").length;
        setStats({
          myBlogs: res.data.stats.myBlogs,
          savedPosts: savedCount,
          likedPosts: likedCount,
          comments: 0,
        });
      } catch {
        // fallback to localStorage only
        const savedCount = JSON.parse(localStorage.getItem("savedBlogs") || "[]").length;
        const likedCount = JSON.parse(localStorage.getItem("likedBlogs") || "[]").length;
        setStats({ myBlogs: 0, savedPosts: savedCount, likedPosts: likedCount, comments: 0 });
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    setLoggingOut(true);
    setTimeout(() => {
      logout();
      navigate("/");
    }, 600);
  };

  // ── Avatar / initials ──
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";
  const avatarUrl = user?.avatar ? `${API_BASE_URL}${user.avatar}` : null;

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const statCards = [
    { label: "My Blogs", value: loadingStats ? "…" : String(stats.myBlogs), icon: "📝", color: "from-blue-500 to-cyan-400" },
    { label: "Saved Posts", value: loadingStats ? "…" : String(stats.savedPosts), icon: "🔖", color: "from-violet-500 to-purple-400" },
    { label: "Liked Posts", value: loadingStats ? "…" : String(stats.likedPosts), icon: "❤️", color: "from-rose-500 to-pink-400" },
    { label: "Comments", value: loadingStats ? "…" : String(stats.comments), icon: "💬", color: "from-amber-500 to-orange-400" },
  ];

  const quickActions = [
    { label: "Write a Blog", icon: "✍️", path: "/profile", color: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100" },
    { label: "Browse Blogs", icon: "📖", path: "/blogs", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" },
    { label: "Explore Categories", icon: "🗂️", path: "/categories", color: "bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100" },
    { label: "Edit Profile", icon: "👤", path: "/profile", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero Banner ── */}
      <div className="relative bg-gradient-to-br from-amber-700 via-amber-600 to-orange-500 text-white overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          {/* User info */}
          <div className="flex items-center gap-5">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm overflow-hidden flex items-center justify-center shadow-xl border-2 border-white/30 select-none flex-shrink-0">
              {avatarUrl ? (
                <img src={avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-extrabold">{initials}</span>
              )}
            </div>
            <div>
              <p className="text-white/70 text-sm font-medium mb-0.5">Welcome back 👋</p>
              <h1 className="text-3xl font-extrabold leading-tight">{user?.name}</h1>
              <p className="text-white/75 text-sm mt-1">{user?.email}</p>
              <span className="inline-block mt-2 text-xs bg-white/20 px-3 py-1 rounded-full font-semibold capitalize">
                {user?.role || "user"}
              </span>
            </div>
          </div>

          {/* Logout */}
          <button
            id="logout-btn"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 px-5 py-2.5 bg-white/15 hover:bg-white/25 border border-white/30 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 self-start"
          >
            {loggingOut ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            )}
            {loggingOut ? "Logging out..." : "Log out"}
          </button>
        </div>

        {/* Member since strip */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-8">
          <p className="text-white/60 text-xs">🗓️ Member since {joinDate}</p>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="max-w-6xl mx-auto px-6 -mt-6 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statCards.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl shadow`}>
                {stat.icon}
              </div>
              <div>
                <p className={`text-2xl font-extrabold text-gray-900 ${loadingStats ? "animate-pulse text-gray-400" : ""}`}>
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">

        {/* Quick Actions */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-5">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.path}
                className={`flex items-center gap-3 p-5 rounded-2xl border font-semibold text-sm ${action.color} hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`}
              >
                <span className="text-2xl">{action.icon}</span>
                {action.label}
              </Link>
            ))}
          </div>

          {/* Recent Activity placeholder */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-5">Recent Activity</h2>
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center shadow-sm">
              <div className="text-4xl mb-3">📭</div>
              <p className="text-gray-700 font-semibold">No activity yet</p>
              <p className="text-gray-400 text-sm mt-1">Your blog posts and interactions will appear here.</p>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-amber-700 text-white text-sm font-semibold rounded-xl hover:bg-amber-800 transition-colors"
              >
                Browse Blogs →
              </Link>
            </div>
          </div>
        </div>

        {/* Profile Card Sidebar */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-5">Your Profile</h2>
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col gap-4">
            {/* Avatar */}
            <div className="flex flex-col items-center text-center pb-4 border-b border-gray-100">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md mb-3 flex-shrink-0">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-2xl font-extrabold text-white select-none">
                    {initials}
                  </div>
                )}
              </div>
              <p className="font-bold text-gray-900 text-lg">{user?.name}</p>
              <p className="text-gray-500 text-sm">{user?.email}</p>
              {user?.bio && (
                <p className="text-gray-400 text-xs mt-1.5 line-clamp-2">{user.bio}</p>
              )}
            </div>

            {/* Details */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Role</span>
                <span className="font-semibold text-gray-800 capitalize">{user?.role || "user"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Member since</span>
                <span className="font-semibold text-gray-800">{joinDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className="flex items-center gap-1.5 font-semibold text-green-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                  Active
                </span>
              </div>
            </div>

            <Link
              to="/profile"
              className="w-full text-center py-2.5 border border-amber-300 text-amber-700 font-semibold rounded-xl text-sm hover:bg-amber-50 transition-colors mt-2"
            >
              Edit Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
